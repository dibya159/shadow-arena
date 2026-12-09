// CORE: isko mat chhedo. Updates ke liye patches/ + bridge.js use karo.
(()=>{
const B=window.Bridge,$=id=>document.getElementById(id);
const F=window.FURY={ver:'1.0',cfg:{speed:5,gravity:-28,jump:10,aiLevel:.5,arena:2.8,time:60,
 atk:{punch:{dur:.3,hit:.12,range:1.5,dmg:8,cost:0},kick:{dur:.45,hit:.2,range:1.9,dmg:12,cost:0},special:{dur:.7,hit:.3,range:3.4,dmg:25,cost:50}}}};
let S;try{S=JSON.parse(localStorage.getItem('fury'))}catch(e){}
S=F.save=Object.assign({name:'Player',coins:0,xp:0},S||{});S.up=Object.assign({str:0,spd:0,def:0},S.up);
F.persist=()=>{try{localStorage.setItem('fury',JSON.stringify(S))}catch(e){}};
let R,sc,cam,P,E,run=false,tl=0,combo=0,ct=0,shake=0,fx=[],K={};
const inp={x:0,jump:0,punch:0,kick:0,block:0,special:0};
const lv=()=>Math.floor(S.xp/100)+1;
const DEF={joy:{x:.2,y:.86,s:1},punch:{x:.84,y:.84,s:1},kick:{x:.64,y:.9,s:1},special:{x:.88,y:.67,s:1},jump:{x:.65,y:.73,s:1},block:{x:.42,y:.9,s:1}};
const ST=F.set=S.set=Object.assign({gfx:'high',fps:60,sens:1,shake:1,vib:1,op:.6},S.set);ST.lay=ST.lay||{};for(const k in DEF)ST.lay[k]=Object.assign({},DEF[k],ST.lay[k]);
let editing=false,sel='punch',drag=0,ja=0,lr=0;const clamp=(v,a=0,b=1)=>Math.max(a,Math.min(b,v));

F.toast=t=>{const e=$('toast');e.textContent=t;e.classList.remove('hide');clearTimeout(e._t);e._t=setTimeout(()=>e.classList.add('hide'),2200)};
F.fs=()=>{try{const d=document.documentElement;(d.requestFullscreen||d.webkitRequestFullscreen).call(d);screen.orientation.lock('portrait').catch(()=>{})}catch(e){}};
function show(id){document.body.classList.toggle('fight',id==='hud');['hud','menu','upg','end','set','edit'].forEach(i=>$(i).classList.toggle('hide',i!==id));$('ctl').classList.toggle('hide',!(id==='hud'||id==='edit'))}
F.menu=()=>{run=false;show('menu');$('nm').value=S.name;$('prof').textContent=`Lv ${lv()} · XP ${S.xp} · 🪙 ${S.coins}`};
F.online=()=>F.toast('Online mode Phase 3 me — realtime server chahiye');
F.upg=()=>{show('upg');const n={str:'💪 Strength',spd:'💨 Speed',def:'🛡 Defence'};
 $('ul').innerHTML=Object.keys(n).map(k=>{const c=50*(S.up[k]+1);return `<div class="row" style="margin:6px"><span style="width:140px">${n[k]} Lv${S.up[k]}</span><button style="min-width:110px;padding:8px" onclick="FURY.buy('${k}')">🪙 ${c}</button></div>`}).join('')+`<div>🪙 ${S.coins}</div>`};
F.buy=k=>{const c=50*(S.up[k]+1);if(S.up[k]>=10)return F.toast('Max level');if(S.coins<c)return F.toast('Coins kam hain');S.coins-=c;S.up[k]++;F.persist();F.upg()};

function lay(){for(const k in DEF){const e=$('b_'+k),c=ST.lay[k],z=(k==='joy'?140:72)*c.s;Object.assign(e.style,{left:c.x*100+'%',top:c.y*100+'%',width:z+'px',height:z+'px',opacity:ST.op});e.classList.toggle('sel',editing&&k===sel)}}
function mark(){lay();$('esz').value=ST.lay[sel].s;$('esel').textContent=sel}
F.gfx=()=>{R.setPixelRatio({low:1,med:1.5,high:Math.min(devicePixelRatio,2)}[ST.gfx]||1.5);R.setSize(innerWidth,innerHeight,false)};
const opt=(k,v)=>v.map(([x,l])=>`<button class="o${ST[k]==x?' on':''}" onclick="FURY.cs('${k}','${x}')">${l}</button>`).join('');
F.cs=(k,v)=>{ST[k]=k==='gfx'?v:+v;F.persist();if(k==='gfx')F.gfx();F.settings()};
F.cv=(k,v)=>{ST[k]=+v;F.persist()};
F.settings=()=>{show('set');$('sl').innerHTML=`<div class="sr">Graphics <span>${opt('gfx',[['low','Low'],['med','Med'],['high','High']])}</span></div><div class="sr">FPS <span>${opt('fps',[[30,'30'],[60,'60']])}</span></div><div class="sr">Camera shake <span>${opt('shake',[[0,'Off'],[1,'On']])}</span></div><div class="sr">Vibration <span>${opt('vib',[[0,'Off'],[1,'On']])}</span></div><div class="sr">Move sensitivity <input type="range" min=".5" max="2" step=".1" value="${ST.sens}" oninput="FURY.cv('sens',this.value)"></div><div class="row"><button onclick="FURY.edit()">🎮 Edit Controls</button></div><button onclick="FURY.reset()">↺ Reset Controls</button>`};
F.edit=()=>{editing=true;sel='punch';show('edit');$('eop').value=ST.op;mark()};
F.done=()=>{editing=false;F.persist();lay();F.settings()};
F.reset=()=>{for(const k in DEF)ST.lay[k]=Object.assign({},DEF[k]);ST.op=.6;F.persist();if(editing){$('eop').value=ST.op;mark()}else lay();F.toast('Controls reset')};
F.sz=v=>{ST.lay[sel].s=+v;lay()};F.op=v=>{ST.op=+v;lay()};
function mk(col,hair){const g=new THREE.Group();g.rotation.order='YXZ';
 const add=(geo,c,x,y,z,p)=>{const m=new THREE.Mesh(geo,new THREE.MeshToonMaterial({color:c}));m.position.set(x,y,z);
  const o=new THREE.Mesh(geo,new THREE.MeshBasicMaterial({color:0,side:THREE.BackSide}));o.scale.setScalar(1.1);m.add(o);(p||g).add(m);return m};
 const pv=(x,y)=>{const p=new THREE.Group();p.position.set(x,y,0);g.add(p);return p};
 const body=add(new THREE.BoxGeometry(.7,.9,.4),col,0,1.2,0);
 add(new THREE.SphereGeometry(.3,16,12),0xffd9b8,0,1.95,0);
 add(new THREE.ConeGeometry(.38,.6,6),hair,0,2.3,0);
 const aL=pv(-.5,1.55),aR=pv(.5,1.55),lL=pv(-.2,.75),lR=pv(.2,.75);
 add(new THREE.BoxGeometry(.2,.7,.2),col,0,-.35,0,aL);add(new THREE.BoxGeometry(.2,.7,.2),col,0,-.35,0,aR);
 add(new THREE.BoxGeometry(.25,.75,.25),0x222244,0,-.375,0,lL);add(new THREE.BoxGeometry(.25,.75,.25),0x222244,0,-.375,0,lR);
 sc.add(g);return{g,aL,aR,lL,lR,body,x:0,y:0,vy:0,hp:100,en:0,state:'idle',t:0,max:1,done:true,face:1,mv:0,block:false}}

F.boot=()=>{R=new THREE.WebGLRenderer({canvas:$('c'),antialias:true});F.gfx();
 sc=new THREE.Scene();sc.background=new THREE.Color(0x1b1446);sc.fog=new THREE.Fog(0x1b1446,12,34);
 cam=new THREE.PerspectiveCamera(50,1,.1,100);
 sc.add(new THREE.HemisphereLight(0xbfd4ff,0x442266,1.1));const dl=new THREE.DirectionalLight(0xffffff,.8);dl.position.set(3,8,6);sc.add(dl);
 const fl=new THREE.Mesh(new THREE.CircleGeometry(14,48),new THREE.MeshToonMaterial({color:0x35306b}));fl.rotation.x=-Math.PI/2;sc.add(fl);
 for(let i=-4;i<=4;i++){const p=new THREE.Mesh(new THREE.CylinderGeometry(.5,.5,6+Math.abs(i)%3*2,8),new THREE.MeshToonMaterial({color:0x6a4cff}));p.position.set(i*3.2,3,-9);sc.add(p)}
 P=mk(0x2f8bff,0xffd23f);E=mk(0xff3b5c,0x222222);
 const rs=()=>{R.setSize(innerWidth,innerHeight,false);cam.aspect=innerWidth/innerHeight;cam.updateProjectionMatrix()};addEventListener('resize',rs);rs();
 bind();lay();F.menu();B.emit('boot',F);requestAnimationFrame(loop)};

F.start=()=>{F.fs();S.name=($('nm').value||S.name||'Player').slice(0,12);F.persist();
 const st=(f,x,fc)=>Object.assign(f,{x,y:0,vy:0,hp:100,en:0,state:'idle',t:0,done:true,face:fc,block:false});st(P,-1.6,1);st(E,1.6,-1);
 F.P=P;F.E=E;tl=F.cfg.time;combo=0;run=true;show('hud');$('cb').textContent='';B.emit('start',F)};

function hit(a,d,att){const A=F.cfg.atk[att];let dm=A.dmg*(a===P?1+.1*S.up.str:1)*(d===P?1-.05*S.up.def:1);
 dm=B.pipe('damage',dm,att,a,d);if(d.block&&d.y===0){dm*=.2;d.x+=a.face*.2}else{d.state='hit';d.t=.3;d.x+=a.face*.5;if(a===P){combo++;ct=2;}else combo=0}
 d.hp=Math.max(0,d.hp-dm);a.en=Math.min(100,a.en+4);shake=(att==='special'?.5:.2)*ST.shake;spark(d.x,1.4,att==='special'?0xff4dff:0xffe14d,att==='special'?2:1);B.emit('hit',att,a,d,dm);try{ST.vib&&navigator.vibrate&&navigator.vibrate(a===P?15:35)}catch(e){}}
function spark(x,y,c,s){const m=new THREE.Mesh(new THREE.SphereGeometry(.3,10,8),new THREE.MeshBasicMaterial({color:c,transparent:true}));m.position.set(x,y,.3);sc.add(m);fx.push({m,l:.3,s})}

function step(f,o,i,dt){if(f.state==='ko')return;f.face=o.x>=f.x?1:-1;f.t-=dt;
 const atk=['punch','kick','special'].includes(f.state);
 if(f.t<=0&&(atk||f.state==='hit'))f.state='idle';
 if(atk&&!f.done&&f.max-f.t>=F.cfg.atk[f.state].hit){f.done=true;const A=F.cfg.atk[f.state];if(Math.abs(o.x-f.x)<=A.range&&Math.abs(o.y-f.y)<1.3&&o.state!=='ko')hit(f,o,f.state)}
 if(f.state==='idle'||f.state==='block'){f.block=!!i.block&&f.y===0;f.state=f.block?'block':'idle';
  if(!f.block){const sp=F.cfg.speed*(f===P?1+.08*S.up.spd:1);f.x+=i.x*sp*dt;f.mv=Math.abs(i.x);
   if(i.jump&&f.y===0)f.vy=F.cfg.jump;
   for(const a of ['special','kick','punch']){const A=F.cfg.atk[a];if(i[a]&&f.en>=A.cost){f.en-=A.cost;f.state=a;f.t=f.max=A.dur;f.done=false;break}}}}
 if(f.y>0||f.vy>0){f.vy+=F.cfg.gravity*dt;f.y+=f.vy*dt;if(f.y<=0){f.y=0;f.vy=0}}
 f.x=clamp(f.x,-F.cfg.arena,F.cfg.arena);f.en=Math.min(100,f.en+6*dt)}
function ai(f,o,dt){const i={x:0,jump:0,punch:0,kick:0,block:0,special:0},d=o.x-f.x,ad=Math.abs(d),L=F.cfg.aiLevel;f.ai=(f.ai||0)-dt;f.bk=(f.bk||0)-dt;
 if(ad>1.5)i.x=Math.sign(d);else if(ad<.9)i.x=-Math.sign(d)*.5;
 if(f.ai<=0&&ad<2.2){f.ai=(1.2-L)*.8+Math.random()*.4;const r=Math.random();
  if(['punch','kick','special'].includes(o.state)&&r<L)f.bk=.5;else if(r<.4)i.punch=1;else if(r<.7)i.kick=1;else if(f.en>=50&&r<.85)i.special=1;else if(r<.92)i.jump=1}
 if(f.bk>0){i.block=1;i.x=0}return B.pipe('aiInput',i,f,o)}

function tick(dt){tl-=dt;step(P,E,inp,dt);inp.jump=inp.punch=inp.kick=inp.special=0;step(E,P,ai(E,P,dt),dt);
 const d=E.x-P.x;if(Math.abs(d)<.8){const s=Math.sign(d)||1,p=(.8-Math.abs(d))/2;P.x-=s*p;E.x+=s*p}
 if(ct>0&&(ct-=dt)<=0)combo=0;$('cb').textContent=combo>1?combo+' HIT COMBO!':'';
 $('h1').style.width=P.hp+'%';$('h2').style.width=E.hp+'%';$('e1').style.width=P.en+'%';$('e2').style.width=E.en+'%';$('tm').textContent=Math.max(0,Math.ceil(tl));
 B.emit('update',dt,F);if(P.hp<=0||E.hp<=0||tl<=0)end()}
function end(){run=false;const win=P.hp>E.hp;(win?E:P).state='ko';
 let r=B.pipe('reward',{coins:win?60:20,xp:win?40:15,win});S.coins+=r.coins;S.xp+=r.xp;F.persist();
 $('et').textContent=win?'🏆 YOU WIN':'💀 YOU LOSE';$('er').textContent=`+${r.coins} 🪙  +${r.xp} XP`;setTimeout(()=>show('end'),1200);B.emit('end',win)}

function anim(f,t){const g=f.g;g.position.set(f.x,f.y,0);g.rotation.set(0,f.face>0?Math.PI/2:-Math.PI/2,0);
 f.aL.rotation.set(0,0,.2);f.aR.rotation.set(0,0,-.2);f.lL.rotation.set(Math.sin(t*12)*.6*f.mv,0,0);f.lR.rotation.set(-Math.sin(t*12)*.6*f.mv,0,0);f.mv=0;
 const p=1-f.t/f.max,s=Math.sin(Math.min(1,Math.max(0,p))*Math.PI);
 if(f.state==='punch')f.aR.rotation.set(-Math.PI/2*s,0,0);
 else if(f.state==='kick')f.lR.rotation.set(-1.5*s,0,0);
 else if(f.state==='special'){f.aL.rotation.set(-Math.PI/2*s,0,0);f.aR.rotation.set(-Math.PI/2*s,0,0)}
 else if(f.state==='block'){f.aL.rotation.set(-1.3,0,0);f.aR.rotation.set(-1.3,0,0)}
 else if(f.state==='hit')g.rotation.x=-.3;
 else if(f.state==='ko'){g.rotation.x=-1.5;g.position.y=.3}
 else g.position.y+=Math.sin(t*4)*.03;
 if(f.y>0){f.lL.rotation.x=-.6;f.lR.rotation.x=.4}}
let last=0;function loop(ts){requestAnimationFrame(loop);if(ts-lr<1000/ST.fps-3)return;lr=ts;const dt=Math.min((ts-last)/1000||0,.05);last=ts;if(run)tick(dt);
 anim(P,ts/1000);anim(E,ts/1000);
 fx=fx.filter(e=>{e.l-=dt;e.m.scale.setScalar(1+(.3-e.l)*e.s*8);e.m.material.opacity=Math.max(0,e.l/.3);if(e.l<=0){sc.remove(e.m);return false}return true});
 const mx=(P.x+E.x)/2,d=Math.abs(P.x-E.x);shake*=.88;
 const hw=Math.max(3.4,d/2+1.6),z=Math.max(8,hw/(Math.tan(25*Math.PI/180)*cam.aspect));cam.position.set(mx+(Math.random()-.5)*shake,4+(Math.random()-.5)*shake,z);cam.lookAt(mx,1.3-z*.13,0);R.render(sc,cam)}

function bind(){addEventListener('contextmenu',e=>e.preventDefault());document.addEventListener('touchmove',e=>{if(e.target.type!=='range')e.preventDefault()},{passive:false});const kx=()=>inp.x=(K.d||K.arrowright?1:0)-(K.a||K.arrowleft?1:0);
 const map={j:'punch',k:'kick',u:'special',w:'jump',' ':'jump'};
 addEventListener('keydown',e=>{const k=e.key.toLowerCase();K[k]=1;kx();if(map[k])inp[map[k]]=1;if(k==='l')inp.block=1});
 addEventListener('keyup',e=>{const k=e.key.toLowerCase();K[k]=0;kx();if(k==='l')inp.block=0});
 document.querySelectorAll('.cb').forEach(b=>{const k=b.dataset.k;
 const jm=e=>{const r=b.getBoundingClientRect(),dx=clamp((e.clientX-r.left-r.width/2)/(r.width/2),-1,1);$('knob').style.transform=`translate(${dx*r.width*.3}px,0)`;inp.x=Math.abs(dx)<.15?0:clamp(dx*ST.sens,-1,1)};
 b.addEventListener('pointerdown',e=>{e.preventDefault();try{b.setPointerCapture(e.pointerId)}catch(x){}
  if(editing){sel=k;drag=1;mark();return}
  if(k==='joy'){ja=1;jm(e)}else inp[k]=1});
 b.addEventListener('pointermove',e=>{if(editing){if(drag&&sel===k){const c=ST.lay[k];c.x=clamp(e.clientX/innerWidth,.05,.95);c.y=clamp(e.clientY/innerHeight,.05,.95);lay()}}else if(k==='joy'&&ja)jm(e)});
 ['pointerup','pointercancel'].forEach(ev=>b.addEventListener(ev,()=>{drag=0;ja=0;if(editing)return;if(k==='joy'){inp.x=0;$('knob').style.transform=''}else if(k==='block')inp.block=0}))})}
})();
