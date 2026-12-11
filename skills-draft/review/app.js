'use strict';
const $=id=>document.getElementById(id);
const el=(tag,cls='',text='')=>{const x=document.createElement(tag);if(cls)x.className=cls;if(text)x.textContent=text;return x;};
const add=(parent,...nodes)=>{parent.append(...nodes);return parent;};
const button=(label,fn,cls='')=>{const b=el('button',cls,label);b.type='button';b.addEventListener('click',fn);return b;};
let catalog=null,kind='existing',current=null,version=null,busy=false,loadSeq=0;
const localKey=id=>'skills-review:v'+version+':'+id;
const readLocal=id=>{try{return JSON.parse(localStorage.getItem(localKey(id)));}catch{return null;}};
const putLocal=(id,data)=>{try{localStorage.setItem(localKey(id),JSON.stringify(data));}catch{notice('Browser storage unavailable. Save to disk before leaving the skill.',true);}};
const clearLocal=id=>{try{localStorage.removeItem(localKey(id));}catch{}};
function notice(msg='',error=false){const n=$('notice');n.textContent=msg;n.className=msg?'notice '+(error?'error':'success'):'';}
async function api(path,payload){
 const opts=payload?{method:'POST',headers:{'Content-Type':'application/json','X-Review-Token':catalog.token},body:JSON.stringify(payload)}:{};
 const res=await fetch(path,opts),data=await res.json();if(!res.ok)throw Error(data.error||'Request failed');return data;
}
function showNav(){
 const all=catalog.skills.filter(s=>s.kind===kind),reviewed=all.filter(s=>catalog.status[s.id]?.reviewed).length;
 $('progress').textContent=reviewed+' / '+all.length+' reviewed in this tab';$('meter').max=Math.max(1,all.length);$('meter').value=reviewed;
 const q=$('search').value.trim().toLowerCase(),nav=$('skills');nav.replaceChildren();
 for(const row of all.filter(s=>(!$('pending').checked||!catalog.status[s.id]?.reviewed)&&(s.title+' '+s.file).toLowerCase().includes(q))){
  const status=catalog.status[row.id]||{},b=button(row.title,()=>openSkill(row.id));
  b.setAttribute('aria-current',current?.row.id===row.id?'true':'false');
  add(b,el('span','nav-meta '+(status.reviewed?'reviewed':''),status.error?'Read error':status.reviewed?'Reviewed · '+status.count+' accepted'+(status.custom?' + custom':''):row.suggestions.length+' suggestions'));
  nav.append(b);
 }
 if(!nav.children.length)nav.append(el('p','muted small','No matching skills.'));
 $('existing').setAttribute('aria-pressed',String(kind==='existing'));$('proposed').setAttribute('aria-pressed',String(kind==='proposed'));
}
function newDecision(row,data){
 const saved=data.decision||{selected:[],notes:{},custom:''},draft=readLocal(row.id);
 if(draft&&draft.revision!==data.revision)notice('A saved browser draft is based on an older file revision. Its inputs were preserved for review; check them against the current file before saving.',true);
 return draft?.decision||structuredClone(saved);
}
async function openSkill(id){
 if(busy)return;
 const row=catalog.skills.find(s=>s.id===id);if(!row)return;
 const request=++loadSeq;current=null;notice();$('detail').replaceChildren(el('p','muted','Loading skill…'));
 try{
  const data=await api('/api/skill?version='+version+'&id='+encodeURIComponent(id));if(request!==loadSeq)return;
  current={row,data,decision:newDecision(row,data)};render();showNav();
 }catch(e){if(request!==loadSeq)return;notice(e.message,true);$('detail').replaceChildren();}
}
function changed(){
 if(!current)return;
 putLocal(current.row.id,{revision:current.data.revision,decision:current.decision});
 const count=$('count');if(count)count.textContent=current.decision.selected.length+' selected'+(current.decision.custom.trim()?' + custom instructions':'')+' · unsaved';
 const preview=$('preview');if(preview){preview.hidden=true;preview.replaceChildren();}
}
function panel(){return el('section','panel');}
function disclosure(title,text,pre=false){const d=el('details');add(d,el('summary','',title),el(pre?'pre':'p',pre?'':'rule',text));return d;}
function render(){
 const {row,data,decision}=current,editable=version===catalog.index.active,root=$('detail');root.replaceChildren();
 const intro=panel(),head=el('div','heading'),left=el('div');
 add(left,el('p','eyebrow',row.kind==='existing'?'Existing skill':'Proposed new skill · skeleton'),el('h2','',row.title));
 add(head,left,el('span','state '+(data.decision?'done':''),data.decision?'Reviewed on disk':'Pending review'));
 add(intro,head,el('p','path','skills-draft/'+row.file),el('p','description',row.analysis),disclosure('Related skills and assessment boundaries',row.related.join('\n')+'\n\nAvoid: '+row.rejected),disclosure('Read current Markdown ('+data.content.length.toLocaleString()+' characters)',data.content,true));
 root.append(intro);
 const list=panel(),top=el('div','section-top'),actions=el('div','actions');
 const all=button('Select all',()=>{decision.selected=row.suggestions.map(s=>s.id);changed();render();}),none=button('Clear selection',()=>{decision.selected=[];changed();render();});
 all.disabled=none.disabled=!editable;add(actions,all,none);add(top,el('h3','','Suggested additions'),actions);list.append(top);
 for(const s of row.suggestions){
  const chosen=decision.selected.includes(s.id),card=el('article','check-card'+(chosen?' chosen':'')),label=el('label','check-label'),check=el('input');check.type='checkbox';check.checked=chosen;check.disabled=!editable;
  const notes=el('div','notes');notes.hidden=!chosen;
  const noteLabel=el('label','','Your refinement (optional)');const note=el('textarea');note.id='note-'+s.id;noteLabel.htmlFor=note.id;note.value=decision.notes[s.id]||'';note.placeholder='Change wording, add a condition, or specify an exception…';note.maxLength=8000;note.disabled=!editable;
  note.addEventListener('input',()=>{decision.notes[s.id]=note.value;changed();});
  check.addEventListener('change',()=>{if(check.checked)decision.selected.push(s.id);else decision.selected=decision.selected.filter(x=>x!==s.id);card.classList.toggle('chosen',check.checked);notes.hidden=!check.checked;changed();});
  add(label,check,el('span','',s.title),el('span','priority '+(s.priority==='High'?'high':''),s.priority+' priority'));
  add(notes,noteLabel,note);add(card,label,el('p','why',s.why),disclosure('View exact proposed instruction',s.text),notes);list.append(card);
 }
 root.append(list);
 const custom=panel();custom.classList.add('custom');const label=el('label','','Additional instructions for this skill'),text=el('textarea');text.id='custom';label.htmlFor=text.id;text.value=decision.custom;text.maxLength=30000;text.disabled=!editable;text.placeholder='Add your own instructions, independently of suggested changes…';text.addEventListener('input',()=>{decision.custom=text.value;changed();});
 add(custom,el('h3','','Your own additions'),el('p','muted small','These will be added to the same reviewed section at the top of the draft.'),label,text);root.append(custom);
 const preview=panel();preview.id='preview';preview.hidden=true;root.append(preview);
 const bar=el('div','savebar'),count=el('span','muted small');count.id='count';count.textContent=decision.selected.length+' selected'+(decision.custom.trim()?' + custom instructions':'')+(readLocal(row.id)?' · unsaved':data.decision?' · saved':'');
 const controls=el('div','actions'),reload=button('Reload file',()=>openSkill(row.id)),discard=button('Discard unsaved',()=>{clearLocal(row.id);openSkill(row.id);}),pv=button('Preview Markdown',()=>submit(false)),save=button('Update skill',()=>submit(true),'primary');
 pv.disabled=save.disabled=!editable;add(controls,reload,discard,pv,save);add(bar,count,controls);root.append(bar);
 if(!editable)root.prepend(el('p','notice','Historical round: read-only.'));
}
async function submit(save){
 if(!current||busy)return;
 const snapshot=current;busy=true;for(const b of $('detail').querySelectorAll('button,input,textarea'))b.disabled=true;
 notice();
 try{
  const data=await api(save?'/api/update':'/api/preview',{version,id:snapshot.row.id,revision:snapshot.data.revision,...snapshot.decision});
  if(save){
   snapshot.data=data;snapshot.decision=structuredClone(data.decision);
   clearLocal(snapshot.row.id);catalog.status[snapshot.row.id]={reviewed:true,count:data.decision.selected.length,custom:!!data.decision.custom};
   render();showNav();notice('Updated skills-draft/'+data.path+' on disk. Review the Git diff and push when ready.');
  }else{
   const box=$('preview');box.replaceChildren(el('h3','','Full Markdown preview'),el('p','muted small','No file has been changed.'),el('pre','',data.content));box.hidden=false;box.scrollIntoView({block:'start',behavior:'smooth'});
  }
 }catch(e){notice(e.message,true);}
 finally{busy=false;if(version===catalog.index.active)for(const b of $('detail').querySelectorAll('button,input,textarea'))b.disabled=false;}
}
async function loadRound(v){
 if(busy)return;
 const request=++loadSeq;current=null;notice();
 try{
  const data=await api('/api/catalog'+(v?'?version='+v:''));if(request!==loadSeq)return;
  catalog=data;version=data.version;const select=$('round');select.replaceChildren();
  for(const n of [...new Set([...data.index.versions,...data.index.planned])].sort((a,b)=>a-b)){
   const option=el('option','','Version '+n+(data.index.versions.includes(n)?n===data.index.active?' · current':'':' · planned'));option.value=n;option.disabled=!data.index.versions.includes(n);select.append(option);
  }
  select.value=version;$('baseline').textContent='Baseline '+data.baseline.slice(0,10)+' · '+data.skills.length+' skills';
  showNav();const first=data.skills.find(s=>s.kind===kind&&!data.status[s.id]?.reviewed)||data.skills.find(s=>s.kind===kind);if(first)await openSkill(first.id);
 }catch(e){notice(e.message,true);}
}
for(const k of ['existing','proposed'])$(k).addEventListener('click',()=>{if(busy)return;kind=k;showNav();const first=catalog.skills.find(s=>s.kind===k&&!catalog.status[s.id]?.reviewed)||catalog.skills.find(s=>s.kind===k);if(first)openSkill(first.id);});
$('search').addEventListener('input',()=>catalog&&showNav());$('pending').addEventListener('change',()=>catalog&&showNav());$('round').addEventListener('change',()=>loadRound(Number($('round').value)));loadRound();
