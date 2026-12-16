// usage: node validate.js <dir with testapp.html + new_set*.js> [backupOriginal.html]
const fs=require('fs'),vm=require('vm'),path=require('path');
const dir=process.argv[2], backup=process.argv[3];
const html=fs.readFileSync(path.join(dir,'testapp.html'),'utf8');
const scripts=[...html.matchAll(/<script>([\s\S]*?)<\/script>/g)].map(m=>m[1]);
let fail=0; const bad=m=>{fail++;console.log('FAIL:',m)}; const ok=m=>console.log('ok  :',m);
// 0) syntax
scripts.forEach((c,i)=>{try{new vm.Script(c)}catch(e){bad('inline script '+i+' syntax '+e.message)}});
// 1) original bank
const ctx={window:{}}; vm.createContext(ctx); vm.runInContext(scripts[0]+';this.QB=QB;',ctx);
const QB=ctx.QB; QB.length===277?ok('original bank = 277 questions (user said 270; the real count is 277)'):bad('original count '+QB.length);
if(backup){ const b=fs.readFileSync(backup,'utf8'); const bs=[...b.matchAll(/<script>([\s\S]*?)<\/script>/g)].map(m=>m[1]);
  bs[0]===scripts[0]?ok('original question-bank script is byte-identical to the backup'):bad('original bank script changed'); }
// 2) sets
const sets={};
for(const k of [1,2,3]){ const f=path.join(dir,`new_set${k}.js`); if(!fs.existsSync(f)){bad('missing '+f);continue;}
  const c={window:{}}; vm.createContext(c); try{ vm.runInContext(fs.readFileSync(f,'utf8'),c);}catch(e){bad(`new_set${k}.js syntax: ${e.message}`);continue;}
  sets[k]=c.window.NEWSETS[k]; }
const BP=[18,6,6,18,18,10,10,9,5];
for(const k in sets){ const S=sets[k];
  S.length===100?ok(`Set ${k} = 100`):bad(`Set ${k} has ${S.length}`);
  const per=Array(9).fill(0); let multi=0;
  S.forEach((q,i)=>{ const id=`S${k}#${i+1}`;
    if(!(q.m>=1&&q.m<=9)) bad(id+' bad m'); else per[q.m-1]++;
    if(typeof q.q!=='string'||q.q.length<25) bad(id+' short q');
    if(!Array.isArray(q.o)) return bad(id+' no o');
    if(typeof q.multi!=='boolean') bad(id+' multi not boolean');
    if(q.multi){ multi++; if(!(q.o.length>=4&&q.o.length<=6)) bad(id+' multi needs 4-6 options'); if(!Array.isArray(q.a)||q.a.length<2) bad(id+' multi a must be array >=2');
      else { const s=[...q.a].sort((x,y)=>x-y); if(s.join()!==q.a.join()) bad(id+' a not sorted'); if(new Set(q.a).size!==q.a.length) bad(id+' dup a'); if(q.a.length===q.o.length) bad(id+' all options correct'); } }
    else { if(q.o.length!==4) bad(id+' single needs 4 options'); if(!Number.isInteger(q.a)) bad(id+' single a must be integer'); }
    const aa=Array.isArray(q.a)?q.a:[q.a]; aa.forEach(x=>{ if(!(x>=0&&x<q.o.length)) bad(id+' a out of range'); });
    if(!Array.isArray(q.w)||q.w.length!==q.o.length) bad(id+' w length');
    else q.w.forEach((w,j)=>{ if(!w||w.length<15) bad(id+' empty w'+j); const r=/^(Correct|Wrong)/.exec(w); if(r){ const isA=aa.includes(j); const nt=/NOT|EXCEPT/.test(q.q); if(!nt && (r[1]==='Correct')!==isA) bad(`${id} w[${j}] says ${r[1]} but key says ${isA}`);} });
    if(!q.e||q.e.length<60) bad(id+' short e'); if(!q.tip||q.tip.length<15) bad(id+' short tip');
    if(new Set(q.o.map(s=>s.trim().toLowerCase())).size!==q.o.length) bad(id+' duplicate options');
    if(/\bletter\b|option [A-F]\b|\b[A-F]\) /.test(q.e+q.tip+q.w.join(' '))) bad(id+' explanation refers to option letters (options are shuffled)');
  });
  per.join()===BP.join()?ok(`Set ${k} per-module ${per.join('/')}`):bad(`Set ${k} per-module ${per.join('/')} expected ${BP.join('/')}`);
  (multi>=20&&multi<=25)?ok(`Set ${k} multi-select = ${multi}`):bad(`Set ${k} multi-select = ${multi} (want 20-25)`);
}
// 3) duplicates / near-duplicates
const norm=s=>s.toLowerCase().replace(/[^a-z0-9 ]+/g,' ').replace(/\s+/g,' ').trim();
const tri=s=>{const w=norm(s).split(' '),t=new Set();for(let i=0;i<w.length-2;i++)t.add(w[i]+' '+w[i+1]+' '+w[i+2]);return t;};
const jac=(a,b)=>{let n=0;for(const x of a)if(b.has(x))n++;return n/((a.size+b.size-n)||1);};
const all=QB.map(q=>({id:'orig#'+q.id,q:q.q})); for(const k in sets) sets[k].forEach((q,i)=>all.push({id:`S${k}#${i+1}`,q:q.q}));
all.forEach(x=>{x.n=norm(x.q);x.t=tri(x.q);});
const seen=new Map(); let exact=0; all.forEach(x=>{ if(seen.has(x.n)){exact++;bad('exact duplicate '+x.id+' = '+seen.get(x.n));} else seen.set(x.n,x.id); });
let near=0,maxJ=0,maxPair=''; const TH=0.35;
for(let i=0;i<all.length;i++) for(let j=i+1;j<all.length;j++){ if(all[i].id.startsWith('orig')&&all[j].id.startsWith('orig')) continue;
  const v=jac(all[i].t,all[j].t); if(v>maxJ){maxJ=v;maxPair=all[i].id+' ~ '+all[j].id;} if(v>=TH){near++;bad(`near-duplicate (${v.toFixed(2)}) ${all[i].id} ~ ${all[j].id}\n   ${all[i].q.slice(0,120)}\n   ${all[j].q.slice(0,120)}`);} }
if(!exact) ok(`no exact duplicate stems across ${all.length} questions`);
if(!near) ok(`no near-duplicate stems (trigram Jaccard >= ${TH}); highest pair ${maxJ.toFixed(2)} ${maxPair}`);
console.log(fail?`\n${fail} FAILURE(S)`:'\nALL CHECKS PASSED'); process.exit(fail?1:0);
