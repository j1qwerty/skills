import http from 'node:http';
import { readFile, writeFile, rename, unlink, realpath, lstat } from 'node:fs/promises';
import { resolve, dirname, join, relative, sep } from 'node:path';
import { fileURLToPath } from 'node:url';
import { createHash, randomBytes } from 'node:crypto';
import { compose, decisionFrom } from './review-engine.mjs';

const here=dirname(fileURLToPath(import.meta.url));
const draft=await realpath(resolve(here,'..'));
const port=Number(process.env.PORT||4173);
if(!Number.isInteger(port)||port<1024||port>65535)throw Error('Invalid PORT');
const sha=s=>createHash('sha256').update(s).digest('hex');
const encode=s=>Buffer.from(s,'utf8').toString('base64');
const decode=s=>Buffer.from(s,'base64').toString('utf8');
const token=randomBytes(24).toString('hex');
const index=JSON.parse(await readFile(join(here,'rounds/index.json'),'utf8'));
const catalog=new Map();
for(const v of index.versions){
 if(!Number.isInteger(v)||v<1||v>100)throw Error('Invalid version');
 const data=JSON.parse(await readFile(join(here,'rounds','v'+v,'suggestions.json'),'utf8'));
 if(data.version!==v)throw Error('Version mismatch');
 const ids=new Set();
 for(const row of data.skills){
  if(ids.has(row.id)||!/^[-a-z0-9]+$/.test(row.id)||!(/^(?:proposed\/)?[-A-Za-z0-9_.]+\.md$/i.test(row.file))||row.file.includes('..'))throw Error('Invalid catalog entry');
  ids.add(row.id);
 }
 catalog.set(v,data);
}
const assets=new Map([['/','index.html'],['/index.html','index.html'],['/styles.css','styles.css'],['/app.js','app.js']]);
function fail(message,status=400){const e=Error(message);e.status=status;throw e;}
function reply(res,status,data){res.writeHead(status,{'Content-Type':'application/json; charset=utf-8','Cache-Control':'no-store','X-Content-Type-Options':'nosniff'});res.end(JSON.stringify(data));}
function getCatalog(v){const data=catalog.get(Number(v));if(!data)fail('Review version unavailable',404);return data;}
function getRow(v,id){const row=getCatalog(v).skills.find(r=>r.id===id);if(!row)fail('Unknown skill',404);return row;}
async function skillPath(row){
 const file=resolve(draft,row.file);
 const rel=relative(draft,file);
 if(rel.startsWith('..')||rel.startsWith(sep))fail('Invalid path');
 const info=await lstat(file);
 if(!info.isFile()||info.isSymbolicLink()||await realpath(file)!==file)fail('Refusing symlink or redirected draft path');
 return file;
}
async function readSkill(v,row){
 const file=await skillPath(row),content=await readFile(file,'utf8');
 return {file,content,revision:sha(content),decision:decisionFrom(content,v,decode)};
}
function validateDecision(row,p){
 if(!Array.isArray(p.selected)||p.selected.some(id=>typeof id!=='string'||!row.suggestions.some(s=>s.id===id)))fail('Unknown selection');
 const selected=[...new Set(p.selected)];
 const notes={};
 for(const id of selected){const note=p.notes?.[id]??'';if(typeof note!=='string'||note.length>8000)fail('Invalid refinement');notes[id]=note;}
 if(typeof p.custom!=='string'||p.custom.length>30000)fail('Invalid custom instructions');
 return {selected,notes,custom:p.custom};
}
async function body(req){
 let size=0;const chunks=[];
 for await(const chunk of req){size+=chunk.length;if(size>400000)fail('Request too large',413);chunks.push(chunk);}
 try{return JSON.parse(Buffer.concat(chunks).toString('utf8'));}catch{fail('Invalid JSON');}
}
const locks=new Set();
async function handler(req,res){
 try{
  if(req.headers.host!=='127.0.0.1:'+port&&req.headers.host!=='localhost:'+port)fail('Loopback host required',403);
  const u=new URL(req.url,'http://127.0.0.1:'+port);
  if(req.method==='GET'&&assets.has(u.pathname)){
   const file=assets.get(u.pathname);
   const type=file.endsWith('.html')?'text/html':file.endsWith('.css')?'text/css':'text/javascript';
   res.writeHead(200,{'Content-Type':type+'; charset=utf-8','Cache-Control':'no-store','X-Content-Type-Options':'nosniff','Content-Security-Policy':"default-src 'self'; script-src 'self'; style-src 'self'; connect-src 'self'; frame-ancestors 'none'; base-uri 'none'; form-action 'none'"});
   res.end(await readFile(join(here,file)));return;
  }
  if(req.method==='GET'&&u.pathname==='/api/catalog'){
   const version=Number(u.searchParams.get('version')||index.active);
   const data=getCatalog(version);
   const status={};
   for(const row of data.skills){try{const s=await readSkill(version,row);status[row.id]={reviewed:!!s.decision,count:s.decision?.selected.length||0,custom:!!s.decision?.custom};}catch(e){status[row.id]={error:e.message};}}
   return reply(res,200,{...data,index,status,token});
  }
  if(req.method==='GET'&&u.pathname==='/api/skill'){
   const v=Number(u.searchParams.get('version')),row=getRow(v,u.searchParams.get('id'));
   const {content,revision,decision}=await readSkill(v,row);
   return reply(res,200,{content,revision,decision,path:row.file});
  }
  if(req.method==='POST'&&(u.pathname==='/api/preview'||u.pathname==='/api/update')){
   const origin=req.headers.origin;
   if(origin!=='http://'+req.headers.host||req.headers['x-review-token']!==token||!/^application\/json(?:;|$)/i.test(req.headers['content-type']||''))fail('Invalid local request',403);
   const p=await body(req),v=Number(p.version),row=getRow(v,p.id);
   if(v!==index.active)fail('Historical versions are read-only',409);
   const key=row.file;
   if(locks.has(key))fail('Skill is being updated; retry',409);
   locks.add(key);
   try{
    const current=await readSkill(v,row);
    if(p.revision!==current.revision)fail('Draft changed on disk. Reload this skill before updating; unsaved browser inputs remain local.',409);
    const decision=validateDecision(row,p);
    let next;try{next=compose(current.content,v,row,decision,encode);}catch(e){fail(e.message);}
    if(u.pathname==='/api/preview')return reply(res,200,{content:next,revision:current.revision});
    const tmp=current.file+'.review-'+randomBytes(8).toString('hex')+'.tmp';
    try{
     await writeFile(tmp,next,{encoding:'utf8',flag:'wx'});
     if(sha(await readFile(current.file,'utf8'))!==current.revision)fail('Draft changed before save; reload',409);
     await rename(tmp,current.file);
    }finally{await unlink(tmp).catch(()=>{});}
    return reply(res,200,{content:next,revision:sha(next),decision:decisionFrom(next,v,decode),path:row.file});
   }finally{locks.delete(key);}
  }
  reply(res,404,{error:'Not found'});
 }catch(e){if(!res.headersSent)reply(res,e.status||500,{error:e.message});else res.end();}
}
http.createServer(handler).listen(port,'127.0.0.1',()=>console.log('Skills review: http://127.0.0.1:'+port+'\nOnly files under '+draft+' can be updated. Ctrl+C to stop.'));
