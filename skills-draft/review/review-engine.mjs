function blockBounds(md,version){
 const start="<!-- skills-review:v"+version+":start -->",end="<!-- skills-review:v"+version+":end -->";
 const a=md.indexOf(start),b=md.indexOf(end);
 if(a<0&&b<0)return null;
 if(a<0||b<a||md.indexOf(start,a+start.length)>=0||md.indexOf(end,b+end.length)>=0)throw Error("Invalid review block; inspect the Markdown before editing.");
 let last=b+end.length;
 if(md.slice(last,last+2)==="\r\n")last+=2;else if(md[last]==="\n")last++;
 if(md.slice(last,last+2)==="\r\n")last+=2;else if(md[last]==="\n")last++;
 return {a,last,start,end};
}

function compose(md,version,row,decision,encode){
 const bounds=blockBounds(md,version);
 const marker=/<!--\s*skills-review:/i;
 const chosen=row.suggestions.filter(s=>decision.selected.includes(s.id));
 const notes=decision.notes||{},custom=(decision.custom||"").trim();
 for(const x of [custom,...Object.values(notes)])if(marker.test(x))throw Error("Review marker text is reserved.");
 const lines=["<!-- skills-review:v"+version+":start -->","<!-- skills-review:state "+encode(JSON.stringify({selected:chosen.map(s=>s.id),notes:Object.fromEntries(chosen.map(s=>[s.id,(notes[s.id]||"").trim()])),custom}))+" -->"];
 if(chosen.length||custom){
 lines.push("","## Approved review additions (version "+version+")","","Apply these reviewed additions where applicable. Explicit user refinements take precedence over the corresponding suggestion. These additions supersede contradictory older defaults; reconcile the underlying sections in a later review rather than silently deleting them.");
 for(const s of chosen){lines.push("","### "+s.title,"",s.text);const note=(notes[s.id]||"").trim();if(note)lines.push("","**User refinement:**", "",note);}
 if(custom)lines.push("","### Additional user instructions","",custom);
 }else{lines.push("","<!-- Reviewed: no additions accepted for this round. -->");}
 lines.push("","<!-- skills-review:v"+version+":end -->","","");
 const block=lines.join("\n");
 if(bounds)return md.slice(0,bounds.a)+block+md.slice(bounds.last);
 let offset=0;
 const fm=md.match(/^(?:\uFEFF)?---\r?\n[\s\S]*?\r?\n---(?:\r?\n|$)/);
 if(fm)offset=fm[0].length;
 else if(/^(?:\uFEFF)?---\r?\n/.test(md))throw Error("Unclosed YAML front matter; repair before updating.");
 else if(md.charCodeAt(0)===0xFEFF)offset=1;
 const prefix=md.slice(0,offset),suffix=md.slice(offset);
 return prefix+(offset>0&&!prefix.endsWith("\n")?"\n":"")+(offset>1?"\n":"")+block+suffix;
}

function decisionFrom(md,version,decode){
 const bounds=blockBounds(md,version);
 if(!bounds)return null;
 const m=md.slice(bounds.a,bounds.last).match(/<!-- skills-review:state ([A-Za-z0-9+/=]+) -->/);
 if(!m)throw Error("Review block metadata missing.");
 return JSON.parse(decode(m[1]));
}

export { blockBounds, compose, decisionFrom };
