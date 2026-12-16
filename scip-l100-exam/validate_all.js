// usage: node validate_sets.js <dir with testapp.html + set files> [backupOriginal.html] [dir with previous set files]
// Checks the original bank, New Sets 1-3, and the Final Section bank (new_set4_conceptual_part1/2.js).
const fs=require('fs'),vm=require('vm'),path=require('path');
const dir=process.argv[2], backup=process.argv[3], prevDir=process.argv[4];
const crypto=require('crypto');
const html=fs.readFileSync(path.join(dir,'testapp.html'),'utf8');
const scripts=[...html.matchAll(/<script>([\s\S]*?)<\/script>/g)].map(m=>m[1]);
let fail=0; const bad=m=>{fail++;console.log('FAIL:',m)}; const ok=m=>console.log('ok  :',m);
// 0) syntax
scripts.forEach((c,i)=>{try{new vm.Script(c)}catch(e){bad('inline script '+i+' syntax '+e.message)}});
// 1) original bank
const ctx={window:{}}; vm.createContext(ctx); vm.runInContext(scripts[0]+';this.QB=QB;',ctx);
const QB=ctx.QB; QB.length===277?ok('original bank = 277 questions (user said 270; the real count is 277)'):bad('original count '+QB.length);
if(backup){ const b=fs.readFileSync(backup,'utf8'); const bs=[...b.matchAll(/<script>([\s\S]*?)<\/script>/g)].map(m=>m[1]);
  const bc={window:{}}; vm.createContext(bc); vm.runInContext(bs[0]+';this.QB=QB;',bc); const key=q=>JSON.stringify([q.id,q.s,q.t,q.q,q.o,q.a]);
  (bc.QB.length===QB.length&&bc.QB.every((q,i)=>key(q)===key(QB[i])))?ok('original questions (id, section, type, stem, options, answer key) are identical to the backup'):bad('original bank questions changed'); }
// 2) sets
const sets={};
for(const k of [1,2,3]){ const f=path.join(dir,`new_set${k}.js`); if(!fs.existsSync(f)){bad('missing '+f);continue;}
  const c={window:{}}; vm.createContext(c); try{ vm.runInContext(fs.readFileSync(f,'utf8'),c);}catch(e){bad(`new_set${k}.js syntax: ${e.message}`);continue;}
  sets[k]=c.window.NEWSETS[k];
  if(prevDir){ const pf=path.join(prevDir,`new_set${k}.js`); if(fs.existsSync(pf)){ const pc={window:{}}; vm.createContext(pc); vm.runInContext(fs.readFileSync(pf,'utf8'),pc); const P=pc.window.NEWSETS[k], key=q=>JSON.stringify([q.m,q.multi,q.q,q.o,q.a]);
      (P.length===sets[k].length&&P.every((q,i)=>key(q)===key(sets[k][i])))?ok(`new_set${k}.js questions (stem, options, answer key) are identical to the previous release`):bad(`new_set${k}.js questions changed`);} } }
{ const c={window:{}}; vm.createContext(c); let okf=true;
  for(const f of ['new_set4_conceptual_part1.js','new_set4_conceptual_part2.js']){ const p=path.join(dir,f); if(!fs.existsSync(p)){bad('missing '+f);okf=false;continue;} try{vm.runInContext(fs.readFileSync(p,'utf8'),c);}catch(e){bad(f+' syntax: '+e.message);okf=false;} }
  if(okf){ const p1=c.window.NEWSETS['4a']||[], p2=c.window.NEWSETS['4b']||[];
    p1.length===96?ok('Final part 1 = 96 (modules 1-4)'):bad('Final part 1 has '+p1.length);
    p2.length===104?ok('Final part 2 = 104 (modules 5-9)'):bad('Final part 2 has '+p2.length);
    p1.some(q=>q.m>4)&&bad('part 1 contains modules 5-9'); p2.some(q=>q.m<5)&&bad('part 2 contains modules 1-4');
    sets[4]=p1.concat(p2); } }
const BP=[18,6,6,18,18,10,10,9,5], BP4=[36,12,12,36,36,20,20,18,10];
for(const k in sets){ const S=sets[k].map((q,i)=>q);
  const F=k==='4', N=F?200:100, name=F?'Final Section':'Set '+k;
  S.length===N?ok(`${name} = ${N}`):bad(`${name} has ${S.length}`);
  const per=Array(9).fill(0); let multi=0, tf=0;
  S.forEach((q,i)=>{ const id=(k==='4'?'F#':`S${k}#`)+(i+1);
    if(!(q.m>=1&&q.m<=9)) bad(id+' bad m'); else per[q.m-1]++;
    if(typeof q.q!=='string'||q.q.length<25) bad(id+' short q');
    if(!Array.isArray(q.o)) return bad(id+' no o');
    if(F){ if(q.multi!==undefined&&q.multi!==true) bad(id+' multi must be true or absent'); q={...q,multi:!!q.multi}; }
    else if(typeof q.multi!=='boolean') bad(id+' multi not boolean');
    const isTF=!q.multi&&q.o.length===2; if(isTF){ tf++; if(!F) bad(id+' True/False only expected in the Final Section'); if(q.o[0]!=='True'||q.o[1]!=='False') bad(id+' T/F options must be ["True","False"]'); if(!/\(True \/ False\)$/.test(q.q)) bad(id+' T/F stem should end with (True / False)'); }
    if(q.multi){ multi++; if(!(q.o.length>=4&&q.o.length<=6)) bad(id+' multi needs 4-6 options'); if(!Array.isArray(q.a)||q.a.length<2) bad(id+' multi a must be array >=2');
      else { const s=[...q.a].sort((x,y)=>x-y); if(s.join()!==q.a.join()) bad(id+' a not sorted'); if(new Set(q.a).size!==q.a.length) bad(id+' dup a'); if(q.a.length===q.o.length) bad(id+' all options correct'); } }
    else { if(!isTF&&q.o.length!==4) bad(id+' single needs 4 options'); if(!Number.isInteger(q.a)) bad(id+' single a must be integer'); }
    const aa=Array.isArray(q.a)?q.a:[q.a]; aa.forEach(x=>{ if(!(x>=0&&x<q.o.length)) bad(id+' a out of range'); });
    if(!Array.isArray(q.w)||q.w.length!==q.o.length) bad(id+' w length');
    else q.w.forEach((w,j)=>{ if(!w||w.length<15) bad(id+' empty w'+j); const r=/^(Correct|Wrong)/.exec(w); if(r){ const isA=aa.includes(j); const nt=/NOT|EXCEPT/.test(q.q); if(!nt && (r[1]==='Correct')!==isA) bad(`${id} w[${j}] says ${r[1]} but key says ${isA}`);} });
    if(!q.e||q.e.length<60) bad(id+' short e'); if(!q.tip||q.tip.length<15) bad(id+' short tip');
    if(new Set(q.o.map(s=>s.trim().toLowerCase())).size!==q.o.length) bad(id+' duplicate options');
    if(/\bletter\b|option [A-F]\b|\b[A-F]\) /.test(q.e+q.tip+q.w.join(' '))) bad(id+' explanation refers to option letters (options are shuffled)');
  });
  const bp=F?BP4:BP; per.join()===bp.join()?ok(`${name} per-module ${per.join('/')}`):bad(`${name} per-module ${per.join('/')} expected ${bp.join('/')}`);
  if(!F) (multi>=20&&multi<=25)?ok(`Set ${k} multi-select = ${multi}`):bad(`Set ${k} multi-select = ${multi} (want 20-25)`);
  else { const single=N-multi-tf, pc=x=>Math.round(x/N*1000)/10;
    console.log(`      Final Section mix: single ${single} (${pc(single)}%), multi ${multi} (${pc(multi)}%), True/False ${tf} (${pc(tf)}%)`);
    (single/N>=0.65&&single/N<=0.75)?ok('single-choice share within ~70%'):bad('single-choice share off target');
    (multi/N>=0.15&&multi/N<=0.20)?ok('multi-select share within 15-20%'):bad('multi-select share off target');
    (tf/N>=0.10&&tf/N<=0.15)?ok('True/False share within 10-15%'):bad('True/False share off target');
    const long=S.filter(q=>q.q.split(/(?<=[.?!])\s+(?=[A-Z])/).length>2).length; long?bad(long+' Final Section stems have more than 2 sentences'):ok('every Final Section stem is 1-2 sentences'); }
}
// 3) duplicates / near-duplicates
const norm=s=>s.toLowerCase().replace(/[^a-z0-9 ]+/g,' ').replace(/\s+/g,' ').trim();
const tri=s=>{const w=norm(s).split(' '),t=new Set();for(let i=0;i<w.length-2;i++)t.add(w[i]+' '+w[i+1]+' '+w[i+2]);return t;};
const jac=(a,b)=>{let n=0;for(const x of a)if(b.has(x))n++;return n/((a.size+b.size-n)||1);};
const all=QB.map(q=>({id:'orig#'+q.id,q:q.q})); for(const k in sets) sets[k].forEach((q,i)=>all.push({id:(k==='4'?'F#':`S${k}#`)+(i+1),q:q.q}));
const total=all.length; total===777?ok(`grand total = ${total} questions (277 original + 300 in Sets 1-3 + 200 in the Final Section)`):bad('grand total '+total);
all.forEach(x=>{x.n=norm(x.q);x.t=tri(x.q);});
const seen=new Map(); let exact=0; all.forEach(x=>{ if(seen.has(x.n)){exact++;bad('exact duplicate '+x.id+' = '+seen.get(x.n));} else seen.set(x.n,x.id); });
let near=0,maxJ=0,maxPair=''; const TH=0.35;
for(let i=0;i<all.length;i++) for(let j=i+1;j<all.length;j++){ if(all[i].id.startsWith('orig')&&all[j].id.startsWith('orig')) continue;
  const v=jac(all[i].t,all[j].t); if(v>maxJ){maxJ=v;maxPair=all[i].id+' ~ '+all[j].id;} if(v>=TH){near++;bad(`near-duplicate (${v.toFixed(2)}) ${all[i].id} ~ ${all[j].id}\n   ${all[i].q.slice(0,120)}\n   ${all[j].q.slice(0,120)}`);} }
if(!exact) ok(`no exact duplicate stems across ${all.length} questions`);
if(!near) ok(`no near-duplicate stems (trigram Jaccard >= ${TH}); highest pair ${maxJ.toFixed(2)} ${maxPair}`);
console.log(fail?`\n${fail} FAILURE(S)`:'\nALL CHECKS PASSED'); process.exit(fail?1:0);
