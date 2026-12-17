// Run from the repo root: node apply_fill_v2.js   (needs additions_old.json and additions_new.json next to it; safe to re-run)
// 1. removes the stances that the first version of the fill added (only where the stance is still exactly the one that was added)
// 2. adds the smaller second version: at most 4 stances, and only for ideologies with fewer than 16 stances,
//    because the full fill made answers less discriminating (tools/check_scoring.js "3 strongest stances" fell below 90%).
const fs=require('fs'),path=require('path');
const oldA=JSON.parse(fs.readFileSync(path.join(__dirname,'additions_old.json'),'utf8'));
const newA=JSON.parse(fs.readFileSync(path.join(__dirname,'additions_new.json'),'utf8'));
let d=fs.readFileSync('data.js','utf8');
const stamp=Date.now();fs.copyFileSync('data.js','data.js.backup-fill2-'+stamp);
let j=null;try{j=JSON.parse(fs.readFileSync('ideology_scores.json','utf8'));fs.copyFileSync('ideology_scores.json','ideology_scores.json.backup-fill2-'+stamp);}catch(e){}
const esc=s=>s.replace(/[.*+?^${}()|[\]\\]/g,'\\$&');
const split=s=>s.split('|').filter(Boolean);
let removed=0,added=0,labels=0;
const names=new Set([...Object.keys(oldA),...Object.keys(newA)]);
for(const label of names){
  const re=new RegExp('(\\n\\s*"'+esc(label)+'": ")((?:[A-Za-z0-9_]+:-?[0-9.]+\\|?)+)(")');
  const m=d.match(re); if(!m) continue;
  let parts=split(m[2]);
  const oldSet=new Set(split(oldA[label]||''));
  const before=parts.length;
  parts=parts.filter(p=>!oldSet.has(p));            // exactly the old additions
  removed+=before-parts.length;
  const have=new Set(parts.map(p=>p.slice(0,p.lastIndexOf(':'))));
  for(const p of split(newA[label]||'')){const v=p.slice(0,p.lastIndexOf(':'));if(!have.has(v)){parts.push(p);have.add(v);added++;}}
  const joined=parts.join('|');
  d=d.replace(re,(a,b,c,e)=>b+joined+e);
  if(j&&j[label]) j[label].s=joined;
  labels++;
}
fs.writeFileSync('data.js',d);
if(j) fs.writeFileSync('ideology_scores.json',JSON.stringify(j,null,2)+'\n');
console.log('ideologies touched:',labels,'| old stances removed:',removed,'| new stances added:',added);
