// BRIDGE: game.js ko chhede bina patches/ se update + bug fix.
(()=>{
const B=window.Bridge={hooks:{},status:{},errs:{},_cur:null,
 on(e,fn){(B.hooks[e]=B.hooks[e]||[]).push({fn,p:B._cur})},
 emit(e,...a){(B.hooks[e]||[]).slice().forEach(h=>{try{h.fn(...a)}catch(x){B.fail(h.p,x)}})},
 pipe(e,v,...a){(B.hooks[e]||[]).slice().forEach(h=>{try{const r=h.fn(v,...a);if(r!==undefined)v=r}catch(x){B.fail(h.p,x)}});return v},
 // kisi bhi function ko replace karo; error aaye to original chalega
 override(o,k,fn){const orig=o[k],p=B._cur;o[k]=function(...a){try{return fn.call(this,orig.bind(this),...a)}catch(x){B.fail(p,x);return orig.apply(this,a)}}},
 register(name,fn){B._cur=name;try{fn(window.FURY,B);B.status[name]='ok'}catch(x){B.fail(name,x)}B._cur=null},
 fail(p,x){p=p||'core';B.errs[p]=(B.errs[p]||0)+1;B.status[p]='error';
  const el=document.getElementById('err');if(el){el.textContent='['+p+'] '+x.message;el.classList.remove('hide')}
  if(p!=='core'&&B.errs[p]>=3)for(const e in B.hooks)B.hooks[e]=B.hooks[e].filter(h=>h.p!==p)}, // 3 errors = patch auto-off
 async load(){let m;try{m=await (await fetch('patches/manifest.json?'+Date.now())).json()}catch(x){return}
  for(const p of m.patches||[]){if(!p.enabled)continue;
   await new Promise(r=>{const s=document.createElement('script');s.src='patches/'+p.file+'?'+(p.v||Date.now());s.onload=s.onerror=r;document.head.appendChild(s)})}}
};
addEventListener('error',e=>B.fail('core',{message:e.message}));
})();
