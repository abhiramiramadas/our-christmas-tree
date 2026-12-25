import { initFeatures, applySyncExtras, openOrnamentNote } from "./features.js";
{
const $=i=>document.getElementById(i);
const calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
let seed=11; const R=()=>(seed=(seed*16807)%2147483647)/2147483647, rr=(a,b)=>a+(b-a)*R();
const store={get(k){try{return localStorage.getItem(k)}catch{return null}},set(k,v){try{localStorage.setItem(k,v)}catch{}}};
const uid=()=>Array.from(crypto.getRandomValues(new Uint8Array(10)),b=>(b%36).toString(36)).join('');

const DEERPIC=`<g fill="#a5642f"><path d="M22 60q-8-4-6-14 6 2 10 8z"/><rect x="28" y="70" width="9" height="34" rx="4" class="l1"/><rect x="68" y="70" width="9" height="34" rx="4" class="l2"/><rect x="38" y="70" width="9" height="34" rx="4" fill="#8a4f22"/><rect x="59" y="70" width="9" height="34" rx="4" fill="#8a4f22"/><rect x="20" y="46" width="62" height="34" rx="17"/><path d="M66 58L84 24l16 8-14 36z"/><ellipse cx="98" cy="28" rx="17" ry="11"/></g><path d="M86 22l-12-8 8-2z" fill="#8a4f22"/><path d="M90 20C86 10 80 6 74 2M84 9l-1-8M94 19c2-9 7-13 13-17M99 9l-2-8" stroke="#6b432b" stroke-width="3.500" fill="none" stroke-linecap="round"/><circle cx="113" cy="28" r="5.500" fill="#e2202d"/><circle cx="98" cy="24" r="2.300" fill="#1d2723"/><path d="M73 50l18 9-3 9-19-9z" fill="#c4202c"/><circle cx="86" cy="68" r="4" fill="#eeb034"/>`;
/* night scene: moon, stars, a village and firs */
{
 const fir=(x,b,h)=>{const w=h*.24;let d=`M${x} ${b-h}`;for(let i=1;i<5;i++)d+=`L${x+w*i/4} ${b-h+h*i*.23}L${x+w*i/8} ${b-h+h*i*.23-h*.02}`;d+=`L${x} ${b}`;for(let i=4;i;i--)d+=`L${x-w*i/8} ${b-h+h*i*.23-h*.02}L${x-w*i/4} ${b-h+h*i*.23}`;return d+'Z'};
 const house=(x,y,s,c,go,name)=>{const flip=0;const win=(a,b)=>`<rect x="${a}" y="${b}" width="17" height="21" rx="2" fill="#ffd27a"/><path d="M${a+8.5} ${b}v21M${a} ${b+10}h17" stroke="#8a4a1c" stroke-width="2"/>`;return`<g ${go?`class="house" data-go="${go}" role="button" tabindex="0" aria-label="Visit the ${name.toLowerCase()}"`:""} transform="translate(${x} ${y}) scale(${s})"><ellipse cx="50" cy="104" rx="105" ry="30" fill="url(#warm)"/><rect x="74" y="-34" width="16" height="42" fill="#5a2a20"/><path d="M71-38h22v7H71z" fill="#e8f1ec"/><path d="M8 32h92v72H8z" fill="${c}"/><path d="M78 32h22v72H78z" fill="#04201a" opacity=".25"/><path d="M54-26L112 38q3 8-7 8H3q-10 0-7-8z" fill="#3a2119"/><path d="M54-32L114 32q5 9-4 9-9 1-13-5-7 9-16 2-8 9-17 0-9 8-17 0-8 8-16-1-9 8-17 0-6 5-13 3-8-2-3-9z" fill="#eef5f1"/>${win(20,54)}${win(74,54)}<path d="M45 104V70q0-10 10-10t10 10v34z" fill="#7a1c22"/><circle cx="55" cy="74" r="6" fill="none" stroke="#2f8a62" stroke-width="4"/>${go?`<g><rect x="-12" y="2" width="134" height="34" rx="5" fill="#7a4a2b" stroke="#4c2b17" stroke-width="2"/><text x="55" y="26" text-anchor="middle" font-family="Rosarivo,Georgia,serif" font-size="21" fill="#ffe3a6">${name}</text></g>`:""}</g>`};
 const photobooth=(x,y,s)=>{let bulbs='',fold='';for(let i=0;i<11;i++){const q=i/10,X=-6+q*124,Y=-22-Math.sin(q*Math.PI)*19;bulbs+=`<circle cx="${X}" cy="${Y}" r="7" fill="#ffd27a" opacity=".25"/><circle cx="${X}" cy="${Y}" r="3.300" fill="${i%2?'#ffd27a':'#fff6dc'}"/>`}
  for(let i=0;i<4;i++)fold+=`<path d="M${13+i*6} 22h6q1 30-${2+i*2} 44 ${1+i} 16 ${3+i} 32h-6q-1-16-${2+i}-32 ${2+i}-20-1-44z" fill="${i%2?'#fff1f0':'#f49aa6'}"/>`;
  return`<g class="house" data-go="booth" role="button" tabindex="0" aria-label="Visit the photo booth" transform="translate(${x} ${y}) scale(${s})"><ellipse cx="56" cy="104" rx="105" ry="30" fill="url(#warm)"/><rect x="0" y="-8" width="112" height="112" rx="9" fill="#d5404c"/><path d="M103-8q9 0 9 9v94q0 9-9 9h-6V-8z" fill="#a92734"/><rect x="0" y="88" width="112" height="16" rx="5" fill="#8f1c26"/>
  <path d="M10 100V34q0-20 29-20t29 20v66z" fill="#fff1d6"/><path d="M14 100V36q0-17 25-17t25 17v64z" fill="#6b2b2f"/><path d="M14 100V36q0-17 25-17t25 17v64z" fill="#ffc46a" opacity=".62"/><circle cx="50" cy="40" r="5" fill="#fffbe8"/><rect x="36" y="76" width="24" height="6" rx="3" fill="#8f1c26"/><path d="M46 82h4v18h-4z" fill="#5e1018"/>${fold}<path d="M13 64q12 6 21-3l1 5q-10 9-22 4z" fill="#eeb034"/>
  <g transform="rotate(4 87 56)"><rect x="76" y="20" width="23" height="64" rx="2" fill="#fffaf0"/>${[0,1,2].map(i=>`<rect x="79" y="${23+i*20}" width="17" height="17" rx="1.500" fill="${['#9fd4e8','#ffd27a','#a8dcb8'][i]}"/><circle cx="87.500" cy="${33+i*20}" r="5" fill="#f3c5a4"/><path d="M82 ${31+i*20}q5.500-10 11 0z" fill="#c4202c"/><path d="M85 ${35+i*20}q2.500 2.500 5 0" stroke="#8f3a3a" stroke-width="1" fill="none"/>`).join('')}</g>
  <path d="M-12-6Q-14-24 0-28 56-54 112-28q14 4 12 22l-6 6H-6z" fill="#8f1c26"/><path d="M-12-6Q-14-24 0-28 56-54 112-28q14 4 12 22l-6 6H-6z" fill="none" stroke="#ffe3a6" stroke-width="2"/>${bulbs}<text x="56" y="-9" text-anchor="middle" font-family="Rosarivo,Georgia,serif" font-size="21" fill="#ffe3a6">Photo booth</text><path d="M-4-29Q54-60 116-29q3 5-5 4-9-5-17-3-8-7-20-4-9-5-19-1-11-5-19 1-10-3-17 3-10-1-17 5-9 1-6-4z" fill="#fff"/></g>`};
 let s='<defs><radialGradient id="warm"><stop stop-color="#ffc46a" stop-opacity=".5"/><stop offset="1" stop-color="#ffc46a" stop-opacity="0"/></radialGradient><radialGradient id="moon"><stop offset=".3" stop-color="#fff3d2" stop-opacity=".45"/><stop offset="1" stop-color="#fff3d2" stop-opacity="0"/></radialGradient></defs>';
 for(let i=0;i<120;i++)s+=`<circle cx="${rr(0,1600)|0}" cy="${rr(0,520)|0}" r="${rr(.6,2).toFixed(1)}" fill="#fff6dc" opacity="${rr(.25,.9).toFixed(2)}"/>`;
 s+='<circle cx="490" cy="190" r="170" fill="url(#moon)"/><circle cx="490" cy="190" r="50" fill="#fdf0cd"/><circle cx="474" cy="176" r="10" fill="#eddcae"/><circle cx="506" cy="204" r="14" fill="#eddcae"/><circle cx="500" cy="166" r="6" fill="#eddcae"/>';
 const ridge=[['#25614f',760,30,120,240],['#1a5143',800,24,170,300]].map(([col,b,n,lo,hi])=>{let d='';for(let i=0;i<n;i++)d+=fir((i+R())*1600/n,b+40,rr(lo,hi));return`<path d="${d}M0 ${b}H1600V1000H0Z" fill="${col}"/>`});
 s+=ridge[0]+ridge[1]+'<ellipse cx="800" cy="640" rx="620" ry="330" fill="url(#warm)" opacity=".6"/>';
 s+='<path d="M0 745Q300 660 640 720T1200 700T1600 730V900H0z" fill="#b9d3cb"/>'+(()=>{const vis=innerWidth/Math.max(innerWidth/1600,Math.max(innerHeight,700)/900);if(vis<1250){const k=Math.min(.95,vis/620);return house(800-vis/2+16*k,560,k,'#a9743c','bakery','Bakery')+photobooth(800+vis/2-130*k,560,k)}return house(432,596,1,'#a9743c','bakery','Bakery')+house(1008,606,.85,'#2f6b73','post','Post office')+photobooth(1131,580,1.15)})()+`<g class="house" data-go="run" role="button" tabindex="0" aria-label="Play Reindeer Run" transform="translate(1330 634) scale(.7)"><rect width="120" height="108" fill="#fff0"/>${DEERPIC}</g>`;
 let d='';for(const x of(innerWidth<941?[]:[20,95,170,575,950,1440,1530,1600]))d+=fir(x,770,rr(170,270));s+=`<path d="${d}" fill="#123e33"/>`;
 $('scene').innerHTML=`<svg viewBox="0 0 1600 900" preserveAspectRatio="xMidYMax slice">${s}</svg>`;
 // fir garland with coloured bulbs, hung along the top
 let g='',B='';const P=t=>{const y=8+4*46*t*(1-t);return[t*260,y]};
 for(let i=0;i<230;i++){const[x,y]=P(R()),a=rr(0,6.283),l=rr(8,17);g+=`<path d="M${x.toFixed(1)} ${y.toFixed(1)}l${(Math.cos(a)*l).toFixed(1)} ${(Math.sin(a)*l).toFixed(1)}" stroke="hsl(${rr(148,162)|0} 45% ${rr(14,30)|0}%)"/>`}
 ['#ff6a5e','#ffc85e','#6fd598','#64c3f4','#ffc85e','#ff6a5e'].forEach((c,i)=>{const[x,y]=P((i+.5)/6);B+=`<circle cx="${x}" cy="${y+13}" r="17" fill="${c}" opacity=".22"/><rect x="${x-3}" y="${y+2}" width="6" height="6" fill="#d9b25f"/><ellipse cx="${x}" cy="${y+14}" rx="5.500" ry="8" fill="${c}"/><ellipse cx="${x-1.5}" cy="${y+11}" rx="1.500" ry="3" fill="#fff" opacity=".8"/>`});
 const bg=(w,h,x)=>`url("data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}">${x}</svg>`)}")`;
 $('garland').style.backgroundImage=bg(260,96,`<g stroke-width="2.600" stroke-linecap="round">${g}</g>${B}`);
 // knitted border
 const rows=['1000000100000001','0100001010000010','1010010101000101','0101101000101010','0011110001111100','0101101000101010','1010010101000101','0100001010000010','1000000100000001'];let k='';rows.forEach((r,y)=>[...r].forEach((b,x)=>{if(b==='1')k+=`<path d="M${x*7} ${y*7+7}l3.500 3.500 3.500-3.500v5l-3.500 3.500-3.500-3.500z"/>`}));
 for(let x=0;x<16;x+=2)k+=`<path d="M${x*7} 0l3.500 3.500 3.500-3.500v5l-3.500 3.500-3.500-3.500zM${x*7} 74l3.500 3.500 3.500-3.500v5l-3.500 3.500-3.500-3.500z"/>`;
 $('knit').style.backgroundImage=bg(112,84,`<g fill="#f6ead0">${k}</g>`);
}
/* snowfall */
{
 const cv=$('snow'),c=cv.getContext('2d');let W,H,f=[];
 const fit=()=>{const d=Math.min(2,devicePixelRatio||1);W=innerWidth;H=innerHeight;cv.width=W*d;cv.height=H*d;c.setTransform(d,0,0,d,0,0);f=Array.from({length:Math.min(130,W/9|0)},()=>({x:Math.random()*W,y:Math.random()*H,r:.8+Math.random()*2.4,p:Math.random()*7,vx:0,vy:0}));if(calm)draw(0)};
 const draw=t=>{c.clearRect(0,0,W,H);c.fillStyle='#fff';for(const s of f){c.globalAlpha=.3+s.r*.17;c.beginPath();c.arc(s.x+Math.sin(t/1600+s.p)*14,s.y,s.r,0,7);c.fill()}};
 let last=0;const go=t=>{const dt=Math.min(50,t-last)/16;last=t;for(const s of f){const ax=s.x-mx,ay=s.y-my,q=Math.hypot(ax,ay);if(q<120){const w=(1-q/120)*.5*dt;s.vx+=mvx*w*.12+ax/(q+1)*w*.25;s.vy+=mvy*w*.1}s.vx*=.95;s.vy*=.95;s.x+=s.vx*dt;s.y+=s.vy*dt;s.y+=s.r*.42*dt;if(s.x<-9)s.x=W;if(s.x>W+9)s.x=0;if(s.y>H+5){s.y=-5;s.x=Math.random()*W}}mvx*=.8;mvy*=.8;draw(t);requestAnimationFrame(go)};let mx=-999,my=-999,mvx=0,mvy=0;addEventListener('pointermove',v=>{mvx=Math.max(-30,Math.min(30,v.clientX-mx));mvy=Math.max(-30,Math.min(30,v.clientY-my));mx=v.clientX;my=v.clientY},{passive:true});
 addEventListener('resize',fit);fit();if(!calm)requestAnimationFrame(go);
}

/* ---------- talking to the server (or a stand-in when previewing) ---------- */
const DEMO=!/^https?:$/.test(location.protocol)||location.origin==='null'||/claude/i.test(location.hostname)||/[?&]demo\b/.test(location.search),SANDBOX=location.origin==='null'||/claude/i.test(location.hostname);
let hostKey=store.get('tree-host')||'';
{const m=/^#host=(.+)$/.exec(location.hash);if(m){hostKey=decodeURIComponent(m[1]);store.set('tree-host',hostKey);history.replaceState(null,'',location.pathname)}}
let me=store.get('tree-name')||'',cid=uid();
const demo={o:[['star',.5,.27,'Meera'],['santa',.4,.42,'Sam'],['bauble',.6,.46,'Meera'],['horse',.3,.62,'Dev'],['cane',.52,.6,'Sam'],['bell',.7,.67,'Dev'],['stocking',.42,.76,'Meera'],['mitten',.62,.79,'Sam']].map((a,i)=>({id:'sample'+i,type:a[0],x:(a[1]*1.6+i*.31+.05)%1,y:a[2],by:a[3],ver:1})).concat([['man36',.8,.62],['ball40',.17,.7],['ball27',.29,.86]].map((a,i)=>({id:'snow'+(10+i),type:a[0],x:a[1],y:a[2],by:'Sam',ver:1}))),g:[['Meera',0,'letter'],['Sam',1,'box'],['Dev',0,'candy'],['Abhi',0,'box']].map((a,i)=>({kind:a[2],paper:[0,1,2,4][i],game:i===3,id:'sample'+i,name:a[0],word:a[1]?'cocoa':'',note:`Dear ${a[0]},\n\nThis is a sample note. Yours goes here, in this handwriting, with a photo above it.\n\nMerry Christmas!`,from:'your friend',photo:''}))};
async function api(path,body){
 if(DEMO){
  if(path==='sync')return{ornaments:demo.o,friends:[{id:cid,name:me},{id:'a',name:'Meera'},{id:'b',name:'Sam'}].filter(f=>f.name),gifts:demo.g.map(g=>({id:g.id,name:g.name,locked:!!g.word,kind:g.kind,paper:g.paper,openAt:g.openAt||0,by:g.from})),host:false};
  if(path==='ornament'){const ver=Date.now(),w=demo.o.find(e=>e.id===body.id);w?Object.assign(w,body,{by:w.by,ver}):demo.o.push({...body,ver});return{ver}}
  if(path==='tree')return{ver:Date.now()};if(path==='pic')return{ok:true};
  const g=demo.g.find(g=>g.id===body.id);
  if(path==='gift/open'){if(body.owner&&body.owner===g.owner)return g;if(g.name.toLowerCase()!==body.name.toLowerCase())return{error:`This one is for ${g.name}. No peeking!`};if(g.openAt>Date.now())return{wait:g.openAt};if(g.word&&g.word.toLowerCase()!==(body.word||'').toLowerCase())return{needWord:true,error:body.word?"That's not the secret word. The sample word is cocoa.":''};return g}
  if(body.remove)demo.g=demo.g.filter(e=>e!==g);else g?Object.assign(g,body):demo.g.push(body);return{ok:true};
 }
 const r=await fetch('/api/'+path,{method:'POST',headers:{'content-type':'application/json'},body:JSON.stringify(body)});
 const d=await r.json();d.status=r.status;return d;
}

/* ---------- the 3D scene ---------- */
const ART={star:'Star',stocking:'Stocking',bell:'Bell',santa:'Santa',cane:'Candy cane',bauble:'Red bauble',gold:'Blue bauble',horse:'Rocking horse',ginger:'Gingerbread friend',mitten:'Mitten'};
const T=window.THREE,TAU=Math.PI*2,stage=$('stage'),cv=$('tree');
let gl;try{gl=new T.WebGLRenderer({canvas:cv,alpha:true,antialias:true,preserveDrawingBuffer:true})}catch{}
if(!gl){const p=document.createElement('p');p.id='no3d';p.textContent="This browser can't draw the 3D tree. Try the latest Chrome, Safari or Edge.";stage.append(p);throw new Error('WebGL unavailable')}
gl.outputEncoding=T.sRGBEncoding;gl.toneMapping=T.ACESFilmicToneMapping;gl.toneMappingExposure=1.15;
const col=h=>new T.Color(h).convertSRGBToLinear();
const scene=new T.Scene(),cam=new T.PerspectiveCamera(28,.8,1,60),tree=new T.Group();scene.add(tree);
const H=7,rad=y=>.22+y*2.55,hy=y=>H*(1-y); // y: 0 at the tip, 1 at the lowest branches
cam.position.set(0,5.6,19.4);cam.lookAt(0,3.7,0);
{ // reflections for the shiny things
 const s=new T.Scene();s.add(new T.Mesh(new T.SphereGeometry(20,16,12),new T.MeshBasicMaterial({color:col('#1f5a49'),side:T.BackSide})));
 for(const[x,y,z,w,c]of[[-7,8,9,5,'#fff0cf'],[9,4,6,3,'#ffcf85'],[0,-9,4,9,'#cfe6df'],[4,9,-6,5,'#9fd4e8']]){const m=new T.Mesh(new T.BoxGeometry(w,w,.3),new T.MeshBasicMaterial({color:col(c).multiplyScalar(4)}));m.position.set(x,y,z);m.lookAt(0,0,0);s.add(m)}
 const g=new T.PMREMGenerator(gl);scene.environment=g.fromScene(s,.03).texture;
}
const key=new T.DirectionalLight(col('#fff0d6'),1.7);key.position.set(-5,9,12);scene.add(key);

/* models: simple solids merged into one coloured mesh per ornament */
const S=(r,a=20,b=14)=>new T.SphereGeometry(r,a,b),C=(a,b,h,n=18)=>new T.CylinderGeometry(a,b,h,n);
const merge=parts=>{const P=[],N=[],K=[],q=new T.Matrix4(),v=new T.Vector3();
 for(const[g0,c,p=[0,0,0],r=[0,0,0],s=[1,1,1]]of parts){const g=g0.index?g0.toNonIndexed():g0.clone();q.compose(new T.Vector3(...p),new T.Quaternion().setFromEuler(new T.Euler(...r)),new T.Vector3(...s));g.applyMatrix4(q);const a=g.attributes;
  for(let i=0;i<a.position.count;i+=3){const k=col(typeof c==='function'?c((a.uv.getX(i)+a.uv.getX(i+1)+a.uv.getX(i+2))/3,(a.uv.getY(i)+a.uv.getY(i+1)+a.uv.getY(i+2))/3):c);for(let j=i;j<i+3;j++){v.fromBufferAttribute(a.position,j);P.push(v.x,v.y,v.z);v.fromBufferAttribute(a.normal,j);N.push(v.x,v.y,v.z);K.push(k.r,k.g,k.b)}}}
 const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(P,3));g.setAttribute('normal',new T.Float32BufferAttribute(N,3));g.setAttribute('color',new T.Float32BufferAttribute(K,3));return g};
const starGeo=(R0,d)=>{const p=[];for(let i=0;i<10;i++){const at=k=>{const a=Math.PI/2+k*Math.PI/5,r=k%2?R0*.47:R0;return[Math.cos(a)*r,Math.sin(a)*r,0]};p.push(0,0,d,...at(i),...at(i+1),0,0,-d,...at(i+1),...at(i))}const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(p,3));g.computeVertexNormals();return g};
const RED='#c4202c',GRN='#1f7a58',WHT='#fbf6e8',GLD='#eeb034',BRN='#b8642a',INK='#1d2723';
const top=[[C(.075,.085,.1),GLD,[0,-.11,0]],[new T.TorusGeometry(.05,.013,6,14),GLD,[0,-.03,0]]];
const hook=new T.CatmullRomCurve3([[-.13,-1.02],[-.13,-.75],[-.13,-.42],[-.1,-.2],[.04,-.1],[.18,-.17],[.23,-.34]].map(p=>new T.Vector3(p[0],p[1],0)));
const MODELS={
 star:[...top,[starGeo(.5,.17),GLD,[0,-.58,0]]],
 bauble:[...top,[S(.42,32,24),RED,[0,-.56,0]],[new T.SphereGeometry(.426,36,6,0,TAU,1.36,.42),WHT,[0,-.56,0]],[new T.SphereGeometry(.431,36,3,0,TAU,1.5,.14),GLD,[0,-.56,0]]],
 gold:[...top,[S(.42,32,24),'#2f86b8',[0,-.56,0]],...[...Array(8)].flatMap((_,i)=>{const a=i/8*TAU;return[[S(.055,8,6),WHT,[Math.cos(a)*.41,-.56,Math.sin(a)*.41]],[S(.032,8,6),WHT,[Math.cos(a+.39)*.37,-.4,Math.sin(a+.39)*.37]],[S(.032,8,6),WHT,[Math.cos(a+.39)*.37,-.72,Math.sin(a+.39)*.37]]]})],
 bell:[...top,[new T.LatheGeometry([[.001,0],[.13,-.02],[.22,-.12],[.27,-.32],[.32,-.52],[.45,-.64],[.45,-.7],[.36,-.7],[.001,-.62]].reverse().map(p=>new T.Vector2(...p)),32),GLD,[0,-.16,0]],[S(.1),'#a35f18',[0,-.9,0]],[S(.13),RED,[-.15,-.17,.1],[0,0,.5],[1.3,.8,.6]],[S(.13),RED,[.15,-.17,.1],[0,0,-.5],[1.3,.8,.6]],[S(.07),'#e2515a',[0,-.18,.16]]],
 stocking:[...top,[C(.18,.19,.5),RED,[-.08,-.42,0]],[S(.2),RED,[-.06,-.68,0]],[S(.18),RED,[.1,-.74,0],[0,0,-.1],[1.5,.95,1]],[S(.17),GRN,[.27,-.76,0]],[S(.16),GRN,[-.13,-.74,0]],[C(.19,.192,.09),WHT,[-.08,-.48,0]],[C(.24,.24,.16),WHT,[-.08,-.21,0]],[new T.TorusGeometry(.2,.06,8,20),WHT,[-.08,-.28,0],[Math.PI/2,0,0]]],
 cane:[[new T.TubeGeometry(hook,64,.085,12),(u,v)=>(Math.floor(u*18+v*2)%2?RED:WHT)],[S(.085),WHT,[-.13,-1.02,0]],[S(.085),RED,[.23,-.34,0]],[S(.12),GRN,[-.26,-.55,.06],[0,0,.4],[1.2,.6,.5]],[S(.12),GRN,[0,-.55,.06],[0,0,-.4],[1.2,.6,.5]],[S(.06),RED,[-.13,-.55,.1]]],
 santa:[...top.map(p=>[p[0],p[1],[.02,p[2][1],0]]),[S(.29),'#f0b48c',[0,-.6,0]],[S(.32),WHT,[0,-.72,.02],[0,0,0],[1,.88,.88]],[new T.ConeGeometry(.31,.46,24),RED,[0,-.31,0]],[new T.TorusGeometry(.27,.075,10,24),WHT,[0,-.5,0],[Math.PI/2,0,0]],[S(.09),WHT,[.24,-.3,.12]],[C(.05,.1,.25,10),RED,[.13,-.2,.06],[0,0,1.1]],[S(.055),'#e0705c',[0,-.62,.3]],[S(.03,8,6),INK,[-.1,-.56,.27]],[S(.03,8,6),INK,[.1,-.56,.27]],[S(.08),'#fff',[-.08,-.69,.27],[0,0,.3],[1.3,.6,.7]],[S(.08),'#fff',[.08,-.69,.27],[0,0,-.3],[1.3,.6,.7]]],
 horse:[...top,[C(.012,.012,.3,6),GLD,[0,-.25,0]],[S(.2),BRN,[0,-.56,0],[0,0,0],[1.45,.9,.75]],[C(.09,.13,.36),BRN,[.26,-.38,0],[0,0,-.5]],[S(.11),BRN,[.4,-.22,0],[0,0,-.5],[1.5,.85,.8]],[S(.04,8,6),BRN,[.31,-.11,.05],[0,0,.2],[.7,1.6,.7]],[S(.04,8,6),BRN,[.31,-.11,-.05],[0,0,.2],[.7,1.6,.7]],...[0,1,2,3].map(i=>[S(.075,10,8),WHT,[.27-i*.05,-.17-i*.1,0]]),...[[-.2,.09],[-.2,-.09],[.2,.09],[.2,-.09]].map(([x,z])=>[C(.045,.04,.34,10),BRN,[x*1.15,-.78,z],[0,0,x*1.2]]),[S(.09),WHT,[-.33,-.58,0],[0,0,-.4],[.6,1.7,.6]],[S(.15),GRN,[-.02,-.46,0],[0,0,0],[1,.7,1.1]],[S(.025,8,6),INK,[.42,-.18,.085]],[S(.025,8,6),INK,[.42,-.18,-.085]],...[.12,-.12].map(z=>[new T.TorusGeometry(.75,.035,8,24,1.25),RED,[0,-.25,z],[0,0,-Math.PI/2-.625]])],
 ginger:[...top,[S(.23),BRN,[0,-.32,0],[0,0,0],[1,1,.42]],[S(.23),BRN,[0,-.65,0],[0,0,0],[.95,1.15,.42]],...[-1,1].flatMap(s=>[[S(.11),BRN,[s*.25,-.56,0],[0,0,s*.35],[1.7,.85,.7]],[S(.12),BRN,[s*.14,-.92,0],[0,0,s*.3],[.85,1.6,.7]],[S(.028,8,6),WHT,[s*.08,-.29,.095]],[C(.13,.13,.025,14),WHT,[s*.37,-.52,0],[0,0,Math.PI/2+s*.35],[.75,1,.62]]]),...[-.06,-.03,0,.03,.06].map(x=>[S(.016,6,5),WHT,[x,-.4+x*x*6,.095]]),[S(.035,8,6),RED,[0,-.6,.1]],[S(.035,8,6),GLD,[0,-.7,.1]],[S(.08),RED,[-.08,-.51,.08],[0,0,.2],[1.1,.7,.5]],[S(.08),RED,[.08,-.51,.08],[0,0,-.2],[1.1,.7,.5]]],
 mitten:[...top,[S(.28),'#f0e6cb',[0,-.68,0],[0,0,0],[1,1.2,.55]],[S(.12),'#f0e6cb',[-.28,-.6,0],[0,0,.6],[.85,1.6,.8]],[C(.24,.23,.18),RED,[0,-.3,0],[0,0,0],[1,1,.7]],[new T.TorusGeometry(.23,.05,8,20),RED,[0,-.38,0],[Math.PI/2,0,0],[1,.7,1]],[S(.075),RED,[-.05,-.64,.13],[0,0,.7],[.9,1.3,.5]],[S(.075),RED,[.05,-.64,.13],[0,0,-.7],[.9,1.3,.5]]]};
const GEO={},shiny=new T.MeshStandardMaterial({vertexColors:true,roughness:.32,metalness:.12,envMapIntensity:.9});
const metal=new T.MeshStandardMaterial({vertexColors:true,roughness:.2,metalness:.55,envMapIntensity:1.3});
for(const t in MODELS)GEO[t]=merge(MODELS[t]);
const mesh=t=>new T.Mesh(GEO[t],/star|bell|bauble|gold/.test(t)?metal:shiny);
const PIC={};
{ // tray pictures come from the same models
 const c=new T.PerspectiveCamera(24,1,.1,20);c.position.set(.9,-.2,3);c.lookAt(0,-.56,0);gl.setPixelRatio(1);gl.setSize(170,170,false);
 for(const t in GEO){const m=mesh(t);scene.add(m);tree.visible=false;gl.render(scene,c);PIC[t]=cv.toDataURL();scene.remove(m)}tree.visible=true;
}
const art=t=>`<img src="${PIC[t]||picUrl(t)}" alt="" draggable="false">`;

/* skin: how far out the branches really reach, by angle and height */
const SA=90,SH=80,skin=new Float32Array(SA*SH),hb=h=>Math.floor((h+.6)*10);
const reach=(a,h,wide,tall,q)=>{const l=[],da=Math.max(1,Math.round(wide/Math.max(.3,rad(1-h/H))/TAU*SA)),i0=Math.round(a/TAU*SA),j0=hb(h),dj=Math.round(tall*10);
 for(let i=-da;i<=da;i++)for(let j=-dj;j<=dj;j++){const v=skin[Math.max(0,Math.min(SH-1,j0+j))*SA+((i0+i)%SA+SA)%SA];if(v)l.push(v)}
 l.sort((x,y)=>x-y);return l.length?l[Math.min(l.length-1,Math.floor(l.length*q))]:rad(1-h/H)*.8};
const TINT={m:{value:0},c:{value:new T.Color(1,1,1)},k:{value:0},r:{value:0}};let core;
/* branches: many small fir sprays, instanced */
{
 const spray=snowy=>{const k=document.createElement('canvas');k.width=128;k.height=256;const c=k.getContext('2d');c.lineCap='round';
  const nd=(x,y,a,l,s)=>{c.strokeStyle=`hsl(${rr(148,164)} ${snowy&&s>.62?14:40}% ${snowy&&s>.62?rr(58,84):rr(9,17)+s*s*24}%)`;c.lineWidth=3;c.beginPath();c.moveTo(x,y);c.lineTo(x+Math.cos(a)*l,y+Math.sin(a)*l);c.stroke()};
  const stem=(x,y,a,L,n)=>{c.strokeStyle='#3d3222';c.lineWidth=4;c.beginPath();c.moveTo(x,y);c.lineTo(x+Math.cos(a)*L,y+Math.sin(a)*L);c.stroke();for(let i=0;i<=n;i++){const s=i/n,px=x+Math.cos(a)*L*s,py=y+Math.sin(a)*L*s;for(const q of[-1,1])nd(px,py,a+q*rr(.4,.8),26*(1-s*.45),1-py/256)}};
  for(const[y,l]of[[200,62],[160,58],[118,48],[80,34]])for(const q of[-1,1])stem(64,y,-Math.PI/2+q*.85,l,9);stem(64,252,-Math.PI/2,226,34);
  const t=new T.CanvasTexture(k);t.encoding=T.sRGBEncoding;t.anisotropy=4;return t};
 const g=new T.PlaneGeometry(1,1,2,5);g.translate(0,.5,0);
 {const p=g.attributes.position;for(let i=0;i<p.count;i++){const y=p.getY(i),x=p.getX(i);p.setZ(i,-.28*y*y-.35*x*x)}} // droop, and cup slightly
 const list=[],rows=30;
 for(let k=0;k<rows;k++){const y=.045+k/(rows-1)*.955,R0=rad(y)*(.84+.27*((k%5)/4)),n=Math.round(9+R0*15);
  for(let i=0;i<n;i++){const a=(i+rr(-.4,.4)+k*.37)/n*TAU,L=.5+R0*.42+rr(-.1,.12);list.push({a,r:Math.max(.02,R0-L*.76),y:hy(y)+rr(-.1,.1)+.12,L,tilt:rr(-.12,.22)-y*.12,roll:rr(-.5,.5),sh:rr(.75,1.15)*(.72+.35*(1-y))})}}
 const o=new T.Object3D(),e=new T.Euler();
 for(const snowy of[false,true]){const l=list.filter((_,i)=>(i%13===0)===snowy),m=new T.InstancedMesh(g,new T.MeshBasicMaterial({map:spray(snowy),alphaTest:.35,side:T.DoubleSide}),l.length);
  l.forEach((b,i)=>{o.position.set(Math.cos(b.a)*b.r,b.y,Math.sin(b.a)*b.r);
   // lay the spray's length along the outward direction, top face up
   const out=new T.Vector3(Math.cos(b.a),b.tilt,Math.sin(b.a)).normalize(),side=new T.Vector3(-Math.sin(b.a),0,Math.cos(b.a)).negate(),up=new T.Vector3().crossVectors(side,out).normalize();
   const M=new T.Matrix4().makeBasis(side,out,up);o.quaternion.setFromRotationMatrix(M);o.rotateY(b.roll);o.rotateX(-.55);o.scale.set(b.L*.62,b.L,b.L);o.updateMatrix();
   for(const x of[-.22,0,.22])for(let k=3;k<=10;k++){const y=k/10,p=new T.Vector3(x*(1.3-y),y*.96,-.28*y*y).applyMatrix4(o.matrix),j=hb(p.y),n=(Math.floor(Math.atan2(p.z,p.x)/TAU*SA)+SA)%SA;if(j>=0&&j<SH)skin[j*SA+n]=Math.max(skin[j*SA+n],Math.hypot(p.x,p.z))}
   m.setMatrixAt(i,o.matrix);m.setColorAt(i,new T.Color(b.sh,b.sh,b.sh*.96))});
  m.material.onBeforeCompile=s=>{s.uniforms.uM=TINT.m;s.uniforms.uC=TINT.c;s.uniforms.uK=TINT.k;s.uniforms.uR=TINT.r;s.vertexShader='varying float vH;varying float vL;\n'+s.vertexShader.replace('#include <project_vertex>','#include <project_vertex>\nvec3 oD=normalize((modelMatrix*instanceMatrix*vec4(0.,1.,0.,0.)).xyz);vH=(modelMatrix*instanceMatrix*vec4(0.,0.,0.,1.)).y/7.;vL=.62+.62*max(0.,dot(oD,normalize(vec3(-.45,.25,.85))));');s.fragmentShader='varying float vH;varying float vL;uniform float uR;uniform float uM;uniform vec3 uC;uniform float uK;\n'+s.fragmentShader.replace('#include <color_fragment>','#include <color_fragment>\nfloat gG=dot(diffuseColor.rgb,vec3(.3,.6,.1));diffuseColor.rgb=mix(diffuseColor.rgb,mix(uC,.62+.38*cos(6.283*(vec3(.02,.36,.68)+vH*.92)),uR)*(.05+min(1.,gG*uK)*.95),uM);diffuseColor.rgb*=vL*1.25;').replace('#include <dithering_fragment>','gl_FragColor.a=1.;')};
  tree.add(m)}
 core=new T.Mesh(new T.ConeGeometry(1.6,H-1.1,28),new T.MeshBasicMaterial({color:col('#06231b')}));core.position.y=(H-1.1)/2+.75;tree.add(core);
 const trunk=new T.Mesh(C(.3,.42,1.5),new T.MeshStandardMaterial({color:col('#6b432b'),roughness:.9}));trunk.position.y=-.45;tree.add(trunk);
}
const ADD={blending:T.CustomBlending,blendSrc:T.SrcAlphaFactor,blendDst:T.OneFactor,blendSrcAlpha:T.ZeroFactor,blendDstAlpha:T.OneFactor}; // light that glows over the page behind too
/* fairy lights, wound round and round */
const dot=(()=>{const k=document.createElement('canvas');k.width=k.height=64;const c=k.getContext('2d'),g=c.createRadialGradient(32,32,0,32,32,32);g.addColorStop(0,'#fff');g.addColorStop(.18,'#ffffffb0');g.addColorStop(.5,'#ffffff26');g.addColorStop(1,'#fff0');c.fillStyle=g;c.fillRect(0,0,64,64);return new T.CanvasTexture(k)})();
const glow=(n,size)=>{const g=new T.BufferGeometry();g.setAttribute('position',new T.BufferAttribute(new Float32Array(n*3),3));g.setAttribute('color',new T.BufferAttribute(new Float32Array(n*3),3));const m=new T.Points(g,new T.PointsMaterial({map:dot,size,vertexColors:true,transparent:true,depthWrite:false,toneMapped:false,...ADD}));m.frustumCulled=false;return m};
const NB=130,bulbs=glow(NB,1.05),cores=glow(NB,.34),phase=[...Array(NB)].map(()=>R()*TAU);
{const at=t=>{const y=.07+t*.83,a=Math.pow(t,.62)*TAU*7.5,r=reach(a,hy(y)-.05,.3,.15,.6)+.05;return new T.Vector3(Math.cos(a)*r,hy(y)-.05,Math.sin(a)*r)};
 for(let i=0;i<NB;i++){const p=at(Math.pow((i+.5)/NB,.66));bulbs.geometry.attributes.position.setXYZ(i,p.x,p.y,p.z);cores.geometry.attributes.position.setXYZ(i,p.x,p.y,p.z)}
 tree.add(bulbs,cores,new T.Line(new T.BufferGeometry().setFromPoints([...Array(700)].map((_,i)=>at(i/699))),new T.LineBasicMaterial({color:col('#0a2a20')})))}
const PARTY=[['#ffc46a'],['#ff5a55','#ffc46a','#5fd08a','#58b8f0','#f08ad0'],['#bfe4ff','#ffffff']].map(p=>p.map(col));let party=0;
const topper=new T.Mesh(starGeo(.62,.2),new T.MeshStandardMaterial({color:col('#ffc94d'),emissive:col('#c97a10'),emissiveIntensity:.55,roughness:.25,metalness:.4}));topper.position.y=H+.5;tree.add(topper);
const halo=new T.Sprite(new T.SpriteMaterial({map:dot,color:col('#ffc56a'),...ADD,depthWrite:false,transparent:true}));halo.scale.setScalar(1.9);halo.position.y=H+.5;tree.add(halo);
/* sparkles */
const NS=160,sparks=glow(NS,.3),sp=[...Array(NS)].map(()=>({l:0,v:new T.Vector3(),c:col('#fff')}));let si=0;scene.add(sparks);
const burst=(p,n=26,cs=PARTY[1])=>{if(calm)return;for(let i=0;i<n;i++){const s=sp[si],k=si;si=(si+1)%NS;s.l=1;s.c=cs[i%cs.length];s.v.set(Math.random()-.5,Math.random()*.9,Math.random()-.5).multiplyScalar(3.4);sparks.geometry.attributes.position.setXYZ(k,p.x,p.y,p.z)}};

/* ---------- moving picture ---------- */
let rot=.4,vel=0,aim=null,spinning=false,lastTouch=-9e9,active=null,dragX=0,seen=true;
const V=new T.Vector3(),ray=new T.Raycaster(),cone=new T.Mesh(new T.ConeGeometry(rad(1.04),H*1.04+.55,48),new T.MeshBasicMaterial());cone.position.y=(H*1.04+.55)/2-.28;
const fit=()=>{const w=stage.clientWidth,h=stage.clientHeight;gl.setPixelRatio(Math.min(2,devicePixelRatio||1));gl.setSize(w,h,false);cam.aspect=w/h;cam.updateProjectionMatrix()};
const watch=new ResizeObserver(fit);watch.observe(stage);
const eye=new IntersectionObserver(l=>seen=l[0].isIntersecting);eye.observe(stage);
// the hook goes into the branches, and the ornament leans so its back rests on them
const place=(m,x,y)=>{const a=x*TAU,h=hy(y),r=reach(a,h,.12,.1,.6)+.02,b=reach(a,h-.5,.26,.15,.7)+.14,lean=Math.max(0,Math.min(.5,Math.atan2(b-r,.5)));m.position.set(Math.cos(a)*r,h+.05,Math.sin(a)*r);m.rotation.set(-lean,Math.PI/2-a,0,'YXZ')};
const spot=e=>e.m.children[0].localToWorld(V.set(0,-.55,0)).clone();
const screen=p=>{const q=p.clone().project(cam),r=stage.getBoundingClientRect();return{x:(q.x+1)/2*r.width,y:(1-q.y)/2*r.height}};
let last=0;
const frame=t=>{requestAnimationFrame(frame);if(!seen||document.hidden)return;const dt=Math.min(.05,(t-last)/1000);last=t;const was=vel;
 if(aim!=null){let d=((aim-rot)%TAU+TAU*1.5)%TAU-Math.PI;vel=d*6;if(Math.abs(d)<.01){aim=null;vel=0}}
 else if(!spinning){const idle=!calm&&!drag&&!active&&t-lastTouch>2500?.16:0;vel+=(idle-vel)*Math.min(1,dt*1.8)}
 if(drag&&Math.abs(dragX)>.72)vel=-Math.sign(dragX)*1.1;
 rot+=spinning?0:vel*dt;tree.rotation.y=rot;
 const push=calm?0:(vel-was)*.9;
 for(const e of orn.values())if(e.m){const s=e.m.children[0];e.sv=(e.sv||0)+(-s.rotation.z*46-(e.sv||0)*2.6)*dt-push*.5;s.rotation.z=Math.max(-.9,Math.min(.9,s.rotation.z+e.sv*dt));const k=e.m.scale.x+((active===e?1.06:.86)-e.m.scale.x)*Math.min(1,dt*12);e.m.scale.setScalar(k)}
 const cs=PARTY[party],a=bulbs.geometry.attributes.color,b=cores.geometry.attributes.color;
 for(let i=0;i<NB;i++){const c=cs[i%cs.length],w=calm?.8:party===2?Math.pow(.5+.5*Math.sin(t/260-i*.35),3)+.25:.62+.38*Math.sin(t/620+phase[i]);a.setXYZ(i,c.r*w*.75,c.g*w*.75,c.b*w*.75);const q=.5+w*.5;b.setXYZ(i,q*(.5+c.r*.5),q*(.5+c.g*.5),q*(.5+c.b*.5))}
 a.needsUpdate=b.needsUpdate=true;
 topper.rotation.y=calm?0:t/1500;halo.material.opacity=.7+.12*Math.sin(t/500);
 const P=sparks.geometry.attributes.position,K=sparks.geometry.attributes.color;sp.forEach((s,i)=>{if(s.l>0){s.l=Math.max(0,s.l-dt*1.1);s.v.y-=dt*4;P.setXYZ(i,P.getX(i)+s.v.x*dt,P.getY(i)+s.v.y*dt,P.getZ(i)+s.v.z*dt)}K.setXYZ(i,s.c.r*s.l,s.c.g*s.l,s.c.b*s.l)});P.needsUpdate=K.needsUpdate=true;
 tree.updateMatrixWorld();gl.render(scene,cam);
 if(active&&active.m){const p=screen(spot(active));$('who').style.transform=`translate(${p.x}px,${p.y}px) translate(-50%,${stage.clientWidth*.05+4}px)`}
};
const show=e=>{if(active===e)return;active=e;$('who').hidden=!e;if(e){$('who').textContent=e.by;e.sv=(e.sv||0)+(calm?0:2.6)}cv.style.cursor=e?'grab':''};

/* ---------- ornaments: x is the way round the tree, y is the way down it ---------- */
const held=e=>drag&&drag.e===e;
const orn=new Map();let drag=null,first=true,toastT;
const COL=['#ffd27a','#ef7f7c','#8fd0ea','#9fe0b4','#f7b46a','#e6b8ee'];
const colour=n=>COL[[...n].reduce((a,c)=>a+c.codePointAt(0),0)%COL.length];
const toast=(msg,undo)=>{$('tmsg').textContent=msg;$('undo').hidden=!undo;$('undo').onclick=()=>{$('toast').hidden=true;undo?.()};$('toast').hidden=false;clearTimeout(toastT);toastT=setTimeout(()=>$('toast').hidden=true,undo?6000:3500)};
const clamp=(x,y)=>[((x%1)+1)%1,Math.max(.1,Math.min(.89,y))];
const drop=e=>{if(active===e)show(null);if(e.m)tree.remove(e.m);e.el?.remove();e.m=e.el=null};
const isPic=t=>t==='photo'||t==='cookie';
const hung=(t,id)=>{const g=new T.Group(),m=isPic(t)?picMesh(t,id):mesh(t);g.add(m);g.scale.setScalar(.86);return g};
function paint(e,fresh){
 if(e.type==='gone')return drop(e);
 if(isSnow(e))return paintSnow(e,fresh);
 if(!e.m){
  e.m=hung(e.type,e.id);tree.add(e.m);
  const b=e.el=document.createElement('button');b.type='button';b.className='orn'; // for keyboards and screen readers
  b.setAttribute('aria-label',`${label(e.type)}, hung by ${e.by}. Arrow keys move it, Delete removes it.`);
  b.onfocus=()=>{aim=e.x*TAU-Math.PI/2;show(e)};b.onblur=()=>show(null);
  b.onkeydown=ev=>{const d={ArrowLeft:[.02,0],ArrowRight:[-.02,0],ArrowUp:[0,-.03],ArrowDown:[0,.03]}[ev.key];if(d){ev.preventDefault();move(e,e.x+d[0],e.y+d[1]);aim=e.x*TAU-Math.PI/2}else if(ev.key==='Delete'||ev.key==='Backspace'){ev.preventDefault();remove(e)}};
  stage.append(b);
 }
 place(e.m,e.x,e.y);
 if(fresh){tree.updateMatrixWorld();burst(spot(e));e.m.scale.setScalar(.2);e.sv=calm?0:5}
}
/* every local change is remembered until the server has it, and re-sent if the connection drops */
async function save(e){
 e.dirty=(e.dirty||0)+1;const n=e.dirty;
 try{const r=await api('ornament',{id:e.id,type:e.type,x:e.x,y:e.y,by:e.by});
  if(r.ver){e.ver=Math.max(e.ver,r.ver);e.at=Date.now();if(e.dirty===n)e.dirty=0}
  else if(r.status<500){e.dirty=0;toast(r.error||"That didn't save.");drop(e);orn.delete(e.id)}
 }catch{toast("You're offline. Your ornaments will save when you're back.")}
}
const hang=(type,x,y)=>{if(!me)return ask();[x,y]=clamp(x,y);const e={id:uid(),type,x,y,by:me,ver:0,at:Date.now()};orn.set(e.id,e);paint(e,true);save(e)};
const move=(e,x,y)=>{[e.x,e.y]=clamp(x,y);paint(e);save(e)};
const remove=e=>{const t=e.type;tree.updateMatrixWorld();burst(spot(e),14);e.type='gone';paint(e);save(e);toast(`${label(t)} removed.`,()=>{e.type=t;paint(e,true);save(e)})};
/* where on the tree is the pointer? */
function onTree(px,py){
 const r=stage.getBoundingClientRect(),n={x:(px-r.left)/r.width*2-1,y:1-(py-r.top)/r.height*2};dragX=n.x;
 if(Math.abs(n.x)>1.15||n.y>1.05||n.y<-1)return null;
 ray.setFromCamera(n,cam);cone.updateMatrixWorld();
 let p=ray.intersectObject(cone)[0]?.point;
 if(!p){const k=-ray.ray.origin.z/ray.ray.direction.z;p=ray.ray.at(k,new T.Vector3())} // just past the edge: use the side
 const a=Math.atan2(p.z,p.x)+rot,y=1-p.y/H;
 if(Math.hypot(p.x,p.z)>rad(Math.max(0,Math.min(1,y)))+1.3)return null;
 return clamp(a/TAU,y);
}
const pick=(px,py,touch)=>{const r=stage.getBoundingClientRect(),lim=r.width*.055+(touch?12:3);let best=null,bd=lim;
 for(const e of orn.values())if(e.m){const p=spot(e);if(p.z<-.25)continue;const s=screen(p),d=Math.hypot(s.x-(px-r.left),s.y-(py-r.top));if(d<bd){bd=d;best=e}}return best};
/* carry an ornament, from the box or already on the tree */
function carry(ev,type,e,src){
 if(ev.button||drag)return;
 const sx=ev.clientX,sy=ev.clientY,touch=ev.pointerType==='touch',size=stage.clientWidth*.12;
 let ghost,m=e?.m,pos=null;drag={e:e||{}};dragX=0;try{src.setPointerCapture(ev.pointerId)}catch{}
 const mv=v=>{if(v.pointerId!==ev.pointerId)return;
  if(!ghost){if(Math.hypot(v.clientX-sx,v.clientY-sy)<7)return;show(null);ghost=document.createElement('div');ghost.className='ghost';ghost.style.width=ghost.style.height=size+'px';ghost.innerHTML=art(isPic(type)?e.id:type);document.body.append(ghost);if(!m){m=hung(type);tree.add(m)}}
  const px=v.clientX,py=v.clientY-(touch?46:size*.4);pos=onTree(px,py);
  ghost.style.left=px+'px';ghost.style.top=py+'px';ghost.hidden=!!pos;m.visible=!!pos;if(pos)place(m,...pos)};
 const end=v=>{if(v.pointerId!==ev.pointerId)return;
  src.removeEventListener('pointermove',mv);src.removeEventListener('pointerup',end);src.removeEventListener('pointercancel',end);
  drag=null;dragX=0;lastTouch=performance.now();
  if(ghost){ghost.remove();src.dataset.dragged=1;setTimeout(()=>delete src.dataset.dragged,50);const ok=v.type==='pointerup'&&pos;
   if(e){m.visible=true;if(ok){move(e,...pos);e.sv=calm?0:4}else paint(e)}else{tree.remove(m);if(ok)hang(type,...pos)}}
  else if(e&&v.type==='pointerup')tapped(e,touch,v.timeStamp)};
 src.addEventListener('pointermove',mv);src.addEventListener('pointerup',end);src.addEventListener('pointercancel',end);
}
let tap={},ac,nameT;
const ring=()=>{try{ac=ac||new(window.AudioContext||webkitAudioContext)();for(const[f,g,d]of[[1318,.12,1.3],[2637,.05,.8],[3951,.025,.5]]){const o=ac.createOscillator(),v=ac.createGain();o.frequency.value=f;v.gain.setValueAtTime(g,ac.currentTime);v.gain.exponentialRampToValueAtTime(.0001,ac.currentTime+d);o.connect(v).connect(ac.destination);o.start();o.stop(ac.currentTime+d)}}catch{}};
function tapped(e,touch,n){if(tap.id===e.id&&n-tap.t<400){tap={};return remove(e)}tap={id:e.id,t:n};
 if(isPic(e.type)){clearTimeout(tap.view);tap.view=setTimeout(()=>{if(tap.id!==e.id)return;$('limg').src=picUrl(e.id);$('limg').alt=label(e.type)+' by '+e.by;$('lby').textContent=e.by;$('look').showModal()},420)}if(e.type==='bell')ring();e.sv=(e.sv||0)+(calm?0:7);if(touch){show(e);clearTimeout(nameT);nameT=setTimeout(()=>show(null),2200)}}
/* on the tree itself: grab an ornament, tap the star, or spin */
const onStar=(px,py)=>{const r=stage.getBoundingClientRect(),s=screen(new T.Vector3(0,H+.5,0));return Math.hypot(s.x-(px-r.left),s.y-(py-r.top))<r.width*.09};
cv.addEventListener('touchstart',v=>{const t=v.touches[0];if(pick(t.clientX,t.clientY,true))v.preventDefault()},{passive:false});
cv.addEventListener('pointerdown',ev=>{
 if(ev.button||drag||spinning)return;aim=null;const touch=ev.pointerType==='touch',e=pick(ev.clientX,ev.clientY,touch);
 if(e)return carry(ev,e.type,e,cv);
 show(null);let x=ev.clientX,t=ev.timeStamp,moved=0;spinning=true;vel=0;cv.style.cursor='grabbing';try{cv.setPointerCapture(ev.pointerId)}catch{}
 const k=8/stage.clientWidth;
 const mv=v=>{if(v.pointerId!==ev.pointerId)return;const d=v.clientX-x,s=Math.max(8,v.timeStamp-t)/1000;moved+=Math.abs(d);rot+=d*k;vel=vel*.4+Math.max(-9,Math.min(9,d*k/s))*.6;x=v.clientX;t=v.timeStamp};
 const end=v=>{if(v.pointerId!==ev.pointerId)return;spinning=false;lastTouch=performance.now();cv.style.cursor='';if(v.timeStamp-t>90)vel=0;cv.removeEventListener('pointermove',mv);cv.removeEventListener('pointerup',end);cv.removeEventListener('pointercancel',end);
  if(v.type==='pointerup'&&moved<7&&onStar(v.clientX,v.clientY)){party=(party+1)%3;burst(topper.getWorldPosition(new T.Vector3()),50,PARTY[party])}};
 cv.addEventListener('pointermove',mv);cv.addEventListener('pointerup',end);cv.addEventListener('pointercancel',end);
});
cv.addEventListener('pointermove',v=>{if(v.pointerType==='touch'||drag||spinning)return;const e=pick(v.clientX,v.clientY);show(e);if(!e)cv.style.cursor=onStar(v.clientX,v.clientY)?'pointer':''});
cv.addEventListener('pointerleave',()=>{if(!drag)show(null)});
for(const t in ART){const b=document.createElement('button');b.type='button';b.innerHTML=art(t);b.title=ART[t];b.setAttribute('aria-label','Hang a '+ART[t].toLowerCase());
 b.onpointerdown=ev=>carry(ev,t,null,b);
 b.onclick=()=>{if(b.dataset.dragged)return;let best,bd=-1;const live=[...orn.values()].filter(e=>e.m);for(let i=0;i<40;i++){const y=.2+Math.sqrt(Math.random())*.68,x=(Math.PI/2+rot+(Math.random()-.5)*2)/TAU,r=rad(y),P=(q,z)=>[Math.cos(q*TAU)*rad(z),hy(z),Math.sin(q*TAU)*rad(z)],p=P(x,y),d=Math.min(9,...live.map(e=>{const q=P(e.x,e.y);return Math.hypot(q[0]-p[0],q[1]-p[1],q[2]-p[2])}));if(d>bd){bd=d;best=[x,y]}}lastTouch=performance.now();hang(t,...best)};
 b.ondragstart=()=>false;$('bits').append(b)}
for(const[go,t,svg]of[['booth','Photo booth','<rect x="8" y="18" width="48" height="34" rx="6" fill="#f4e3b8"/><path d="M22 18l4-7h12l4 7z" fill="#d9b25f"/><circle cx="32" cy="35" r="12" fill="#14372e"/><circle cx="32" cy="35" r="7" fill="#64c3f4"/><circle cx="29" cy="32" r="2.500" fill="#fff"/><circle cx="49" cy="24" r="2.500" fill="#c4202c"/>'],['bakery','Bakery','<path d="M32 6a10 10 0 0 1 8 16h10a6 6 0 0 1 0 12H42l8 18a6 6 0 0 1-11 5l-7-13-7 13a6 6 0 0 1-11-5l8-18H14a6 6 0 0 1 0-12h10a10 10 0 0 1 8-16z" fill="#c77b3b"/><path d="M12 25v6M52 25v6M18 50l6 3M46 50l-6 3M27 20q5 4 10 0" stroke="#fffaf0" stroke-width="2.500" fill="none" stroke-linecap="round"/><circle cx="28" cy="14" r="1.800" fill="#fffaf0"/><circle cx="36" cy="14" r="1.800" fill="#fffaf0"/><circle cx="32" cy="31" r="2.600" fill="#c4202c"/><circle cx="32" cy="39" r="2.600" fill="#2f8a62"/>']]){const b=document.createElement('button');b.type='button';b.className='visit';b.dataset.go=go;b.title=t;b.setAttribute('aria-label',t);b.innerHTML=`<svg viewBox="0 0 64 64" aria-hidden="true">${svg}</svg>`;innerWidth<941?$('bits').prepend(b):$('bits').append(b)}
/* ---------- the snowy hill ----------
   Snowballs and snowmen are saved like ornaments: type = kind + size, x/y = where they touch the snow. */
const SNOW=/^(ball|man)(\d\d)$/,yard=$('yard');
const isSnow=e=>SNOW.test(e.type)||!!e.k;
const label=t=>ART[t]||(t==='photo'?'Photo strip':t==='cookie'?'Cookie':'')||(t.startsWith('man')?'Snowman':'Snowball');
const kind=e=>e.type.replace(/\d+$/,''),size=e=>+e.type.slice(-2),unit=()=>Math.max(400,Math.min(640,innerWidth*.45))/600;
const ty=(k,n)=>k+String(Math.round(Math.max(12,Math.min(60,n)))).padStart(2,'0');
const hill=x=>1-Math.sqrt(Math.max(0,1-((x-.46)/.75)**2)); // height of the hilltop at x
const ground=(x,y)=>[Math.max(.03,Math.min(.97,x)),Math.max(hill(x)+.1,Math.min(.95,y))];
const coal=(x,y,r)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="#1f2a2c"/><circle cx="${x-r*.3}" cy="${y-r*.35}" r="${r*.28}" fill="#7d9294"/>`;
const arm='<path d="M312 232C346 222 372 204 402 176M364 208L376 172M384 192L424 190M356 214L364 238" stroke="#6b432b" stroke-width="9" stroke-linecap="round" fill="none"/>';
const MAN=`<svg viewBox="0 0 440 364" aria-hidden="true"><g class="arms">${arm}<g transform="matrix(-1 0 0 1 440 0)">${arm}</g></g><circle cx="220" cy="260" r="100" fill="url(#sb)"/>${coal(220,216,8)+coal(220,248,8)+coal(220,280,8)}
<g class="head"><circle cx="220" cy="126" r="68" fill="url(#sb)"/>${coal(198,108,8)+coal(242,108,8)+coal(190,142,5)+coal(203,153,5)+coal(220,157,5)+coal(237,153,5)+coal(250,142,5)}<path d="M218 121q-7 8 1 15l56-1q5-2 0-4z" fill="#ee7d28"/><path d="M216 130q0 5 4 6l54-1q3-1 2-2z" fill="#c95c16"/></g>
<g class="scarf"><path d="M248 190l24 62-25 7-20-58z" fill="#a31a25"/><path d="M160 166q60 34 120 0l6 23q-66 36-132 0z" fill="#c4202c"/><path d="M178 175l-4 24M204 183l-1 25M236 183l2 25M262 175l5 23M240 222l22-7M246 240l21-7" stroke="#f7f1de" stroke-width="6"/></g>
<g class="hat"><path d="M186 8q34-10 68 0l-5 62h-58z" fill="#232f33"/><path d="M189 50q31 9 62 0l-2 19q-29 7-58 0z" fill="#c4202c"/><ellipse cx="220" cy="72" rx="58" ry="12" fill="#2e3d42"/><path d="M191 66q29 9 58 0l1 7q-30 8-60 0z" fill="#8f1822"/><path d="M195 14l3 32" stroke="#51646a" stroke-width="5" stroke-linecap="round"/><circle cx="238" cy="61" r="6" fill="#eeb034"/></g></svg>`;
const hint=()=>{$('hint').hidden=[...orn.values()].some(e=>SNOW.test(e.type)&&e.by===me)};
function paintSnow(e,fresh){
 const k=kind(e);
 if(e.el&&e.k!==k){fresh=true;e.el.remove();e.el=null}
 if(!e.el){
  const b=e.el=document.createElement('button');e.k=k;b.type='button';b.className='sn '+k+(fresh?' pop':'');b.dataset.by=e.by;b.setAttribute('aria-label',`${label(e.type)}, by ${e.by}. Arrow keys move it, Delete removes it.`);
  b.innerHTML=k==='ball'?'<i></i>':MAN;
  b.onpointerdown=ev=>{ev.stopPropagation();lift(ev,e)};
  b.onkeydown=ev=>{const d={ArrowLeft:[-.02,0],ArrowRight:[.02,0],ArrowUp:[0,-.05],ArrowDown:[0,.05]}[ev.key];if(d){ev.preventDefault();[e.x,e.y]=ground(e.x+d[0],e.y+d[1]);paint(e);join(e)||save(e)}else if(ev.key==='Delete'||ev.key==='Backspace'){ev.preventDefault();melt(e)}};
  yard.append(b);
 }
 const s=e.el.style;s.setProperty('--r',size(e));s.left=e.x*100+'%';s.top=e.y*100+'%';s.zIndex=Math.round(Math.max(0,e.y)*100);hint();
}
const melt=e=>{const t=e.type;e.type='gone';paint(e);save(e);hint();toast(`${label(t)} removed.`,()=>{e.type=t;paint(e,true);save(e)})};
const make=(type,x,y)=>{const e={id:uid(),type,x,y,by:me,ver:0,at:Date.now()};orn.set(e.id,e);paint(e,true);return e};
/* one snowball on another makes a snowman */
const partner=e=>{if(kind(e)!=='ball')return;const b=yard.getBoundingClientRect(),u=unit(),r=size(e)*u;let best,bd=1;
 for(const o of orn.values())if(o!==e&&SNOW.test(o.type)&&!held(o)){const R=size(o)*u,man=kind(o)==='man',dx=(o.x-e.x)*b.width,dy=(o.y*b.height-R*(man?1.6:1))-(e.y*b.height-r),d=Math.hypot(dx,dy)/((man?R*1.6:R)+r);if(d<bd){bd=d;best=o}}return best};
const join=e=>{const o=partner(e);if(!o)return false;const man=kind(o)==='man';
 o.type=ty('man',man?size(o)+4:Math.max(24,size(o),size(e)));e.type='gone';drop(e);paint(o);save(o);save(e);if(!man)toast('Snowman done!');return true};
let ytap={};
function lift(ev,e){
 if(ev.button||drag)return;if(!me)return ask();
 const box=yard.getBoundingClientRect(),sy0=scrollY,X=v=>(v.clientX-box.left)/box.width,Y=v=>(v.clientY+scrollY-sy0-box.top)/box.height,u=unit();
 let ox=e?e.x-X(ev):0,oy=e?e.y-Y(ev):0,going=false,spin=0,target=null,big=e?size(e):12;const isNew=!e;
 drag={e:e||{}};dragX=0;
 const mv=v=>{if(v.pointerId!==ev.pointerId)return;
  if(!going){if(Math.hypot(v.clientX-ev.clientX,v.clientY-ev.clientY)<8)return;going=true;if(!e){const[x,y]=ground(X(ev),Y(ev));e=make('ball12',x,y);drag.e=e;ox=0;oy=.05}}
  const nx=Math.max(.02,Math.min(.98,X(v)+ox)),ny=Math.max(-1,Math.min(.97,Y(v)+oy)),dx=nx-e.x,dy=ny-e.y,d=Math.hypot(dx*box.width,dy*box.height),low=ny>=hill(nx)+.02;
  const px=e.x,py=e.y;e.x=nx;e.y=isNew&&!low?hill(nx)+.05:ny;
  if(kind(e)==='ball'){
   const r=size(e)*u;target?.el?.classList.remove('aim');target=partner(e);
   if(low&&!target){big=Math.min(56,big+d/u*.045);if(Math.round(big)>size(e))e.type=ty('ball',big)}
   target?.el?.classList.add('aim');spin+=(dx>=0?1:-1)*d/r*57;
   if(low){const n=Math.min(40,Math.ceil(d/(r*.4)));for(let i=1;i<=n;i++)field.plow(px+dx*i/n,py+dy*i/n,r*.8)}
  }else if(low)field.plow(e.x,e.y,size(e)*u*.7);
  paint(e);if(kind(e)==='ball')e.el.firstChild.style.rotate=spin+'deg'};
 const end=v=>{if(v.pointerId!==ev.pointerId)return;removeEventListener('pointermove',mv);removeEventListener('pointerup',end);removeEventListener('pointercancel',end);drag=null;target?.el?.classList.remove('aim');
  if(!going){if(e&&v.type==='pointerup'){if(ytap.id===e.id&&v.timeStamp-ytap.t<400){ytap={};return melt(e)}ytap={id:e.id,t:v.timeStamp}}return}
  if(join(e))return;
  [e.x,e.y]=ground(e.x,e.y);e.el.classList.add('fall');setTimeout(()=>e.el?.classList.remove('fall'),300);paint(e);save(e)};
 addEventListener('pointermove',mv);addEventListener('pointerup',end);addEventListener('pointercancel',end);
}
yard.addEventListener('pointerdown',ev=>lift(ev,null));
$('addball').onclick=()=>{if(!me)return ask();const b=[...orn.values()].find(o=>o.type.startsWith('ball'));const e=make('ball34',...(b?[b.x,b.y]:ground(.2,.7)));join(e)||save(e)};
/* ---------- pictures hung on the tree ---------- */
const loader=new T.TextureLoader(),TEX={},HOOK=merge(top);
const picUrl=id=>PIC[id]||(PIC[id]=`/api/pic/${id}`);
function picMesh(type,id){
 const map=TEX[id]||(TEX[id]=loader.load(picUrl(id),t=>{t.needsUpdate=true}));map.encoding=T.sRGBEncoding;const g=new T.Group();g.add(new T.Mesh(HOOK,shiny));
 if(type==='photo'){const w=new T.MeshStandardMaterial({color:col('#fbf6e8'),roughness:.7}),f=new T.MeshStandardMaterial({map,roughness:.55,envMapIntensity:.6}),m=new T.Mesh(new T.BoxGeometry(.5,1.2,.03),[w,w,w,w,f,f]);m.position.y=-.74;g.add(m)}
 else for(const z of[-.05,-.03,-.01,.01,.03,.05]){const m=new T.Mesh(new T.PlaneGeometry(1.05,1.05),new T.MeshStandardMaterial({map,alphaTest:.5,side:T.DoubleSide,roughness:.75,envMapIntensity:.5,color:Math.abs(z)>.04?0xffffff:0x9a7355}));m.position.set(0,-.62,z);g.add(m)}
 return g;
}
/* ---------- how the tree is dressed ---------- */
const TOP={star:topper.geometry,
 bow:merge([[S(.3),RED,[-.36,.06,0],[0,0,.35],[1.35,.85,.6]],[S(.3),RED,[.36,.06,0],[0,0,-.35],[1.35,.85,.6]],[S(.15),'#e2515a',[0,.02,.14]],[C(.05,.2,.85,4),'#a31a25',[-.24,-.45,0],[0,0,-.4],[1,1,.4]],[C(.05,.2,.85,4),'#a31a25',[.24,-.45,0],[0,0,.4],[1,1,.4]]]),
 angel:merge([[new T.ConeGeometry(.4,.95,24),WHT,[0,-.15,0]],[C(.41,.41,.06,24),GLD,[0,-.6,0]],[S(.17),'#f0c39d',[0,.42,0]],[S(.18),'#c98a3e',[0,.47,-.03]],[new T.TorusGeometry(.2,.028,8,28),GLD,[0,.74,0],[1.35,0,0]],[S(.3),'#fff',[-.4,.12,-.12],[0,0,.55],[1.25,.62,.22]],[S(.3),'#fff',[.4,.12,-.12],[0,0,-.55],[1.25,.62,.22]],[S(.07),'#f0c39d',[0,.08,.27]]]),
 flake:merge([0,1,2,3,4,5].flatMap(i=>{const a=i*Math.PI/3,q=(r,l,w,d=0)=>[new T.BoxGeometry(w,l,.09),i%2?'#dff3ff':'#ffffff',[-Math.sin(a+d)*r,Math.cos(a+d)*r,0],[0,0,a+d*0]];const br=s=>[new T.BoxGeometry(.05,.24,.08),'#bfe6fb',[-Math.sin(a)*.44+Math.cos(a)*s*.08,Math.cos(a)*.44+Math.sin(a)*s*.08,0],[0,0,a-s*.8]];return[q(.33,.66,.085),br(1),br(-1)]}))};
const topMat={star:topper.material,bow:shiny,angel:shiny,flake:shiny},LOOK={green:[0,'#fff',0,'#06231b'],snowy:[.72,'#dfeef0',9,'#5c7f7c'],blush:[1,'#ff9fb8',9,'#7a2f48'],blue:[1,'#7fc0ea',8,'#123a5c'],red:[1,'#e0303c',8,'#4a0c14'],gold:[1,'#f3b637',8,'#6b440c'],mint:[1,'#9fe8cc',9,'#2b6b57'],lilac:[1,'#b99cf0',9,'#463068'],midnight:[1,'#4a62c4',7,'#0c1434'],candy:[1,'#ffffff',9,'#7a5a74',1]};
const skirts={red:u=>Math.floor(u*24)%2?RED:'#a31a25',cream:u=>Math.floor(u*24)%2?WHT:'#e5d8bb',plaid:(u,v)=>(Math.floor(u*20)%2)^(Math.floor(v*4)%2)?GRN:'#b3242e'},SK={};
for(const k in skirts)SK[k]=merge([[new T.CylinderGeometry(.48,1.5,.4,48,4,true),skirts[k],[0,-.92,0]],[new T.TorusGeometry(1.49,.08,8,48),k==='cream'?GLD:WHT,[0,-1.09,0],[Math.PI/2,0,0]]]);
const skirt=new T.Mesh(SK.red,new T.MeshStandardMaterial({vertexColors:true,roughness:.85,side:T.DoubleSide}));tree.add(skirt);
let dress={ver:0,topper:'star',look:'green',skirt:'none'},dressing=0;
const wear=d=>{dress={...dress,...d};topper.geometry=TOP[dress.topper];topper.material=topMat[dress.topper];const l=LOOK[dress.look];TINT.m.value=l[0];TINT.c.value.copy(col(l[1]));TINT.k.value=l[2];TINT.r.value=l[4]||0;core.material.color.copy(col(l[3]));skirt.visible=dress.skirt!=='none';if(skirt.visible)skirt.geometry=SK[dress.skirt];
 for(const i of document.querySelectorAll('#styled input'))i.checked=dress[i.name]===i.value};
$('styled').onchange=async e=>{if(!e.target.name)return;dressing++;wear({[e.target.name]:e.target.value});if(e.target.name==='topper')burst(topper.getWorldPosition(new T.Vector3()),36);try{const r=await api('tree',{topper:dress.topper,look:dress.look,skirt:dress.skirt});if(r.ver)dress.ver=r.ver;else toast(r.error)}catch{toast("That didn't save. Check your connection and try again.")}dressing--};
wear({});

/* ---------- photo booth ---------- */
const svgUri=(w,h,x)=>'data:image/svg+xml,'+encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="${w*3}" height="${h*3}" viewBox="0 0 ${w} ${h}">${x}</svg>`);
const PROPS={
 santa:['Santa hat',1.25,svgUri(200,150,'<path d="M30 112C34 40 92 6 140 16c30 6 44 40 46 70l-20 8c-6-22-16-32-30-36 12 16 22 36 26 58z" fill="#c4202c"/><path d="M136 58c12 16 22 36 26 58l-30 0c4-20 6-40 4-58z" fill="#97161f"/><circle cx="178" cy="94" r="17" fill="#fff"/><rect x="18" y="100" width="156" height="34" rx="17" fill="#fff"/><path d="M22 122q12 10 24 2t26 2 26 0 26 0 24-2 22-4q-4 14-14 14H36q-10 0-14-12z" fill="#dfe6e6"/>'),-.1],
 elf:['Elf hat',1.7,svgUri(240,150,'<path d="M4 92q28-8 50 22l-8 26Q18 134 4 92zM236 92q-28-8-50 22l8 26q28-6 42-48z" fill="#f0bd98"/><path d="M18 100q18 4 28 26M222 100q-18 4-28 26" stroke="#d28c68" stroke-width="5" fill="none" stroke-linecap="round"/><path d="M52 108C70 60 100 30 146 8c-2 34 20 66 42 100z" fill="#1f7a58"/><path d="M146 8c-2 34 20 66 42 100h-34c-10-30-14-66-8-100z" fill="#155a40"/><path d="M46 100l18 24 16-20 18 22 20-22 20 22 18-22 16 20 20-24v-10H46z" fill="#c4202c"/><circle cx="146" cy="12" r="11" fill="#eeb034"/>'),-.12],
 antlers:['Antlers',1.6,svgUri(240,150,'<path d="M84 142C74 104 54 86 24 76M62 98C60 70 52 50 40 34M52 88L20 100M58 74l22-22M156 142c10-38 30-56 60-66M178 98c2-28 10-48 22-64M188 88l32 12M182 74l-22-22" stroke="#8a5a36" stroke-width="13" stroke-linecap="round" fill="none"/><path d="M78 122q42-20 84 0l4 20q-46-16-92 0z" fill="#c4202c"/><circle cx="96" cy="128" r="9" fill="#eeb034"/><circle cx="120" cy="124" r="9" fill="#eeb034"/><circle cx="144" cy="128" r="9" fill="#eeb034"/>'),-.12],
 nose:['Red nose',.3,svgUri(60,60,'<circle cx="30" cy="30" r="26" fill="#d3202d"/><circle cx="30" cy="30" r="26" fill="#7d0f19" opacity=".25"/><circle cx="26" cy="26" r="22" fill="#e23441"/><ellipse cx="20" cy="18" rx="8" ry="6" fill="#fff" opacity=".75"/>'),.34],
 beard:['Snowy beard',1.05,svgUri(200,150,'<path d="M12 22c14 10 30 14 48 12 14-2 26-8 40-8s26 6 40 8c18 2 34-2 48-12 6 52-14 88-42 104-10 12-28 18-46 18s-36-6-46-18C26 110 6 74 12 22z" fill="#fff"/><path d="M64 50q36 24 72 0-8 26-36 26T64 50z" fill="#8f3a3a"/><path d="M36 72q10 30 36 46M164 72q-10 30-36 46M86 92q0 24 10 40M116 92q0 24-10 40" stroke="#d9e3e4" stroke-width="6" stroke-linecap="round" fill="none"/>'),.42]};
const IMG={};for(const k in PROPS){const i=new Image();i.src=PROPS[k][2];IMG[k]=i}
let booth={},props=[];
const lens=$('lens'),vid=$('vid'),still=$('still');
const stopCam=()=>{booth.stream?.getTracks().forEach(t=>t.stop());booth.stream=null;vid.srcObject=null};
const drawProps=()=>{$('worn').replaceChildren(...props.map(p=>{const i=document.createElement('img');i.src=PROPS[p.k][2];i.alt=PROPS[p.k][0];i.draggable=false;i.style.cssText=`left:${p.x*100}%;top:${p.y*100}%;width:${p.w*100}%`;
 i.onpointerdown=ev=>{ev.preventDefault();const r=lens.getBoundingClientRect(),dx=p.x-(ev.clientX-r.left)/r.width,dy=p.y-(ev.clientY-r.top)/r.height;i.setPointerCapture(ev.pointerId);i.onpointermove=v=>{p.x=in01((v.clientX-r.left)/r.width+dx);p.y=in01((v.clientY-r.top)/r.height+dy);i.style.left=p.x*100+'%';i.style.top=p.y*100+'%'};i.onpointerup=i.onpointercancel=()=>{i.onpointermove=null}};return i}));
 for(const b of $('propbox').children)b.setAttribute('aria-pressed',props.some(p=>p.k===b.dataset.k))};
const in01=v=>Math.max(0,Math.min(1,v));
for(const k in PROPS){const b=document.createElement('button');b.type='button';b.className='tile';b.dataset.k=k;b.title=PROPS[k][0];b.setAttribute('aria-label',PROPS[k][0]);b.innerHTML=`<img src="${PROPS[k][2]}" alt="">`;b.onclick=()=>{const i=props.findIndex(p=>p.k===k);if(i>=0)props.splice(i,1);else{const s=+$('psize').value;props.push({k,x:.5,y:.44+PROPS[k][3]*(s/.34)*.95,w:PROPS[k][1]*s})}drawProps()};$('propbox').append(b)}
$('psize').oninput=()=>{const s=+$('psize').value;for(const p of props){const o=booth.size||.34;p.y=.44+(p.y-.44)*s/o;p.w=PROPS[p.k][1]*s}booth.size=s;drawProps()};
const boothStep=()=>{const n=booth.shots.length,ready=!!(booth.stream||booth.photos?.length),done=n===3;$('bstart').hidden=ready||done;$('bshoot').hidden=!ready||done;$('bdone').hidden=!done;$('lens').hidden=done;$('strip').style.translate=`0 ${n?(n-3)*29:-100}%`;$('boothd').classList.toggle('printed',done);$('snapt').textContent=`Take photo ${n+1} of 3`;if(ready&&!booth.stream)still.src=booth.photos[n%booth.photos.length];if(ready&&!done)roll();if(n)drawStrip()};
const openBooth=()=>{booth={shots:[],size:.34,film:'none'};props=[];still.removeAttribute('src');$('lens').classList.remove('open');pressFilm();$('psize').value=.34;$('berr').textContent='';drawProps();boothStep();$('boothd').showModal()};
$('bcam').onclick=async()=>{$('berr').textContent='';try{booth.stream=await navigator.mediaDevices.getUserMedia({video:{facingMode:'user',width:{ideal:960}},audio:false});if(!$('boothd').open)return stopCam();vid.srcObject=booth.stream;await vid.play();boothStep()}catch{$('berr').textContent="The camera isn't available here. Allow it in your browser, or choose photos."}};
const shrink=async(f,max)=>{const im=await createImageBitmap(f,{imageOrientation:'from-image'}),s=Math.min(1,max/Math.max(im.width,im.height)),c=document.createElement('canvas');c.width=im.width*s;c.height=im.height*s;c.getContext('2d').drawImage(im,0,0,c.width,c.height);return c.toDataURL('image/jpeg',.85)};
$('bfile').onchange=async()=>{const fs=[...$('bfile').files].slice(0,3);if(!fs.length)return;try{booth.photos=await Promise.all(fs.map(f=>shrink(f,1000)));boothStep()}catch{$('berr').textContent="That file can't be read as a photo. Try a JPG or PNG."}$('bfile').value=''};
const cover=(c,im,iw,ih,x,y,w,h)=>{const s=Math.max(w/iw,h/ih);c.drawImage(im,(iw-w/s)/2,(ih-h/s)/2,w/s,h/s,x,y,w,h)};
/* filters: the same drawing makes the live picture and the photo, so what you see is what you get */
const FILM={none:['Natural'],fire:['Fireside',[1.12,.06,0,8, .02,.98,0,0, 0,.02,.78,-6]],mono:['Black and white',[.36,.62,.1,-4, .36,.62,.1,-4, .36,.62,.1,-4]],film:['Old film',[.46,.6,.16,10, .36,.56,.14,4, .26,.44,.12,4]],frost:['Frosty',[.82,.08,.06,4, .04,.94,.08,10, .04,.12,1.06,22]],snow:['Snowfall'],lights:['Fairy lights',[1.05,.04,0,2, 0,1,0,0, 0,0,.94,0]]};
const flakes=Array.from({length:46},(_,i)=>({x:(i*137.5)%640,y:(i*83.7)%480,r:2+(i*7%9)*.8,p:i})),grain=(()=>{const k=document.createElement('canvas');k.width=k.height=160;const c=k.getContext('2d'),d=c.createImageData(160,160);for(let i=0;i<d.data.length;i+=4){const v=Math.random()*255;d.data[i]=d.data[i+1]=d.data[i+2]=v;d.data[i+3]=30}c.putImageData(d,0,0);return k})();
function develop(c,W,HH,film,t){
 const src=booth.stream?vid:still,iw=booth.stream?vid.videoWidth:still.naturalWidth,ih=booth.stream?vid.videoHeight:still.naturalHeight;if(!iw)return false;
 c.save();if(booth.stream){c.translate(W,0);c.scale(-1,1)}cover(c,src,iw,ih,0,0,W,HH);c.restore();
 const m=FILM[film][1];if(m){const d=c.getImageData(0,0,W,HH),a=d.data;for(let i=0;i<a.length;i+=4){const R=a[i],G=a[i+1],B=a[i+2];a[i]=R*m[0]+G*m[1]+B*m[2]+m[3];a[i+1]=R*m[4]+G*m[5]+B*m[6]+m[7];a[i+2]=R*m[8]+G*m[9]+B*m[10]+m[11]}c.putImageData(d,0,0)}
 const u=W/640,edge=(a,b,r0)=>{const g=c.createRadialGradient(W/2,HH/2,HH*r0,W/2,HH/2,W*.62);g.addColorStop(0,a);g.addColorStop(1,b);c.fillStyle=g;c.fillRect(0,0,W,HH)};
 if(film==='fire'||film==='lights')edge('#0000',film==='fire'?'#3a0f0088':'#10080066',.4);
 if(film==='fire')for(let i=0;i<9;i++){const x=(i*211%640)*u,y=(i%2?40+i*7:430-i*9)*u,q=(16+i*5%22)*u,g=c.createRadialGradient(x,y,0,x,y,q);g.addColorStop(0,`rgba(255,190,90,${.3+.12*Math.sin(t/500+i)})`);g.addColorStop(.8,'#ffb45a33');g.addColorStop(1,'#ffb45a00');c.fillStyle=g;c.fillRect(x-q,y-q,q*2,q*2)}
 if(film==='mono'||film==='film'){c.fillStyle=c.createPattern(grain,'repeat');c.save();const o=calm?0:Math.floor(t/90)%4*37;c.translate(-o,-o);c.fillRect(0,0,W+o,HH+o);c.restore();edge('#0000','#0009',.42)}
 if(film==='film'){const g=c.createLinearGradient(W,0,W*.6,0);g.addColorStop(0,'#ff6a2a66');g.addColorStop(1,'#ff6a2a00');c.fillStyle=g;c.fillRect(0,0,W,HH)}
 if(film==='frost'){edge('#fff0','#f2fbffdd',.5);c.strokeStyle='#ffffffcc';c.lineWidth=1.6*u;for(let i=0;i<26;i++){const e=i%4,p=(i*97%640)/640,x=e===0?0:e===1?W:p*W,y=e===2?0:e===3?HH:p*HH,a=Math.atan2(HH/2-y,W/2-x)+((i%5)-2)*.12,l=(40+i*17%50)*u;for(let k=0;k<=5;k++){const q=l*k/5,X=x+Math.cos(a)*q,Y=y+Math.sin(a)*q,n=(l-q)*.3;c.beginPath();if(!k){c.moveTo(x,y);c.lineTo(x+Math.cos(a)*l,y+Math.sin(a)*l)}for(const z of[-1,1]){c.moveTo(X,Y);c.lineTo(X+Math.cos(a+z*.9)*n,Y+Math.sin(a+z*.9)*n)}c.stroke()}}}
 if(film==='snow'){edge('#0000','#0a2c3a55',.45);for(const f of flakes){const y=(f.y+(calm?0:t*.03*f.r))%480,x=f.x+Math.sin(t/900+f.p)*12;c.fillStyle=`rgba(255,255,255,${.55+f.r*.05})`;c.beginPath();c.arc(x*u,y*u,f.r*u,0,TAU);c.fill()}}
 if(film==='lights'){const at=(q,row)=>[q*W,(26+row*0+Math.sin(q*Math.PI*3)*Math.sin(q*Math.PI*3)*34)*u];c.strokeStyle='#123a2c';c.lineWidth=3*u;c.beginPath();for(let i=0;i<=60;i++)c.lineTo(...at(i/60,0));c.stroke();for(let i=0;i<13;i++){const[x,y]=at((i+.5)/13,0),cl=['255,106,94','255,200,94','111,213,152','100,195,244'][i%4],on=.6+.4*Math.sin(t/300+i*2),g=c.createRadialGradient(x,y+10*u,0,x,y+10*u,34*u);g.addColorStop(0,`rgba(${cl},${.75*on})`);g.addColorStop(1,`rgba(${cl},0)`);c.fillStyle=g;c.fillRect(x-34*u,y-24*u,68*u,68*u);c.fillStyle=`rgb(${cl})`;c.beginPath();c.ellipse(x,y+10*u,6*u,9*u,0,0,TAU);c.fill();c.fillStyle='#fffc';c.beginPath();c.ellipse(x-2*u,y+7*u,1.8*u,3*u,0,0,TAU);c.fill()}}
 return true}
const pressFilm=()=>{for(const b of $('films').children)b.setAttribute('aria-pressed',b.dataset.k===booth.film)};
for(const k in FILM){const b=document.createElement('button');b.type='button';b.dataset.k=k;b.innerHTML='<canvas width="96" height="72"></canvas><span></span>';b.lastChild.textContent=FILM[k][0];b.onclick=()=>{booth.film=k;pressFilm()};$('films').append(b)}
let rolling=0,thumb=0;
const roll=()=>{if(rolling)return;const c=$('live').getContext('2d',{willReadFrequently:true}),go=t=>{if(!$('boothd').open||$('lens').hidden){rolling=0;return}rolling=requestAnimationFrame(go);if(!develop(c,640,480,booth.film,t))return;$('lens').classList.add('open');if(t-thumb>450){thumb=t;for(const b of $('films').children)develop(b.firstChild.getContext('2d',{willReadFrequently:true}),96,72,b.dataset.k,t)}};rolling=requestAnimationFrame(go)};
const shoot=()=>{const k=document.createElement('canvas');k.width=640;k.height=480;const c=k.getContext('2d');if(!develop(c,640,480,booth.film,performance.now()))return;if(!calm){$('lens').classList.remove('flash');void $('lens').offsetWidth;$('lens').classList.add('flash')}
 for(const p of props){const im=IMG[p.k],w=p.w*640,h=w*im.height/im.width;c.drawImage(im,p.x*640-w/2,p.y*480-h/2,w,h)}booth.shots.push(k);boothStep()};
$('snap').onclick=async()=>{if(!booth.stream)return shoot();$('snap').disabled=true;for(let i=3;i;i--){$('count').textContent=i;await new Promise(r=>setTimeout(r,800));if(!booth.stream)break}$('count').textContent='';$('snap').disabled=false;if(booth.stream){shoot();if(booth.shots.length===3)stopCam()}};
function drawStrip(){const k=$('strip'),c=k.getContext('2d');k.width=360;k.height=864;c.fillStyle='#fbf6e8';c.fillRect(0,0,360,864);for(let i=0;i<3;i++){const y=16+i*250;c.fillStyle='#d8cdb2';c.fillRect(16,y,328,240);if(booth.shots[i])c.drawImage(booth.shots[i],0,0,640,480,16,y,328,246)}
 c.fillStyle='#8f1c26';c.textAlign='center';c.font='30px Rosarivo, Georgia, serif';c.fillText('Our Christmas Tree',180,806);c.fillStyle='#14372e';c.font='20px "Alegreya Sans", sans-serif';c.fillText(`${me?me+', ':''}Christmas ${new Date().getFullYear()}`,180,838)}
$('bagain').onclick=()=>{booth.shots=[];booth.photos=null;still.removeAttribute('src');$('lens').classList.remove('open');boothStep()};
$('boothd').addEventListener('close',()=>{stopCam();$('lens').classList.remove('open','flash')});
/* hang a picture: save the picture first, then the ornament that shows it */
async function hangPic(type,data,btn,err){if(!me){return ask()}btn.disabled=true;const id=uid();try{PIC[id]=data;const r=await api('pic',{id,data});if(r.error)throw new Error(r.error);const s=[...Array(40)].map(()=>{const y=.3+Math.random()*.5,x=(Math.PI/2+rot+(Math.random()-.5)*1.3)/TAU;return[Math.min(9,...[...orn.values()].filter(e=>e.m).map(e=>Math.hypot((((e.x-x)%1+1.5)%1-.5)*TAU*rad(y),(e.y-y)*H))),x,y]}).sort((a,b)=>b[0]-a[0])[0],[x,y]=clamp(s[1],s[2]),e={id,type,x,y,by:me,ver:0,at:Date.now()};orn.set(id,e);lastTouch=performance.now();btn.closest('dialog').close();stage.scrollIntoView({block:'center',behavior:calm?'auto':'smooth'});paint(e,true);save(e)}catch(x){delete PIC[id];err.textContent=x.message.length<70&&!/fetch/i.test(x.message)?x.message:"That didn't save. Try again."}btn.disabled=false}
$('bhang').onclick=()=>hangPic('photo',$('strip').toDataURL('image/jpeg',.82),$('bhang'),$('berr'));
$('bsave').onclick=async()=>{try{const f=new File([await new Promise(r=>$('strip').toBlob(r,'image/png'))],'christmas-photo-strip.png',{type:'image/png'});if(matchMedia('(pointer:coarse)').matches&&navigator.canShare?.({files:[f]}))return await navigator.share({files:[f]})}catch(x){if(x.name==='AbortError')return}const a=document.createElement('a');a.href=$('strip').toDataURL('image/png');a.download='christmas-photo-strip.png';a.click()};
$('bsave').hidden=SANDBOX;

$('mbulbs').innerHTML='<i></i>'.repeat(17);
/* ---------- bakery ---------- */
const SHAPE={person:c=>{c.arc(180,86,58,0,TAU);c.roundRect(118,130,124,120,40);c.roundRect(48,140,264,52,26);c.roundRect(104,216,62,122,30);c.roundRect(194,216,62,122,30)},
 star:c=>{for(let i=0;i<10;i++){const a=-Math.PI/2+i*Math.PI/5,r=i%2?82:158;c.lineTo(180+Math.cos(a)*r,190+Math.sin(a)*r)}c.closePath()},
 heart:c=>{c.moveTo(180,326);c.bezierCurveTo(20,214,20,48,112,48);c.bezierCurveTo(152,48,174,76,180,104);c.bezierCurveTo(186,76,208,48,248,48);c.bezierCurveTo(340,48,340,214,180,326)},
 tree:c=>{c.moveTo(180,24);for(const[x,y]of[[250,128],[216,128],[288,220],[242,220],[318,306],[206,306],[206,340],[154,340],[154,306],[42,306],[118,220],[72,220],[144,128],[110,128]])c.lineTo(x,y);c.closePath()}};
let bake={shape:'person',tool:'line',color:'#fffaf0',ops:[]};
function drawCookie(k=$('cookie')){const c=k.getContext('2d');k.width=k.height=360;c.lineJoin=c.lineCap='round';c.beginPath();SHAPE[bake.shape](c);c.fillStyle=c.strokeStyle='#a55f2c';c.lineWidth=18;c.stroke();c.fill();c.globalCompositeOperation='source-atop';
 c.beginPath();SHAPE[bake.shape](c);const g=c.createRadialGradient(150,130,20,180,190,190);g.addColorStop(0,'#d48c4c');g.addColorStop(1,'#bb7238');c.fillStyle=g;c.fill();for(let i=0;i<90;i++){c.fillStyle=i%2?'#a55f2c55':'#e6a76a55';c.beginPath();c.arc((i*97)%360,(i*61+i*i)%360,1.8,0,TAU);c.fill()}
 for(const o of bake.ops){if(o.t==='line'){for(const[dy,cl,w]of[[2.5,'#6b3a1a55',11],[0,o.c,10],[-1.5,'#ffffff55',3]]){c.strokeStyle=cl;c.lineWidth=w;c.beginPath();o.p.forEach(([x,y],i)=>i?c.lineTo(x,y+dy):c.moveTo(x,y+dy));if(o.p.length===1)c.lineTo(o.p[0][0]+.1,o.p[0][1]+dy);c.stroke()}}
  else if(o.t==='button')for(const[x,y]of o.p){c.fillStyle='#6b3a1a66';c.beginPath();c.arc(x,y+3,13,0,TAU);c.fill();c.fillStyle=o.c;c.beginPath();c.arc(x,y,13,0,TAU);c.fill();c.fillStyle='#ffffff99';c.beginPath();c.ellipse(x-4,y-5,4,2.6,-.6,0,TAU);c.fill()}
  else o.p.forEach(([x,y],i)=>{for(let q=0;q<4;q++){const s=i*13+q*7,a=s*2.4;c.strokeStyle=['#ff6a5e','#ffd35c','#6fd598','#64c3f4','#ffffff'][s%5];c.lineWidth=4;c.beginPath();const px=x+Math.cos(a)*(6+s%15),py=y+Math.sin(a)*(6+s%15);c.moveTo(px,py);c.lineTo(px+Math.cos(s)*6,py+Math.sin(s)*6);c.stroke()}})}
 c.globalCompositeOperation='source-over'}
$('cookie').onpointerdown=ev=>{const k=$('cookie'),r=k.getBoundingClientRect(),at=v=>[(v.clientX-r.left)/r.width*360,(v.clientY-r.top)/r.height*360],o={t:bake.tool,c:bake.color,p:[at(ev)]};bake.ops.push(o);k.setPointerCapture(ev.pointerId);drawCookie();if(o.t==='button')return;k.onpointermove=v=>{const p=at(v),l=o.p[o.p.length-1];if(Math.hypot(p[0]-l[0],p[1]-l[1])>(o.t==='sprinkle'?20:4)&&o.p.length<900){o.p.push(p);drawCookie()}};k.onpointerup=k.onpointercancel=()=>{k.onpointermove=null}};
$('baked').onchange=e=>{const{name,value}=e.target;if(name==='cshape')bake.shape=value;if(name==='ctool')bake.tool=value;if(name==='ccolor'){bake.color=value;if(bake.tool==='sprinkle'){bake.tool='line';$('baked').querySelector('[value=line]').checked=true}}drawCookie()};
$('cundo').onclick=()=>{bake.ops.pop();drawCookie()};
const openBakery=()=>{bake.ops=[];$('cerr').textContent='';drawCookie();$('baked').showModal()};
$('chang').onclick=()=>hangPic('cookie',$('cookie').toDataURL('image/png'),$('chang'),$('cerr'));

/* ---------- reindeer run ---------- */
const DEER=DEERPIC;
const deer=new Image();deer.src=svgUri(120,108,DEER);
let run=null;
function play(won){
 const k=$('runway'),c=k.getContext('2d'),W=640,HH=280,G=226,goal=8;let y=0,v=0,obs=[],score=0,next=60,over=false,t0=0,dist=0;k.width=W;k.height=HH;
 $('rtitle').textContent=won?'Catch your gift':'Reindeer run';$('rsay').textContent='Tap, or press Space, to jump.';$('rskip').hidden=!won;$('rund').showModal();k.focus();
 const jump=()=>{if(over){over=false;obs=[];score=0;next=60;y=v=0;$('rsay').textContent='Tap, or press Space, to jump.';return}if(y===0)v=11.6};
 k.onpointerdown=ev=>{ev.preventDefault();jump()};k.onkeydown=ev=>{if(ev.code==='Space'||ev.key==='ArrowUp'){ev.preventDefault();if(!ev.repeat)jump()}};
 const win=()=>{const w=won;$('rund').close();if(w)w();else toast(`Jumped all ${goal}! Well played.`)};
 run={win,stop:false};const me2=run;
 const loop=t=>{if(me2.stop||!$('rund').open)return;const dt=Math.min(2,(t-(t0||t))/16.7);t0=t;
  if(!over){const sp=4.6+score*.22;dist+=sp*dt;y+=v*dt;v-=.62*dt;if(y<=0){y=0;v=0}next-=dt;if(next<=0){obs.push({x:W+30,k:Math.random()<.5,s:.85+Math.random()*.3});next=78+Math.random()*55-score*2}
   for(const o of obs){o.x-=sp*dt;if(!o.hit&&o.x<92){o.hit=1;score++;if(score>=goal){setTimeout(win,350);over=true;me2.stop=true}}if(o.x<176&&o.x>112&&y<30*o.s){over=true;$('rsay').textContent='Bump! Tap to try again.'}}obs=obs.filter(o=>o.x>-40)}
  const sky=c.createLinearGradient(0,0,0,HH);sky.addColorStop(0,'#0a2c24');sky.addColorStop(1,'#2f7560');c.fillStyle=sky;c.fillRect(0,0,W,HH);c.fillStyle='#fdf0cd';c.beginPath();c.arc(540,54,24,0,TAU);c.fill();
  for(let i=0;i<9;i++){const x=((i*90-dist*.3)%810+810)%810-60,h=70+(i*37)%50;c.fillStyle='#174a3d';c.beginPath();c.moveTo(x,G-h);c.lineTo(x+h*.4,G+4);c.lineTo(x-h*.4,G+4);c.fill()}
  c.fillStyle='#e8f1ec';c.fillRect(0,G,W,60);c.fillStyle='#c3d9d6';for(let i=0;i<12;i++)c.fillRect(((i*64-dist)%768+768)%768-60,G+16+(i%3)*11,30,3);
  for(const o of obs){if(o.k){c.fillStyle='#fff';c.beginPath();c.arc(o.x,G-13*o.s,16*o.s,0,TAU);c.fill();c.fillStyle='#b9d0d3';c.beginPath();c.arc(o.x+4,G-9*o.s,11*o.s,0,TAU);c.fill()}else{c.fillStyle='#b3242e';c.fillRect(o.x-15*o.s,G-28*o.s,30*o.s,28*o.s);c.fillStyle='#f1d9a2';c.fillRect(o.x-3,G-28*o.s,6,28*o.s);c.fillRect(o.x-17*o.s,G-31*o.s,34*o.s,7)}}
  c.save();c.translate(144,G-y);c.rotate(y>0?-v*.02:Math.sin(dist*.08)*.05);c.drawImage(deer,-54,-88-(y===0&&!over?Math.abs(Math.sin(dist*.08))*4:0),104,94);c.restore();
  c.fillStyle='#ffe3a6';c.font='24px Rosarivo, Georgia, serif';c.fillText(`${score} of ${goal}`,18,36);requestAnimationFrame(loop)};
 requestAnimationFrame(loop)}
$('rskip').onclick=()=>run?.win();$('rund').addEventListener('close',()=>{if(run)run.stop=true});

/* ---------- the village: houses you can visit ---------- */
const GO={booth:openBooth,bakery:openBakery,post:()=>openWrap('letter'),run:()=>play(),style:()=>$('styled').showModal()};
for(const b of document.querySelectorAll('[data-go]')){const go=()=>{if(!me&&b.dataset.go!=='run')return ask();GO[b.dataset.go]()};b.addEventListener('click',go);if(b.tagName!=='BUTTON')b.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();go()}})}
{const tick=()=>{const n=new Date(),y=n.getMonth()===0&&n.getDate()<8?n.getFullYear():n.getFullYear()+1,d=Math.ceil((new Date(y,0,1)-n)/864e5);$('ny').textContent=d<=0?`Happy ${y}!`:d===1?`${y} starts tomorrow`:d<=31?`${d} days until ${y}`:''};tick();setInterval(tick,60000)}

/* the snow itself: a height map you push around, which slowly fills back in */
const field=(()=>{
 const cv=$('field'),c=cv.getContext('2d'),Q=5;let W=0,H=0,h,base,img,dirty=true,moved=0;
 const fit=()=>{const w=Math.max(20,Math.ceil(cv.clientWidth/Q)),t=Math.max(20,Math.ceil(cv.clientHeight/Q));if(w===W&&t===H)return;W=cv.width=w;H=cv.height=t;img=c.createImageData(W,H);base=new Float32Array(W*H);for(let y=0;y<H;y++)for(let x=0;x<W;x++)base[y*W+x]=Math.sin(x*.045+Math.sin(y*.06)*2)*.9+Math.sin(y*.11+x*.02)*.6+Math.random()*.16;h=base.slice();dirty=true;draw()};
 const draw=()=>{if(!dirty)return;dirty=false;const d=img.data;for(let y=0;y<H;y++)for(let x=0;x<W;x++){const i=y*W+x,v=h[i],l=(v-h[y*W+Math.max(0,x-1)])*1.0+(v-h[Math.max(0,y-1)*W+x])*1.3,k=Math.max(-1,Math.min(1,l*.55)),low=Math.max(0,Math.min(1,(base[i]-v)*.22)),j=i*4,s=k<0?-k:0,g=k>0?k:0;
   d[j]=226-s*62-low*38+g*28;d[j+1]=238-s*44-low*24+g*16;d[j+2]=238-s*30-low*12+g*16;d[j+3]=255}c.putImageData(img,0,0)};
 const plow=(fx,fy,fr)=>{const a=yard.getBoundingClientRect(),X=fx*a.width/Q,Y=fy*a.height/Q,r=Math.max(2,fr/Q);
  for(let y=Math.max(0,Y-r*1.7|0);y<Math.min(H,Y+r*1.7);y++)for(let x=Math.max(0,X-r*1.7|0);x<Math.min(W,X+r*1.7);x++){const q=Math.hypot(x-X,(y-Y)*1.35)/r,i=y*W+x;if(q<1)h[i]=Math.min(h[i],base[i]-3.6*(1-q*q)-.5);else if(q<1.45)h[i]=Math.min(base[i]+1.7,h[i]+.35*(1.45-q))}
  dirty=true;moved=performance.now();if(!raf)raf=requestAnimationFrame(()=>{raf=0;draw()})};
 let raf=0;setInterval(()=>{if(document.hidden||!moved||performance.now()-moved<1500)return;let m=0;for(let i=0;i<h.length;i++){const d=base[i]-h[i];if(d>.02||d<-.02){h[i]+=d*.012;m=1}}if(m){dirty=true;draw()}else moved=0},400);
 const ro=new ResizeObserver(fit);ro.observe(cv);fit();return{plow};
})();
{const away=new IntersectionObserver(l=>document.body.classList.toggle('away',!l[0].isIntersecting),{rootMargin:'0px 0px -35% 0px'});away.observe(stage)}
requestAnimationFrame(frame);

/* ---------- live sync ---------- */
let gifts=[],isHost=false,sig={},timer,busyAt=Date.now(),syncing=false;
async function sync(){
 clearTimeout(timer);if(syncing)return;syncing=true;
 try{
  for(const e of orn.values())if(e.dirty&&!held(e))await save(e);
  const d=await api('sync',{cid,name:me,host:hostKey||undefined});
  if(d.ornaments){
   const seen=new Set();let news;
   for(const s of d.ornaments){seen.add(s.id);const e=orn.get(s.id);
    if(!e){const n={...s,at:0};orn.set(s.id,n);paint(n,!first);if(s.type!=='gone'&&!first)news=SNOW.test(s.type)?`${s.by} ${s.type.startsWith('man')?'made a snowman':'rolled a snowball'}.`:`${s.by} hung a ${label(s.type).toLowerCase()}.`}
    else if(!e.dirty&&s.ver>e.ver&&!held(e)){Object.assign(e,{type:s.type,x:s.x,y:s.y,ver:s.ver});paint(e)}}
   for(const e of orn.values())if(!seen.has(e.id)&&!e.dirty&&Date.now()-e.at>15000&&!held(e)){drop(e);orn.delete(e.id)}
   if(news){$('latest').textContent=news;busyAt=Date.now()}
   first=false;isHost=d.host;gifts=d.gifts;if(d.tree&&d.tree.ver>dress.ver&&!dressing)wear(d.tree);friends(d.friends);drawGifts();applySyncExtras(d);
  }
 }catch{}
 syncing=false;
 if(!document.hidden)timer=setTimeout(sync,Date.now()-busyAt>120000?5000:1800);
}
document.addEventListener('visibilitychange',()=>{if(!document.hidden)sync();else clearTimeout(timer)});
addEventListener('pointerdown',()=>{if(Date.now()-busyAt>120000){busyAt=Date.now();sync()}busyAt=Date.now()},true);
initFeatures({ syncNow: sync, treeCanvas: () => $('tree') });
function friends(f){
 const names=[...new Map(f.map(x=>[x.name.toLowerCase(),x.name])).values()].sort((a,b)=>(b===me)-(a===me)||a.localeCompare(b)),k=JSON.stringify([names,me]);
 if(k===sig.f)return;sig.f=k;
 $('friends').replaceChildren(...names.map(n=>{const l=document.createElement('li');l.style.setProperty('--c',colour(n));l.dataset.i=[...n][0].toUpperCase();l.dataset.n=n;l.textContent=n+(n===me?' (you)':'');return l}));
 if(names.length<2){const l=document.createElement('small');l.textContent='Send the link to your friends and they show up here.';$('friends').append(l)}
}

/* ---------- gifts ---------- */
const PAPER=[['#b3242e','#f1d9a2'],['#f4efe0','#b3242e'],['#2f7d9c','#f4efe0'],['#d9a441','#8f1822'],['#236650','#f1d9a2'],['#8c4a6e','#f4efe0']];
const box=i=>{const[a,b]=PAPER[i%6],h=[78,96,66][i%3],y=134-h;let p='';for(let r=0;r<h/22-1;r++)for(let c=0;c<5;c++)p+=`<circle cx="${20+c*22+(r%2)*10}" cy="${y+20+r*22}" r="3" fill="${b}" opacity=".45"/>`;
 return`<svg viewBox="0 0 138 140" aria-hidden="true"><rect x="12" y="${y}" width="114" height="${h}" fill="${a}"/>${p}<path d="M98 ${y}h28v${h}H98z" fill="#0b2a22" opacity=".16"/><rect x="60" y="${y}" width="18" height="${h}" fill="${b}"/><rect x="6" y="${y-14}" width="126" height="20" rx="2" fill="${a}"/><path d="M6 ${y+2}h126v4H6z" fill="#0b2a22" opacity=".25"/><rect x="60" y="${y-14}" width="18" height="20" fill="${b}"/><path d="M69 ${y-14}c-8-26-42-26-38-8 3 12 26 11 38 8 8-26 42-26 38-8-3 12-26 11-38 8z" fill="${b}"/><path d="M69 ${y-14}c-6-14-24-17-27-9-1 6 15 9 27 9 6-14 24-17 27-9 1 6-15 9-27 9z" fill="#0b2a22" opacity=".2"/><circle cx="69" cy="${y-14}" r="7" fill="${b}"/></svg>`};
const candy=i=>{const[a,b]=PAPER[i%6];return`<svg viewBox="0 0 138 140" aria-hidden="true"><path d="M36 104L6 84l4 20-6 18 32-8zM102 104l30-20-4 20 6 18-32-8z" fill="${a}"/><path d="M36 104L6 84l4 20z" fill="#fff" opacity=".3"/><rect x="30" y="80" width="78" height="50" rx="25" fill="${a}"/><path d="M48 82l-10 44M66 80l-12 50M84 80L72 130M100 84l-12 44" stroke="${b}" stroke-width="7"/><path d="M42 90q26-9 52-2" stroke="#fff" stroke-width="5" stroke-linecap="round" opacity=".6" fill="none"/></svg>`};
const letter=i=>{const[a,b]=PAPER[i%6];return`<svg viewBox="0 0 138 140" aria-hidden="true"><g transform="rotate(-4 69 100)"><rect x="10" y="60" width="118" height="74" rx="4" fill="#f8f3e3"/><path d="M10 64q0-4 4-4h110q4 0 4 4L69 106z" fill="#e9dfc4"/><path d="M10 132l42-38M128 132L86 94" stroke="#d9cdae" stroke-width="2"/><path d="M12 134h114" stroke="${a}" stroke-width="5" stroke-dasharray="10 8"/><circle cx="69" cy="102" r="13" fill="${a==='#f4efe0'?b:a}"/><path d="M69 109c-9-6-8-13-3-13q2 0 3 3 1-3 3-3c5 0 6 7-3 13z" fill="#fff" opacity=".85"/></g></svg>`};
const wrapOf=(g,i)=>(g.kind==='letter'?letter:g.kind==='candy'?candy:box)(g.paper??i);
const day=t=>new Date(t).toLocaleDateString(undefined,{day:'numeric',month:'long'});
const mine=g=>g.name.trim().toLowerCase()===me.trim().toLowerCase();
function drawGifts(){
 const k=JSON.stringify([gifts,me,isHost]);if(k===sig.g)return;sig.g=k;
 gifts.sort((a,b)=>a.id<b.id?-1:1);
 $('gifts').replaceChildren(...gifts.map((g,i)=>{const b=document.createElement('button');b.type='button';b.className='gift'+(mine(g)?' mine':'');b.innerHTML=wrapOf(g,i)+'<span></span>';b.lastChild.textContent=g.name;b.classList.toggle('later',g.openAt>Date.now());b.title=g.openAt>Date.now()?`Opens ${day(g.openAt)}`:'';b.setAttribute('aria-label',`${g.kind==='letter'?'Letter':g.kind==='candy'?'Candy':'Gift'} for ${g.name}`);b.onclick=()=>openGift(g,b);return b}));
 $('gline').textContent=!gifts.length?'Nothing under the tree yet. Press Wrap a gift to leave one for a friend.':gifts.some(mine)?"There's one with your name on it.":'Tap the box with your name to open it.';
 $('chips').replaceChildren(...[...new Map(gifts.map(g=>[g.name.toLowerCase(),g])).values()].map(g=>{const b=document.createElement('button');b.type='button';b.className='chip';b.textContent=g.name;b.onclick=()=>{$('jname').value=g.name;$('jform').requestSubmit()};return b}));
}
let opening;
async function openGift(g,el){
 if(!me)return ask();
 try{const r=await api('gift/open',{id:g.id,name:me});
  if(r.needWord){opening=g;$('ch').textContent=`For ${g.name}`;$('wform').hidden=false;$('cbody').hidden=true;$('word').value='';$('werr').textContent='';$('card').showModal()}
  else if(r.wait)toast(`No peeking until ${day(r.wait)}.`);
  else if(r.error){el.classList.remove('no');void el.offsetWidth;el.classList.add('no');toast(r.error)}
  else got(g,r)}catch{toast("That gift didn't open. Check your connection and try again.")}
}
const got=(g,r)=>{if(r.game){if($('card').open)$('card').close();play(()=>reveal(g,r))}else reveal(g,r)};
function reveal(g,r){$('card').className=r.kind||'box';$('ch').textContent=`For ${g.name}`;$('wform').hidden=true;$('cbody').hidden=false;$('cimg').parentElement.hidden=!r.photo;if(r.photo){$('cimg').src=r.photo;$('cimg').alt=`Photo for ${g.name}`}else $('cimg').removeAttribute('src');$('cnote').textContent=r.note;$('cfrom').textContent=r.from?'— '+r.from:'';if(!$('card').open)$('card').showModal()}
$('wform').onsubmit=async e=>{e.preventDefault();try{const r=await api('gift/open',{id:opening.id,name:me,word:$('word').value});r.error||r.needWord?$('werr').textContent=r.error||'Type the secret word.':got(opening,r)}catch{$('werr').textContent="That didn't go through. Try again."}};

/* wrapping: anyone can, and this browser keeps the key to the ones it wrapped */
let cur,photo='',curFrom='';
let owned={};try{owned=JSON.parse(store.get('tree-gifts')||'{}')}catch{}
const picked=(n,v)=>{const q=$('gform').querySelectorAll(`[name=${n}]`);if(v===undefined)return[...q].find(i=>i.checked)?.value;for(const i of q)i.checked=i.value===String(v)};
const secret=()=>{const w=['holly','cocoa','sleigh','robin','candle','mitten','ginger','clove','tinsel','pinecone','snowdrop','bramble'],n=crypto.getRandomValues(new Uint16Array(3));return`${w[n[0]%12]}-${w[n[1]%12]}-${10+n[2]%90}`};
const wordNote=()=>{$('gwn').textContent=$('gword').value.trim()?'Only someone with this word can open it. Send it to them yourself.':'Without a word, anyone who types their name can open this.'};
$('gword').oninput=wordNote;
const fill=(g,kind)=>{cur=g?.id||uid();curFrom=g?.from||'';photo=g?.photo||'';$('gname').value=g?.name||'';$('gnote').value=g?.note||'';$('gword').value=g?g.word||'':secret();wordNote();$('gphoto').value='';$('gphs').textContent=photo?'One is already attached. Choose a file to replace it':'';$('gdel').hidden=!g;$('gerr').textContent='';picked('gkind',g?.kind||kind||'box');picked('gpaper',g?.paper??Math.floor(Math.random()*6));$('ggame').checked=!!g?.game;$('gwhen').value=g?.openAt?new Date(g.openAt-new Date(g.openAt).getTimezoneOffset()*6e4).toISOString().slice(0,10):''};
const list=()=>{const l=gifts.filter(g=>isHost||owned[g.id]);$('wrapped').replaceChildren(...(l.length?[null,...l]:[]).map(g=>{const b=document.createElement('button');b.type='button';b.className='chip';b.textContent=g?`Edit ${g.name}'s`:'New gift';b.onclick=async()=>{if(!g)return fill();try{const r=await api('gift/open',{id:g.id,host:hostKey||undefined,owner:owned[g.id],name:''});r.error?$('gerr').textContent=r.error:fill({...r,id:g.id})}catch{$('gerr').textContent="That gift didn't load. Try again."}};return b}))};
const openWrap=kind=>{if(!me)return ask();fill(null,kind);list();$('people').replaceChildren(...[...new Set([...document.querySelectorAll('#friends li')].map(l=>l.dataset.n).concat([...orn.values()].map(e=>e.by)).filter(n=>n&&n!==me))].slice(0,30).map(n=>{const o=document.createElement('option');o.value=n;return o}));$('wrapd').showModal()};
$('wrapbtn').onclick=()=>openWrap('box');
{const P=$('papers');P.append(...PAPER.map(([a,b],i)=>{const l=document.createElement('label');l.style.setProperty('--c',`repeating-linear-gradient(45deg,${a} 0 9px,${b} 9px 12px)`);l.innerHTML=`<input type="radio" name="gpaper" value="${i}" aria-label="Paper ${i+1}">`;return l}))}
$('gphoto').onchange=async()=>{const f=$('gphoto').files[0];if(!f)return;$('gerr').textContent='';$('gsave').disabled=true;
 try{const im=await createImageBitmap(f,{imageOrientation:'from-image'}),s=Math.min(1,1100/Math.max(im.width,im.height)),c=document.createElement('canvas');c.width=im.width*s;c.height=im.height*s;c.getContext('2d').drawImage(im,0,0,c.width,c.height);photo=c.toDataURL('image/jpeg',.82);$('gphs').textContent='Attached'}
 catch{$('gerr').textContent="That file can't be read as a photo. Try a JPG or PNG."}$('gsave').disabled=false};
const sendGift=async extra=>{$('gsave').disabled=true;try{const r=await api('gift/save',{id:cur,host:hostKey||undefined,owner:owned[cur]||(owned[cur]=uid()+uid()),kind:picked('gkind'),paper:+picked('gpaper'),game:$('ggame').checked,openAt:$('gwhen').value?+new Date($('gwhen').value+'T00:00'):0,name:$('gname').value,note:$('gnote').value,word:$('gword').value,from:curFrom||me,photo,...extra});
 if(r.error)$('gerr').textContent=r.error;else{const n=$('gname').value.trim(),word=$('gword').value.trim();store.set('tree-gifts',JSON.stringify(owned));await sync();fill();list();$('gerr').textContent='';$('wrapd').close();if(extra||!word)toast(extra?`${n}'s gift is gone.`:`${n}'s gift is under the tree.`);else{$('sent').textContent=`${n}, there's something for you under our Christmas tree! ${SANDBOX?'':location.origin+' '}Join as “${n}” and open it with the secret word: ${word}`;$('sendd').showModal()}}}
 catch{$('gerr').textContent="That didn't save. Check your connection and try again."}$('gsave').disabled=false};
$('gform').onsubmit=e=>{e.preventDefault();sendGift()};$('gdel').onclick=()=>sendGift({remove:true});

const canShare=!SANDBOX&&!!navigator.share&&matchMedia('(pointer:coarse)').matches;$('sendgo').textContent=canShare?'Send it':'Copy message';
$('sendgo').onclick=async()=>{try{if(canShare)await navigator.share({text:$('sent').textContent});else{await navigator.clipboard.writeText($('sent').textContent);$('sendgo').textContent='Copied';setTimeout(()=>$('sendgo').textContent='Copy message',2000)}}catch(x){if(x.name!=='AbortError'){const g=getSelection();g.selectAllChildren($('sent'))}}};

/* names */
const ask=()=>{$('jname').value=me;if(!$('join').open)$('join').showModal()};
$('jform').onsubmit=e=>{e.preventDefault();const n=$('jname').value.replace(/\s+/g,' ').trim();if(!n)return;me=n;store.set('tree-name',n);$('join').close();sync()};
$('rename').onclick=ask;
for(const b of document.querySelectorAll('[data-close]'))b.addEventListener('click',()=>b.closest('dialog').close());
if(DEMO){const p=document.createElement('p');p.id='note';p.textContent='Preview with sample friends and gifts. Nothing here is shared yet.';$('ghead').after(p)}
sync();if(!me)ask();
}
