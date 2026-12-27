/* cloth.js: hand-drawn motifs and touchable materials. A fabric is {m: material, p: pattern, a: colour, b: pattern colour, z: pattern size 1-3}. */
const PI=Math.PI,r=n=>Math.round(n*10)/10;
const mix=(a,b,t)=>'#'+[1,3,5].map(i=>Math.round(parseInt(a.substr(i,2),16)*(1-t)+parseInt(b.substr(i,2),16)*t).toString(16).padStart(2,'0')).join('');
const dk=(c,t=.25)=>mix(c,'#3a1a1e',t),lt=(c,t=.4)=>mix(c,'#fffaf0',t);
let seed=7;const rnd=()=>(seed=(seed*16807)%2147483647)/2147483647;
const ci=(x,y,q)=>`M${r(x-q)} ${r(y)}a${q} ${q} 0 1 0 ${2*q} 0a${q} ${q} 0 1 0 ${-2*q} 0Z`;
const starP=(n,a,b)=>'M'+Array.from({length:n*2},(_,i)=>{const q=i%2?b:a,t=i*PI/n-PI/2;return r(q*Math.cos(t))+' '+r(q*Math.sin(t))}).join('L')+'Z';
const ring=(n,q,s,o=0)=>Array.from({length:n},(_,i)=>ci(q*Math.sin(i*2*PI/n+o),-q*Math.cos(i*2*PI/n+o),s)).join('');

/* ---------- motifs: lists of [path, colour role] in a 20 unit box; roles b base, d dark, l light, or a colour ---------- */
const MO={
heart:[['M0 8.5C-13 0-9.500-9-4.500-8.500-1.500-8 0-5 0-4 0-5 1.500-8 4.500-8.500 9.500-9 13 0 0 8.500Z','b']],
star:[[starP(5,10,4.6),'b']],
flower:[[ring(5,5.4,4.2),'b'],[ci(0,0,3),'l'],[ci(0,0,1.4),'d']],
rose:[[ci(0,0,8.5),'b'],['M-6 2C-6-7 6-7 6 0 6 6-3 6-3 0-3-4 3-3 2 0','sd'],['M-8 4Q0 11 8 3','sl']],
moon:[['M3-9.500A9.500 9.500 0 1 0 9 4 8 8 0 0 1 3-9.500Z','b']],
sun:[[starP(12,10,6.4),'b'],[ci(0,0,5),'l']],
gem:[['M-9-2-5-8H5L9-2 0 9Z','b'],['M-9-2H9L0 9Z','d'],['M-3-2 0-8 3-2 0 9Z','l']],
butterfly:[['M0 0C-3-11-11-9-9-2-8 1-4 1 0 0-4 2-7 7-3 8-1 8 0 4 0 0ZM0 0C3-11 11-9 9-2 8 1 4 1 0 0 4 2 7 7 3 8 1 8 0 4 0 0Z','b'],[ci(-5.5,-4,1.7)+ci(5.5,-4,1.7),'l'],['M0-5V6','sd']],
bow:[['M-1 1-6 9-2 8 0 3 2 8 6 9 1 1Z','d'],['M0 0C-4-8-10-7-10-1S-4 5 0 0C4-8 10-7 10-1S4 5 0 0Z','b'],[ci(0,-.5,2.5),'l']],
sparkle:[['M0-10Q1.500-1.500 10 0 1.500 1.500 0 10-1.500 1.500-10 0-1.500-1.500 0-10Z','b']],
leaf:[['M-8 7C-9-6 2-9 9-8 9 3 3 9-8 7Z','b'],['M-8 7 5-4','sl']],
berry:[['M-8-3C-7-8 7-8 8-3 8 3 3 9 0 9S-8 3-8-3Z','b'],['M-6-6 0-9 6-6 2-4 0-1-2-4Z','#5c8a4e'],[ci(-4,1,.8)+ci(0,4,.8)+ci(4,1,.8),'l']],
cloud:[['M-7 6A4 4 0 0 1-6-2 6 6 0 0 1 5-3 4.500 4.500 0 0 1 6 6Z','b']],
rainbow:[['M-9 6A9 9 0 0 1 9 6H6A6 6 0 0 0-6 6Z','b'],['M-6 6A6 6 0 0 1 6 6H3A3 3 0 0 0-3 6Z','l'],['M-3 6A3 3 0 0 1 3 6Z','d']],
button:[[ci(0,0,8),'d'],[ci(0,-.4,7),'b'],[ci(-2,-2,1.1)+ci(2,-2,1.1)+ci(-2,2,1.1)+ci(2,2,1.1),'#3a1a1e']],
crown:[['M-9 6-9-5-4 0 0-8 4 0 9-5 9 6Z','b'],[ci(0,3,1.4)+ci(-5,3,1.1)+ci(5,3,1.1),'l']],
pearl:[[ci(0,0,6),'b'],[ci(-2,-2,2),'l']],
shell:[['M0 8C-12 2-9-8 0-8S12 2 0 8Z','b'],['M0 7V-7M0 7-5-5M0 7 5-5','sd']],
flake:[['M0-9V9M-8-4.500 8 4.500M-8 4.500 8-4.500M-2-7 0-5 2-7M-2 7 0 5 2 7','sb']],
drop:[['M0-9C6-1 7 2 6 5 4 9-4 9-6 5-7 2-6-1 0-9Z','b'],['M-3 3Q-3 6 0 6','sl']],
mushroom:[['M-3 0H3L4 8H-4Z','l'],['M-9 1C-9-10 9-10 9 1Z','b'],[ci(-4,-3,1.5)+ci(3,-5,1.5)+ci(5,-1,1),'l']],
bird:[['M-9-3C-5-6-2-6 0-2L9-6C8 3 4 7-2 6-6 5-6 1-6-1Z','b'],['M-1 0Q3-1 5-3 4 3 0 3Z','d'],[ci(-5,-2.6,.8),'#3a1a1e']],
fish:[['M-9 0C-5-7 3-6 5 0L10-5V5L5 0C3 6-5 7-9 0Z','b'],[ci(-5,-1,1),'#3a1a1e'],['M-1-4Q1 0-1 4','sl']],
wheat:[['M0 9V-3M0 5-4 1M0 5 4 1','sb'],[`M0-9Q3-6 0-3-3-6 0-9ZM0-3Q-6-3-5-7 0-7 0-3ZM0-3Q6-3 5-7 0-7 0-3ZM0 1Q-6 1-5-3 0-3 0 1ZM0 1Q6 1 5-3 0-3 0 1Z`,'b']],
crystal:[['M-3 9-8 2-5-5-1 1ZM3 9 8 0 5-4 1 1Z','d'],['M0 9-4 3-3-6 0-10 3-6 4 3Z','b'],['M0 9V-10L-3-6-4 3Z','l']],
lotus:[['M0 6C-12 6-10-2-9-3-5-3-2 1 0 6 2 1 5-3 9-3 10-2 12 6 0 6Z','d'],['M0 6C-7 0-4-7 0-9 4-7 7 0 0 6Z','b']]};
const role=(k,c)=>({b:c,d:dk(c,.3),l:lt(c,.62)}[k]||k);
/* a sewn-on felt motif as SVG */
const G=(k,x,y,s,c,a=0,sew=0)=>{const d=MO[k];return`<g transform="translate(${r(x)} ${r(y)}) rotate(${a}) scale(${r(s*10)/10})">${sew?`<g transform="translate(.7 1.1)" opacity=".28">${d.filter(p=>p[1][0]!='s').slice(0,2).map(p=>`<path d="${p[0]}" fill="#3a1a1e"/>`).join('')}</g>`:''}${d.map(([p,q])=>q[0]=='s'&&q.length==2?`<path d="${p}" fill="none" stroke="${role(q[1],c)}" stroke-width="1.500" stroke-linecap="round"/>`:`<path d="${p}" fill="${role(q,c)}"/>`).join('')}${sew?`<path d="${d.find(p=>p[1]=='b'||p[1]=='sb')[0]}" fill="none" stroke="${lt(c,.75)}" stroke-width=".7" stroke-dasharray="1.700 1.500" transform="scale(.84)"/>`:''}</g>`};

/* ---------- materials: each makes a 256px seamless map of light (+) and shade (-) ---------- */
const N=256,cv=()=>{const c=document.createElement('canvas');c.width=c.height=N;return c};
const lat=n=>Float32Array.from({length:n*n},()=>rnd()*2-1);
const soft=(n,l=lat(n))=>(x,y)=>{const u=x/N*n,v=y/N*n,i=u|0,j=v|0,f=u-i,g=v-j,s=t=>t*t*(3-2*t),a=(i,j)=>l[(j%n)*n+i%n],p=s(f),q=s(g);return(a(i,j)*(1-p)+a(i+1,j)*p)*(1-q)+(a(i,j+1)*(1-p)+a(i+1,j+1)*p)*q};
const per=fn=>{const o=new Float32Array(N*N);for(let y=0;y<N;y++)for(let x=0;x<N;x++)o[y*N+x]=fn(x,y);return o};
const wrap=(g,x,y,q,fn)=>{for(const i of[-N,0,N])for(const j of[-N,0,N])if(x+i>-q&&x+i<N+q&&y+j>-q&&y+j<N+q){g.save();g.translate(x+i,y+j);fn();g.restore()}};
const gray=fn=>{const c=cv(),g=c.getContext('2d');g.fillStyle='#808080';g.fillRect(0,0,N,N);fn(g);const d=g.getImageData(0,0,N,N).data;return Float32Array.from({length:N*N},(_,i)=>(d[i*4]-128)/128)};
const weave=(k,s,slub)=>{const a=soft(16),row=lat(N);return per((x,y)=>{const i=x/k|0,j=y/k|0,u=(x%k)/k,v=(y%k)/k,o=(i+j)%2,t=o?u:v;return s*(Math.sin((o?v:u)*PI)*.9-.55-(Math.abs(t-.5)>.42?.5:0))+slub*(row[o?j:i+90]*.6+a(x,y)*.5)})};
const hairs=(n,len,w,al,dir)=>gray(g=>{g.lineCap='round';for(let i=0;i<n;i++){const x=rnd()*N,y=rnd()*N,a=dir==null?rnd()*PI*2:dir+(rnd()-.5)*1.1,l=len*(.5+rnd()),b=(rnd()-.5)*l*.7,q=rnd();g.lineWidth=w*(.6+rnd());g.strokeStyle=q>.5?`rgba(255,255,255,${al*rnd()})`:`rgba(0,0,0,${al*rnd()})`;wrap(g,x,y,len*2,()=>{g.rotate(a);g.beginPath();g.moveTo(0,0);g.quadraticCurveTo(l/2,b,l,0);g.stroke()})}});
const add=(...m)=>m[0].map((v,i)=>m.reduce((s,q)=>s+q[i],0));
const MAT={
cotton:['cotton',()=>weave(4,.13,.05)],
linen:['linen',()=>weave(8,.26,.2)],
felt:['felt',()=>{const a=soft(12),b=soft(48);return add(hairs(3800,17,1.1,.34),per((x,y)=>a(x,y)*.08+b(x,y)*.09))}],
velvet:['velvet',()=>{const a=soft(5),b=soft(64),c=soft(9);return add(hairs(2600,6,1,.25,1.5),per((x,y)=>a(x,y)*.13+c(x,y)*.08+b(x,y)*.09-.05))}],
satin:['satin',()=>{const a=soft(4),b=soft(7);return per((x,y)=>{const t=Math.sin((x+y)/N*2*PI+a(x,y)*2.1+b(x,y)*.5);return Math.sign(t)*Math.abs(t)**1.6*(t>0?.34:.14)+(y%2?.02:-.02)})}],
wool:['wool',()=>{const f=hairs(1200,9,.8,.2),q=N/12,h=N/16;return add(f,per((x,y)=>{const u=(x%q)/q,m=u<.5?u*2:2-u*2,v=((y+m*h*.9)%h)/h,e=Math.min(m,1-m)*2;return .5*Math.sin(v*PI)*(.4+.6*Math.min(1,e*2))-.36+(m<.12?-.2:0)+.07*Math.sin(v*18+m*7)}))}],
fur:['fur',()=>add(hairs(2600,34,2,.3,1.45),hairs(1200,24,1.3,.4,1.6))],
glitter:['glitter',()=>gray(g=>{for(let i=0;i<5200;i++){const x=rnd()*N,y=rnd()*N,q=1.3+rnd()*2.6,v=rnd()**1.1*255|0;g.fillStyle=`rgb(${v},${v},${v})`;wrap(g,x,y,5,()=>{g.rotate(rnd()*6);g.fillRect(-q/2,-q/2,q,q*.8)})}}),g=>{const c=['#fff','#fff','#ffd9ec','#d2f4ff','#fff0b8','#e4d6ff'];for(let i=0;i<620;i++){const x=rnd()*N,y=rnd()*N,q=1+rnd()*2.6;g.globalAlpha=.45+rnd()*.55;g.fillStyle=c[i%6];g.save();g.translate(x,y);g.rotate(rnd()*6);g.fillRect(-q/2,-q/2,q,q);g.restore();if(i%34==0){g.globalAlpha=.95;g.fillRect(x-6,y-.6,12,1.2);g.fillRect(x-.6,y-6,1.2,12)}}g.globalAlpha=1}],
sequins:['sequins',()=>gray(g=>{const s=N/12;for(let j=0;j<17;j++)for(let i=0;i<13;i++){const x=(i+(j%2)/2)*s,y=j*16+2,h=rnd();for(const yy of j==16?[y-N,y]:[y]){const G=g.createRadialGradient(x-3,yy-4,1,x,yy,s*.62);const l=130+h*110|0;G.addColorStop(0,'#fff');G.addColorStop(.35,`rgb(${l},${l},${l})`);G.addColorStop(.9,`rgb(${l-55},${l-55},${l-55})`);G.addColorStop(1,'#1c1c1c');g.fillStyle=G;g.beginPath();g.arc(x,yy,s*.62,0,7);g.fill();g.fillStyle='#444';g.beginPath();g.arc(x,yy-6,1.3,0,7);g.fill()}}})],
lace:['lace',()=>gray(g=>{g.fillStyle='#4e4e4e';g.fillRect(0,0,N,N);g.strokeStyle='#b4b4b4';g.lineWidth=1.3;for(let i=-N;i<N*2;i+=8){g.beginPath();g.moveTo(i,0);g.lineTo(i+N,N);g.moveTo(i,N);g.lineTo(i+N,0);g.stroke()}for(const[x,y]of[[64,64],[192,192],[192,64],[64,192]]){const big=x==y;wrap(g,x,y,60,()=>{g.strokeStyle='#fff';g.fillStyle='#e6e6e6';for(let i=0;i<8;i++){g.rotate(PI/4);g.lineWidth=2.4;g.beginPath();g.ellipse(0,big?-26:-15,big?9:5,big?17:9,0,0,7);g.fill();g.stroke();g.fillStyle='#777';g.beginPath();g.ellipse(0,big?-26:-15,big?3.5:2,big?9:4,0,0,7);g.fill();g.fillStyle='#e6e6e6'}g.beginPath();g.arc(0,0,big?9:6,0,7);g.fill();g.stroke()})}})],
tulle:['tulle',()=>per((x,y)=>{const a=Math.abs(Math.sin((x+y)*PI/12.8/1)),b=Math.abs(Math.sin((x-y)*PI/12.8));return a<.25||b<.25?.32:-.05}),null,.6],
cord:['corduroy',()=>add(per(x=>{const u=(x%16)/16;return Math.sin(u*PI)*.52-.36}),hairs(1500,7,1,.2,1.57))],
denim:['denim',()=>{const n=lat(N);return per((x,y)=>{const t=((x+y*2)%8)/8;return(t<.38?.32:-.12)*(.7+.5*n[(y*N+x)%n.length])+.1*n[(y*131+x*7)%n.length]})}],
quilt:['quilt',()=>{const w=weave(4,.07,.03);return add(w,per((x,y)=>{const u=((x+y)%64)/64,v=((x-y+N)%64)/64,h=Math.sin(u*PI)*Math.sin(v*PI);const e=Math.min(u,1-u,v,1-v);return h**.6*.55-.33+(e<.03&&(x>>2)%3?-.18:0)}))}],
gold:['foil',()=>{const a=soft(9),b=soft(23);return per((x,y)=>{const t=a(x,y)*1.5+b(x,y)*.9,e=Math.abs(Math.sin(t*5));return e*.85-.42+(e>.94?.4:0)})}],
beads:['beads',()=>gray(g=>{g.fillStyle='#3c3c3c';g.fillRect(0,0,N,N);for(let y=0;y<16;y++)for(let x=0;x<16;x++){const X=x*16+8,Y=y*16+8,G=g.createRadialGradient(X-3,Y-3,1,X,Y,8);G.addColorStop(0,'#fff');G.addColorStop(.3,'#b8b8b8');G.addColorStop(.85,'#686868');G.addColorStop(1,'#303030');g.fillStyle=G;g.beginPath();g.arc(X,Y,7.8,0,7);g.fill()}})],
feather:['feathers',()=>gray(g=>{for(let j=0;j<11;j++)for(let i=0;i<8;i++){const x=(i+(j%2)/2)*32,y=(j-1)*25.6;wrap(g,x,y,48,()=>{const G=g.createLinearGradient(0,0,0,44);G.addColorStop(0,'#555');G.addColorStop(1,'#d8d8d8');g.fillStyle=G;g.beginPath();g.ellipse(0,20,17,25,0,0,7);g.fill();g.lineWidth=1;for(let k=-7;k<8;k++){g.strokeStyle=k%2?'#fff8':'#0004';g.beginPath();g.moveTo(0,6+k);g.quadraticCurveTo(k*1.5,24,k*2.3,40-Math.abs(k));g.stroke()}g.strokeStyle='#fff';g.beginPath();g.moveTo(0,-4);g.lineTo(0,42);g.stroke()})}})],
wood:['wood',()=>{const a=soft(6),b=soft(40);return per((x,y)=>{const t=Math.sin(x/N*2*PI*9+a(x,(y>>1))*4.4);return t*.13+b(x,y>>3)*.13+(x%128<2?-.4:0)})}],
yarn:['yarn',()=>per((x,y)=>{const u=(x%16)/16,v=((y+x*1.0)%16)/16;return Math.sin(u*PI)*.4-.25+Math.sin(v*2*PI)*.12})]
};
const DRESSM=['felt','cotton','linen','velvet','satin','wool','fur','glitter','sequins','lace','tulle','cord','denim','quilt','gold','beads','feather'];

/* ---------- patterns ---------- */
const PAT={plain:'plain',dots:'dots',stripes:'stripes',candy:'candy',check:'check',tartan:'tartan',zig:'zigzag',scales:'scales',damask:'royal',fade:'fade',
 ...Object.fromEntries(['rose','flower','heart','star','moon','sun','butterfly','bow','leaf','berry','shell','flake','crown','bird','fish','mushroom','cloud','crystal','wheat','lotus'].map(k=>[k,k]))};
function print(g,f){
 const n=[8,4,2][(f.z||2)-1],s=N/n,b=f.b,each=fn=>{for(let j=0;j<n;j++)for(let i=0;i<n;i++)fn((i+(j%2?.75:.25))*s,(j+.5)*s,i+j)};
 g.fillStyle=g.strokeStyle=b;
 if(f.p=='dots')each((x,y)=>wrap(g,x,y,s,()=>{g.beginPath();g.arc(0,0,s*.2,0,7);g.fill()}));
 else if(f.p=='stripes')for(let i=0;i<n;i++){g.fillRect(i*s,0,s*.46,N);g.globalAlpha=.5;g.fillRect(i*s+s*.6,0,s*.06,N);g.globalAlpha=1}
 else if(f.p=='candy'){g.lineWidth=s*.34;for(let i=-n;i<n*2;i++){g.beginPath();g.moveTo(i*s,-9);g.lineTo(i*s+N+18,N+9);g.stroke()}}
 else if(f.p=='check'){g.globalAlpha=.5;for(let i=0;i<n;i++){g.fillRect(i*s,0,s/2,N);g.fillRect(0,i*s,N,s/2)}g.globalAlpha=1}
 else if(f.p=='tartan'){for(let i=0;i<n;i++)for(const[o,w,a,c]of[[0,.4,.5,b],[.17,.06,.9,lt(b,.7)],[.6,.08,.7,dk(b,.4)],[.74,.04,.8,b]]){g.globalAlpha=a;g.fillStyle=c;g.fillRect((i+o)*s,0,w*s,N);g.fillRect(0,(i+o)*s,N,w*s)}g.globalAlpha=1}
 else if(f.p=='zig'){g.lineWidth=s*.24;for(let j=-1;j<=n;j++){g.beginPath();for(let i=-1;i<=n*2+1;i++)g.lineTo(i*s/2,(j+(i%2?.3:.7))*s);g.stroke()}}
 else if(f.p=='scales'){g.lineWidth=s*.08;for(let j=-1;j<=n*2;j++)for(let i=-1;i<=n;i++){g.beginPath();g.arc((i+(j%2?.5:0))*s,j*s/2,s*.48,0,PI);g.stroke()}}
 else if(f.p=='damask')each((x,y)=>wrap(g,x,y,s,()=>{g.scale(s/24,s/24);g.fill(new Path2D('M0-11C4-7 4-4 0-1-4-4-4-7 0-11ZM0 11C3 7 3 4 0 2-3 4-3 7 0 11ZM-1 0C-5-5-11-3-9 2-8 5-4 4-5 1-6 5-2 6-1 0ZM1 0C5-5 11-3 9 2 8 5 4 4 5 1 6 5 2 6 1 0Z'))}));
 else if(MO[f.p])each((x,y,i)=>wrap(g,x,y,s,()=>{g.rotate((i%3-1)*.22);g.scale(s/29,s/29);g.shadowColor='#3a1a1e66';g.shadowBlur=2;g.shadowOffsetY=2;for(const[d,q]of MO[f.p]){const p=new Path2D(d);if(q[0]=='s'&&q.length==2){g.strokeStyle=role(q[1],b);g.lineWidth=1.8;g.lineCap='round';g.stroke(p)}else{g.fillStyle=role(q,b);g.fill(p)}g.shadowColor='transparent'}}))}

/* ---------- swatches: one shared pattern per fabric ---------- */
const DEFS={},maps={},vault=document.createElementNS('http://www.w3.org/2000/svg','svg');vault.setAttribute('style','position:absolute;width:0;height:0');vault.setAttribute('aria-hidden','true');document.body.append(vault);
const put=(id,s)=>{if(!DEFS[id]){DEFS[id]=s;const h=document.createElementNS('http://www.w3.org/2000/svg','defs');h.innerHTML=s;vault.append(h)}return`url(#${id})`};
const urls={};
function cloth(f){
 const k=[f.m,f.p,f.a,MO[f.p]||f.p!='plain'?f.b:'',f.p=='plain'?'':f.z].join('_').replace(/[^\w]/g,'');
 if(urls[k])return urls[k];
 const m=MAT[f.m]||MAT.cotton,s=maps[f.m]||(seed=7,maps[f.m]=m[1]()),c=cv(),g=c.getContext('2d',{willReadFrequently:true});
 g.fillStyle=mix(f.a,'#a08c78',.05);g.fillRect(0,0,N,N);if(f.p!='plain'&&f.p!='fade')print(g,f);
 const dark=1-(parseInt(f.a.substr(1,2),16)+parseInt(f.a.substr(3,2),16)+parseInt(f.a.substr(5,2),16))/765;const I=g.getImageData(0,0,N,N),d=I.data,al=m[3];
 for(let i=0;i<N*N;i++){const v=s[i],o=i*4;if(v<0){const t=Math.max(.2,1+v*(.62+.38*dark));d[o]*=t;d[o+1]*=t*(1+v*.06);d[o+2]*=t}else{const t=Math.min(.92,v);d[o]+=(255-d[o])*t;d[o+1]+=(252-d[o+1])*t;d[o+2]+=(244-d[o+2])*t}if(al)d[o+3]=v>.2?235:al*255}
 g.putImageData(I,0,0);if(m[2]){seed=11;m[2](g)}
 return urls[k]=al?c.toDataURL('image/png'):c.toDataURL('image/jpeg',.86)}
let vatn=0;
const fill=f=>{const u=cloth(f),id='t'+Object.keys(urls).indexOf(Object.keys(urls).find(k=>urls[k]===u));return put(id,`<pattern id="${id}" width="110" height="110" patternUnits="userSpaceOnUse"><image href="${u}" width="110.500" height="110.500" preserveAspectRatio="none"/></pattern>`)};
const fab=(m='cotton',a='#f6efe2',p='plain',b='#c9727f',z=2)=>({m,p,a,b,z});
/* soft light and shadow used on every piece */
const grad=(id,x2,y2,st)=>put(id,`<linearGradient id="${id}" x2="${x2}" y2="${y2}">${st.map(([o,c,a])=>`<stop offset="${o}" stop-color="${c}" stop-opacity="${a}"/>`).join('')}</linearGradient>`);
const SK='#3a1220',shSide=grad('shS',1,0,[[0,SK,.3],[.22,'#fff',.1],[.42,'#fff',.2],[.7,SK,.03],[1,SK,.36]]),shSkin=grad('shK',1,0,[[0,SK,.24],[.3,'#fff',.05],[.6,'#fff',.05],[1,SK,.24]]),shDown=grad('shD',0,1,[[0,'#fff',.16],[.6,SK,0],[1,SK,.24]]);
const fadeTo=c=>grad('fd'+c.slice(1),0,1,[[.1,c,0],[1,c,1]]);
/* one sewn piece: soft drop shadow, cloth, light, worn edge */
const sewn=(d,f,o={})=>`${o.flat?'':`<path d="${d}" fill="${SK}" opacity=".2" transform="translate(2 4)"/>`}<path d="${d}" fill="${fill(f)}"/>${f.p=='fade'?`<path d="${d}" fill="${fadeTo(f.b)}"/>`:''}<path d="${d}" fill="${o.sh||shSide}" stroke="${dk(f.a,.45)}" stroke-width="1.300" stroke-opacity=".55" stroke-linejoin="round"/>`;
const stitch=(d,c,w=1.6)=>`<path d="${d}" fill="none" stroke="${SK}" stroke-opacity=".3" stroke-width="${w}" stroke-dasharray="6 4.500" stroke-linecap="round" transform="translate(.6 1)"/><path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" stroke-dasharray="6 4.500" stroke-linecap="round"/>`;
