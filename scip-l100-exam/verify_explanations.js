// usage: node verify_explanations.js <dir with testapp.html + question files> <baseline dir with the previous release>
// Checks the Check Answer explanation upgrade across all 777 questions:
//  1. same question count per bank, and stems / options / answer keys unchanged versus the baseline
//  2. every explanation (e) has at least 35 words and at least 3 sentences
//  3. every question has an exam tip, and every new-set question has one justification per option
//  4. no JavaScript syntax errors in testapp.html or any linked question file
const fs=require('fs'),vm=require('vm'),path=require('path');
const [dir,base]=process.argv.slice(2);
if(!dir||!base){ console.log('usage: node verify_explanations.js <dir> <baselineDir>'); process.exit(2); }
let fail=0; const bad=m=>{fail++;console.log('FAIL:',m)}; const ok=m=>console.log('ok  :',m);
const FILES={1:'new_set1.js',2:'new_set2.js',3:'new_set3.js','4a':'new_set4_conceptual_part1.js','4b':'new_set4_conceptual_part2.js'};
function load(d,label){
  const html=fs.readFileSync(path.join(d,'testapp.html'),'utf8');
  const scripts=[...html.matchAll(/<script>([\s\S]*?)<\/script>/g)].map(m=>m[1]);
  scripts.forEach((c,i)=>{ try{ new vm.Script(c); }catch(e){ bad(`${label} testapp.html inline script ${i}: ${e.message}`); } });
  const srcs=[...html.matchAll(/<script src="([^"]+)"/g)].map(m=>m[1]);
  const c={window:{}}; vm.createContext(c); vm.runInContext(scripts[0]+';this.QB=QB;',c);
  const banks={orig:c.QB};
  for(const [k,f] of Object.entries(FILES)){
    if(!srcs.includes(f)) bad(`${label} testapp.html does not load ${f}`);
    const x={window:{}}; vm.createContext(x);
    try{ vm.runInContext(fs.readFileSync(path.join(d,f),'utf8'),x); }catch(e){ bad(`${label} ${f} syntax: ${e.message}`); continue; }
    banks[k]=x.window.NEWSETS[k];
  }
  return banks;
}
const cur=load(dir,'current'), old=load(base,'baseline');
const words=s=>(String(s||'').trim().match(/\S+/g)||[]).length;
const sentences=s=>(String(s||'').match(/[.!?]['")\]]*(\s|$)/g)||[]).length;
const key=q=>JSON.stringify([q.id,q.s,q.t,q.m,q.multi,q.q,q.o,q.a]);
let total=0, wTot=0, minW=1e9, shortList=[], fewSent=[], noTip=[], badW=[], changed=[];
for(const k of Object.keys(old)){
  const A=cur[k]||[], B=old[k]||[]; total+=A.length;
  A.length===B.length?ok(`${k}: ${A.length} questions (baseline ${B.length})`):bad(`${k}: ${A.length} questions, baseline ${B.length}`);
  A.forEach((q,i)=>{ const id=k==='orig'?'#'+q.id:`${k}#${i+1}`;
    if(!B[i]||key(q)!==key(B[i])) changed.push(id);
    const w=words(q.e); wTot+=w; minW=Math.min(minW,w);
    if(w<35) shortList.push(`${id}(${w})`);
    if(sentences(q.e)<3) fewSent.push(id);
    if(!q.tip||!String(q.tip).trim()) noTip.push(id);
    if(k!=='orig'&&(!Array.isArray(q.w)||q.w.length!==q.o.length)) badW.push(id);
  });
}
total===777?ok('grand total = 777 questions'):bad('grand total '+total);
changed.length?bad('stem/options/answer changed: '+changed.join(' ')):ok('no stem, option list or answer key changed (all 777 compared with the baseline)');
shortList.length?bad('explanations under 35 words: '+shortList.join(' ')):ok(`every explanation has at least 35 words (min ${minW}, average ${Math.round(wTot/total)})`);
fewSent.length?bad('explanations with fewer than 3 sentences: '+fewSent.join(' ')):ok('every explanation has at least 3 sentences');
noTip.length?bad('missing exam tip: '+noTip.join(' ')):ok('every question has an exam tip');
badW.length?bad('per-option justifications missing: '+badW.join(' ')):ok('every new-set question has one justification per option');
console.log(fail?`\n${fail} CHECK(S) FAILED`:'\nALL CHECKS PASSED'); process.exit(fail?1:0);
