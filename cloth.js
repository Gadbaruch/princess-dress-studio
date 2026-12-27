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

/* ---------- materials: each is modelled as a little landscape of threads, stitches or beads, then lit from the top left.
   A map is 512px and seamless: v light (+) and shade (-), pale (thread of another colour), hue (warm/cool fibres),
   cell (for knit, beads and sequins: which stitch a pixel belongs to, so patterns are built from whole stitches) ---------- */
const N=512,U=256,cv=(n=N)=>{const c=document.createElement('canvas');c.width=c.height=n;return c};
const lat=n=>Float32Array.from({length:n*n},()=>rnd()*2-1),sm=t=>t*t*(3-2*t),cl=(x,a=0,b=1)=>x<a?a:x>b?b:x;
/* smooth noise with n by m cells across the tile */
const soft=(n,m=n)=>{const l=Float32Array.from({length:n*m},()=>rnd()*2-1);return(x,y)=>{const u=(x+N*4)%N/N*n,v=(y+N*4)%N/N*m,i=u|0,j=v|0,p=sm(u-i),q=sm(v-j),a=l[j%m*n+i%n],b=l[j%m*n+(i+1)%n],c=l[(j+1)%m*n+i%n],d=l[(j+1)%m*n+(i+1)%n];return(a+(b-a)*p)*(1-q)+(c+(d-c)*p)*q}};
const per=fn=>{const o=new Float32Array(N*N);for(let y=0;y<N;y++)for(let x=0;x<N;x++)o[y*N+x]=fn(x,y);return o};
const wrap=(g,x,y,q,fn,n=N)=>{for(const i of[-n,0,n])for(const j of[-n,0,n])if(x+i>-q&&x+i<n+q&&y+j>-q&&y+j<n+q){g.save();g.translate(x+i,y+j);fn();g.restore()}};
const gray=(fn,bg='#808080')=>{const c=cv(),g=c.getContext('2d',{willReadFrequently:true});g.fillStyle=bg;g.fillRect(0,0,N,N);fn(g);const d=g.getImageData(0,0,N,N).data,o=new Float32Array(N*N);for(let i=0;i<o.length;i++)o[i]=(d[i*4]-128)/128;return o};
const add=(...m)=>m[0].map((v,i)=>{let s=0;for(const q of m)s+=q[i];return s});
/* light a height map: slopes that face the top left are bright, hollows are dark */
const lit=(h,k,ao=0,base=0)=>{const o=new Float32Array(N*N);for(let y=0;y<N;y++){const a=(y+N-1)%N*N,b=(y+1)%N*N;for(let x=0;x<N;x++){const l=(x+N-1)%N,q=(x+1)%N,i=y*N+x;o[i]=base+k*((h[y*N+q]-h[y*N+l])*.6+(h[b+x]-h[a+x])*.8)+ao*h[i]}}return o};
/* fibres: curved strokes in light and dark */
const hairs=(n,len,w,al,dir,spread=1.1,bend=.7)=>gray(g=>{g.lineCap='round';for(let i=0;i<n;i++){const x=rnd()*N,y=rnd()*N,a=dir==null?rnd()*PI*2:(dir.call?dir(x,y):dir)+(rnd()-.5)*spread,l=len*(.5+rnd()),b=(rnd()-.5)*l*bend,q=rnd();g.lineWidth=w*(.6+rnd());g.strokeStyle=q>.5?`rgba(255,255,255,${al*rnd()})`:`rgba(0,0,0,${al*rnd()})`;wrap(g,x,y,l*1.1,()=>{g.rotate(a);g.beginPath();g.moveTo(0,0);g.quadraticCurveTo(l/2,b,l,0);g.stroke()})}});
/* handled cloth: soft creases */
const crease=(n,k)=>{const a=soft(n,n-1),b=soft(n*2+1,n*2),c=soft(n+1),e=soft(n+2);return per((x,y)=>{const X=x+c(x,y)*46,Y=y+e(x,y)*46;return k*(a(X,Y)*2.2+b(X,Y)*.9)})};
/* flat facets, as in crumpled foil: which facet, and how near its edge */
const facets=n=>{const P=Float32Array.from({length:n*n*2},()=>rnd()),k=N/n;return(x,y)=>{const i=x/k|0,j=y/k|0;let a=9e9,b=9e9,id=0,dx=0,dy=0;for(let q=-1;q<2;q++)for(let p=-1;p<2;p++){const c=((j+q+n)%n)*n+(i+p+n)%n,X=(i+p+P[c*2])*k-x,Y=(j+q+P[c*2+1])*k-y,d=X*X+Y*Y;if(d<a){b=a;a=d;id=c;dx=X;dy=Y}else if(d<b)b=d}return[id,Math.sqrt(b)-Math.sqrt(a),dx/k,dy/k]}};
/* real over-and-under weaving of n threads; each thread has its own thickness and tone */
const weave=(n,o)=>{const tone=Array.from({length:n*2},()=>rnd()-.5),s1=soft(n,9),s2=soft(9,n),w1=soft(7),w2=soft(6),k=N/n,h=new Float32Array(N*N),t=new Float32Array(N*N),pale=o.twill?new Float32Array(N*N):null;
 for(let y=0;y<N;y++)for(let x=0;x<N;x++){const X=((x+w1(x,y)*o.wob+N)%N)/k,Y=((y+w2(x,y)*o.wob+N)%N)/k,i=X|0,j=Y|0,u=X-i-.5,v=Y-j-.5,a=.46+s1(x,y)*o.slub,b=.46+s2(x,y)*o.slub;
  let up=o.twill?((i+j)%4==0?-1:1)*Math.cos(v*PI)*.9+(((i+j)%4==0)?0:.12):((i+j)%2?1:-1)*Math.cos(u*PI)*Math.cos(v*PI);
  const A=Math.abs(u)<a?Math.sqrt(1-(u/a)**2)+up*.55:-.6,B=Math.abs(v)<b?Math.sqrt(1-(v/b)**2)-up*.55:-.6,q=y*N+x;
  h[q]=A>B?A:B;t[q]=(A>B?tone[i%n]:tone[n+j%n])*o.tone;if(h[q]<-.3)t[q]-=o.gap;if(pale&&B>A)pale[q]=.62}
 return{v:add(lit(h,o.k,o.ao,o.base||0),t),pale}};
/* which stitch a pixel belongs to, remembered as the stitch centre */
const cells=draw=>{const c=cv(),g=c.getContext('2d',{willReadFrequently:true});draw(g,(x,y)=>`rgb(${(x+N)%N>>1},${(y+N)%N>>1},0)`);const d=g.getImageData(0,0,N,N).data,o=new Uint32Array(N*N);for(let i=0;i<o.length;i++)o[i]=Math.min(N-1,d[i*4+1]*2)*N+Math.min(N-1,d[i*4]*2);return o};
const disc=(g,x,y,q)=>{g.beginPath();g.arc(x,y,q,0,7);g.fill()};
const MAT={
cotton:['cotton',()=>{const w=weave(80,{wob:3,slub:.05,k:.075,ao:.05,tone:.07,gap:.08});return{v:add(w.v,lit(crease(4,9),.16),hairs(260,20,1,.2))}}],
linen:['linen',()=>{const w=weave(48,{wob:6,slub:.15,k:.16,ao:.09,tone:.17,gap:.1,base:-.01});return{v:add(w.v,lit(crease(3,10),.17),hairs(500,26,1.1,.28))}}],
felt:['felt',()=>{const a=soft(14),b=soft(60),c=soft(130),h=per((x,y)=>a(x,y)*2.4+b(x,y)*1.5+c(x,y)*.8),hue=hairs(900,50,1.6,.5);return{v:add(lit(h,.17),hairs(9000,30,1.3,.3),hairs(700,75,1.5,.42,null,1,1.3)),hue}}],
velvet:['velvet',()=>{const a=soft(4,3),b=soft(9,5),c=soft(170);return{v:add(hairs(11000,8,1.3,.2,1.45,.7),per((x,y)=>{const t=a(x+b(x,y)*30,y)+b(x,y)*.4;return sm(cl(t*.85+.5))*.3-.22+c(x,y)*.08}))}}],
satin:['satin',()=>{const a=soft(3,2),b=soft(7,3),c=soft(5,2);return{v:per((x,y)=>{const t=Math.sin(x/N*4*PI+a(x,y)*2.6+b(x,y)*.8),q=Math.sin(x/N*10*PI+c(x,y)*3);return sm(cl(t*.75+.25))**2*.4+q*.06-.12+(y%3?0:-.035)+(x%5?0:.015)})}}],
wool:['wool',()=>{const C=14,R=18,w=N/C,t=N/R,J=lat(24);
 const each=fn=>{for(let j=-1;j<=R+1;j++)for(let i=-1;i<=C;i++)for(const s of[-1,1]){const q=J[((j+R)%R*C+(i+C)%C)%576];fn((i+.5)*w+s*w*.225+q,(j+.5)*t+q*1.1,s,q)}};
 const leg=(g,x,y,s,fn)=>{g.save();g.translate(x,y);g.rotate(s*.42);fn();g.restore()},a=w*.215,b=t*.76;
 const loop=(g,k=1)=>{g.beginPath();g.moveTo(0,b*k);g.bezierCurveTo(-a*1.35*k,b*.45*k,-a*1.3*k,-b*.8*k,0,-b*k);g.bezierCurveTo(a*1.3*k,-b*.8*k,a*1.35*k,b*.45*k,0,b*k)};
 const v=gray(g=>each((x,y,s,q)=>leg(g,x,y,s,()=>{const k=q*12|0,G=g.createLinearGradient(-a,0,a,0);g.save();g.translate(1.5,3);g.fillStyle='rgba(18,18,18,.6)';loop(g,1.1);g.fill();g.restore();[[0,118],[.3,186],[.6,150],[1,78]].forEach(([o,c])=>G.addColorStop(o,`rgb(${c+k},${c+k},${c+k})`));g.fillStyle=G;loop(g);g.fill();g.save();g.clip();g.lineWidth=1.7;for(let e=-4;e<5;e++){g.strokeStyle=e%2?'rgba(255,255,255,.2)':'rgba(0,0,0,.2)';g.beginPath();g.moveTo(-a*1.2,e*b*.24+6*s);g.quadraticCurveTo(0,e*b*.24+1,a*1.2,e*b*.24-6*s);g.stroke()}g.restore()})),'#242424');
 return{v:add(v,hairs(2200,24,1,.22),hairs(240,46,1.1,.36)),cell:cells((g,id)=>each((x,y,s)=>leg(g,x,y,s,()=>{const X=Math.round((x-s*w*.225)/w-.5)*w+w/2;g.fillStyle=id(X,y);loop(g,1.12);g.fill()}))),hue:hairs(500,30,2,.3)}}],
fur:['fur',()=>{const f=soft(5),c=soft(26,9);return{v:add(gray(g=>{g.lineCap='round';for(let i=0;i<9000;i++){const y=rnd()*N,x=rnd()*N,a=1.5+f(x,y)*.75+(rnd()-.5)*.35,l=30+rnd()*42,k=c(x,y)*46,b=(rnd()-.5)*20,m=(60+rnd()*80+k)|0,e=(150+rnd()*95+k)|0;wrap(g,x,y,l*1.2,()=>{g.rotate(a);const G=g.createLinearGradient(0,0,l,0);G.addColorStop(0,`rgba(${m},${m},${m},.75)`);G.addColorStop(1,`rgba(${e},${e},${e},.9)`);g.strokeStyle=G;g.lineWidth=2.4;g.beginPath();g.moveTo(0,0);g.quadraticCurveTo(l*.5,b,l*.86,b*.5);g.stroke();g.lineWidth=1.1;g.beginPath();g.moveTo(l*.8,b*.6);g.lineTo(l,b*.2);g.stroke()})}}).map(v=>v*.72-.08))}}],
glitter:['glitter',()=>({v:gray(g=>{for(let i=0;i<15000;i++){const x=rnd()*N,y=rnd()*N,q=2+rnd()*3.4,v=rnd()**1.25*255|0,w=Math.min(255,v*1.5+20)|0;wrap(g,x,y,8,()=>{g.rotate(rnd()*6);g.fillStyle='rgba(0,0,0,.35)';g.fillRect(-q/2+1,-q/2+1.3,q,q);g.fillStyle=`rgb(${v},${v},${v})`;g.beginPath();for(let e=0;e<6;e++)g.lineTo(q*.62*Math.cos(e*PI/3),q*.62*Math.sin(e*PI/3));g.fill();g.fillStyle=`rgb(${w},${w},${w})`;g.beginPath();g.moveTo(-q*.6,0);g.lineTo(q*.3,-q*.52);g.lineTo(q*.3,q*.1);g.fill()})}},'#303030')}),(g,n)=>{const c=['#fff','#fff','#ffd9ec','#d2f4ff','#fff0b8','#e4d6ff'];for(let i=0;i<1700*n*n/N/N;i++){const x=rnd()*n,y=rnd()*n,q=1.4+rnd()*3;g.globalAlpha=.4+rnd()*.6;g.fillStyle=c[i%6];wrap(g,x,y,9,()=>{g.rotate(i);g.fillRect(-q/2,-q/2,q,q)},n);if(i%41==0){const l=5+rnd()*6;g.globalAlpha=.95;g.fillStyle='#fff';wrap(g,x,y,12,()=>{g.beginPath();for(let e=0;e<8;e++){const z=e%2?1:l;g.lineTo(z*Math.cos(e*PI/4),z*Math.sin(e*PI/4))}g.fill()},n)}}g.globalAlpha=1}],
sequins:['sequins',()=>{const C=17,R=22,s=N/C,t=N/R,J=Array.from({length:C*R},()=>[rnd(),rnd(),rnd()]),each=fn=>{for(let j=R+1;j>=-2;j--)for(let i=-1;i<=C;i++){const q=J[(j+R)%R*C+(i+C)%C];fn((i+(j&1?.75:.25))*s+(q[0]-.5)*2.4,(j+.5)*t+(q[1]-.5)*2.4,q)}},Q=s*.56;
 return{v:gray(g=>each((x,y,q)=>{g.fillStyle='rgba(0,0,0,.42)';disc(g,x+1.2,y+2.8,Q);const a=q[2]*2.2-2.3,l=95+q[0]*62+(q[1]>.8?36:0),G=g.createLinearGradient(x+Q*Math.cos(a),y+Q*Math.sin(a),x-Q*Math.cos(a),y-Q*Math.sin(a)),c=v=>`rgb(${v|0},${v|0},${v|0})`;G.addColorStop(0,c(l+78));G.addColorStop(.35,c(l+22));G.addColorStop(.6,c(l-8));G.addColorStop(1,c(l-52));g.fillStyle=G;disc(g,x,y,Q);g.strokeStyle='rgba(255,255,255,.55)';g.lineWidth=1.2;g.beginPath();g.arc(x,y,Q-1,2.7,4.9);g.stroke();if(q[1]>.8){const Z=g.createRadialGradient(x-Q*.25,y+Q*.2,0,x-Q*.25,y+Q*.2,Q*.6);Z.addColorStop(0,'rgba(255,255,255,.95)');Z.addColorStop(1,'rgba(255,255,255,0)');g.fillStyle=Z;disc(g,x,y,Q)}}),'#303030'),cell:cells((g,id)=>each((x,y)=>{g.fillStyle=id(x,y);disc(g,x,y,Q)}))}}],
lace:['lace',()=>{const F=[[96,100,1.15,.2],[330,70,.8,.9],[215,235,1.25,.5],[430,250,1,1.4],[70,330,.85,2],[320,405,1.2,.1],[165,452,.75,1],[470,455,.7,.4]];
 const h=gray(g=>{g.lineCap='round';g.strokeStyle='#8e8e8e';g.lineWidth=2.2;const a=N/32,b=N/36;for(let j=0;j<36;j++)for(let i=0;i<32;i++){const x=(i+(j%2)/2)*a,y=j*b;wrap(g,x,y,16,()=>{g.beginPath();g.moveTo(0,-b*.33);g.lineTo(a/2,b*.33);g.moveTo(0,-b*.33);g.lineTo(-a/2,b*.33);g.moveTo(0,-b*.33);g.lineTo(0,-b*.67);g.stroke()})}
  const thread=(w,c)=>{g.lineWidth=w;g.strokeStyle=c;g.stroke()};g.beginPath();F.forEach(([x,y],i)=>{const[X,Y]=F[(i+2)%F.length];if(Math.hypot(X-x,Y-y)<260){g.moveTo(x,y);g.quadraticCurveTo((x+X)/2+40,(y+Y)/2-34,X,Y)}});thread(5,'#e8e8e8');
  for(const[x,y,s,o]of F)wrap(g,x,y,90,()=>{g.scale(s,s);g.rotate(o);for(let i=0;i<4;i++){g.rotate(PI/2);g.save();g.translate(0,-58);g.rotate(.5);g.fillStyle='#b4b4b4';g.beginPath();g.ellipse(0,0,8,17,0,0,7);g.fill();thread(2.6,'#fff');g.beginPath();g.moveTo(0,15);g.lineTo(0,-13);thread(1.8,'#fff');g.restore()}
   for(const[n,q,rx,ry]of[[8,30,13,17],[6,14,9,12]])for(let i=0;i<n;i++){g.save();g.rotate(i*2*PI/n+q);g.translate(0,-q);g.fillStyle='#c2c2c2';g.beginPath();g.ellipse(0,0,rx,ry,0,0,7);g.fill();thread(3,'#fff');for(let e=-1;e<2;e++){g.beginPath();g.moveTo(0,ry*.7);g.lineTo(e*rx*.5,-ry*.5);thread(1.3,'#8a8a8a')}g.restore()}g.fillStyle='#fff';disc(g,0,0,7);for(let i=0;i<7;i++)disc(g,11*Math.cos(i*.9),11*Math.sin(i*.9),2.4)})},'#1c1c1c');
 return{v:add(lit(h,.3),h.map(v=>v<-.5?-.4:v*.42-.06),hairs(1500,7,1,.2))}}],
tulle:['tulle',()=>{const a=N/40,w=soft(5),f=soft(9,2);return{v:per((x,y)=>{const X=x+w(x,y)*5,Y=y+w(y,x)*5,p=Math.abs(Math.sin((X+Y)*PI/a)),q=Math.abs(Math.sin((X-Y)*PI/a));return(p<.2||q<.2?.36:-.04)+(p<.24&&q<.24?.16:0)+f(x,y)*.07})}},null,.6],
cord:['corduroy',()=>{const n=24,w=soft(4,6),t=soft(n,60),d=soft(5),h=per((x,y)=>{const u=((x+w(x,y)*3+N)%N/N*n)%1;return Math.sin(u*PI)**.6*9+t(x,y)*1.3});return{v:add(lit(h,.075),h.map(v=>v<3.6?-.3:v*.022-.08),hairs(7000,7,1.2,.24,.15,.9),per((x,y)=>d(x,y)*.07))}}],
denim:['denim',()=>{const w=weave(64,{wob:3,slub:.1,k:.13,ao:.07,tone:.24,gap:.2,twill:1}),f=soft(5),g=soft(70,8);w.pale=w.pale.map((v,i)=>cl(v+f(i%N,i/N|0)*.12+g(i%N,i/N|0)*.1));return{v:add(w.v,lit(crease(3,9),.17),hairs(500,14,1,.25)),pale:w.pale}}],
quilt:['quilt',()=>{const n=4,P=N/n,p=soft(40),q=soft(18),w=weave(96,{wob:2,slub:.05,k:.05,ao:.03,tone:.05,gap:.05}).v,T=lat(8),h=new Float32Array(N*N),st=new Float32Array(N*N);
 for(let y=0;y<N;y++)for(let x=0;x<N;x++){const A=(x+y)/P,B=(x-y+N)/P,u=A%1,v=B%1,e=Math.min(u,1-u,v,1-v),i=y*N+x;h[i]=Math.pow(Math.sin(u*PI)*Math.sin(v*PI)+.0001,.36)*42+(p(x,y)*3+q(x,y)*3.4)*cl(1-e*2.8);const along=Math.min(u,1-u)<Math.min(v,1-v)?x-y+N:x+y;st[i]=e<.018?(along%13<8?.42:-.4):e<.045?-.16:0;st[i]+=T[((A|0)%n)*8+(B|0)%n]*.07}
 return{v:add(lit(h,.13),w,st)}}],
gold:['foil',()=>{const A=facets(9),B=facets(21),L=lat(24),M=lat(24),w=soft(7),z=soft(8);return{v:per((x,y)=>{const X=(x+w(x,y)*16+N)%N,Y=(y+z(x,y)*16+N)%N,[i,e,dx,dy]=A(X,Y),[j,f,ex,ey]=B(X,Y),t=L[i]*.36+M[j]*.24-(dx*L[i+90]+dy*M[i+40])*.5-(ex*L[j]+ey*M[j+60])*.36,q=(e<2.6?.42*(1-e/2.6):0)*(L[i+200]>-.2?1:-1)+(f<1.7?.24*(1-f/1.7):0);return cl(t*(t>0?1.25:.95)+q+.02,-.62,.92)})}}],
beads:['beads',()=>{const C=26,s=N/C,J=Array.from({length:C*C},()=>[rnd()-.5,rnd()-.5,rnd()]),each=fn=>{for(let j=-1;j<=C;j++)for(let i=-1;i<=C;i++){const q=J[(j+C)%C*C+(i+C)%C];fn((i+(j&1?1:.5))*s+q[0]*2.6,(j+.5)*s+q[1]*2.6,s*(.5+q[2]*.05),q)}};
 return{v:gray(g=>each((x,y,b,q)=>{g.fillStyle='rgba(0,0,0,.5)';disc(g,x+1.5,y+3,b);const G=g.createRadialGradient(x-b*.35,y-b*.4,b*.1,x,y,b),k=q[2]*34-17;[[0,205],[.4,150],[.8,92],[.93,70],[1,120]].forEach(([o,c])=>{c=c+k|0;G.addColorStop(o,`rgb(${c},${c},${c})`)});g.fillStyle=G;disc(g,x,y,b);g.fillStyle='rgba(255,255,255,.95)';g.beginPath();g.ellipse(x-b*.35,y-b*.42,b*.24,b*.16,-.7,0,7);g.fill();g.fillStyle='rgba(255,255,255,.22)';g.beginPath();g.ellipse(x+b*.25,y+b*.5,b*.42,b*.18,-.6,0,7);g.fill()}),'#262626'),cell:cells((g,id)=>each((x,y,b)=>{g.fillStyle=id(x,y);disc(g,x,y,b*1.12)}))}}],
feather:['feathers',()=>{const C=9,R=13,s=N/C,t=N/R,J=Array.from({length:C*R},()=>[rnd()-.5,rnd()-.5,rnd()]);return{v:gray(g=>{for(let j=-3;j<=R+1;j++)for(let i=-1;i<=C;i++){const q=J[(j+R*2)%R*C+(i+C)%C],x=(i+(j&1?.75:.25))*s+q[0]*12,y=j*t+q[1]*8,k=q[2]*50-25;g.save();g.translate(x,y);g.rotate(q[0]*.42);const L=88,W=27;g.fillStyle='rgba(0,0,0,.3)';g.beginPath();g.ellipse(2,L/2+5,W,L/2,0,0,7);g.fill();for(const e of[-1,1])for(let z=0;z<34;z++){const f=z/33,wd=W*Math.sin(Math.min(1,f*1.25+.1)*PI*.62+.35)*(f>.8?1-(f-.8)*2.6:1),c=(88+f*92+k+(z%2?16:-14)+(e>0?-14:10))|0;if((z+(q[2]*30|0))%15==0)continue;g.strokeStyle=`rgb(${c},${c},${c})`;g.lineWidth=3.1;g.beginPath();g.moveTo(0,f*L*.86);g.quadraticCurveTo(e*wd*.6,f*L*.86+3,e*wd,f*L*.86+15);g.stroke()}g.strokeStyle='#eee';g.lineWidth=2;g.beginPath();g.moveTo(0,-4);g.quadraticCurveTo(3,L*.4,0,L*.9);g.stroke();g.restore()}},'#606060').map(v=>v*.8)}}],
wood:['wood',()=>{const a=soft(5,3),b=soft(150,7),c=soft(60,4),K=[[70,150],[320,380],[455,90]];return{v:per((x,y)=>{const p=x/128|0,Y=y+p*173,u=x%128;let k=0,q=0;for(const[X,Z]of K)if((X/128|0)==p){let e=Math.abs(y-Z);e=Math.min(e,N-e);const d=Math.hypot(x-X,e*.5);k+=Math.exp(-d*d/420)*7;if(d<7)q=-.22}const t=Math.sin(u/128*2*PI*4+a(x*.6,Y)*4+k);return(t>0?t*.07:t*.13)+b(x,Y)*.13+c(x,Y)*.08+q+(u<2?-.5:u<4?.2:u>125?-.18:0)+(p%2?.04:-.04)})}}],
yarn:['yarn',()=>{const n=20,k=N/n,w=soft(4,5),o=lat(8);return{v:add(per((x,y)=>{const X=(x+w(x,y)*4+N)%N/k,i=X|0,u=X-i-.5,z=Math.sqrt(Math.max(0,1-4*u*u)),t=((y+x*1.15+o[i%64]*20+N)%(N/20))/(N/20);return z*.42-.3-u*.22+Math.sin(t*2*PI)*.13*z+o[i%64]*.07}),hairs(1400,16,1,.22,1.5))}}]
};
const DRESSM=['felt','cotton','linen','velvet','satin','wool','fur','glitter','sequins','lace','tulle','cord','denim','quilt','gold','beads','feather'];

/* ---------- patterns ---------- */
const PAT={plain:'plain',dots:'dots',stripes:'stripes',candy:'candy',check:'check',tartan:'tartan',zig:'zigzag',scales:'scales',damask:'royal',fade:'fade',
 ...Object.fromEntries(['rose','flower','heart','star','moon','sun','butterfly','bow','leaf','berry','shell','flake','crown','bird','fish','mushroom','cloud','crystal','wheat','lotus'].map(k=>[k,k]))};
function print(g,f,N){
 const big=['wool','sequins','beads'].includes(f.m)&&(MO[f.p]||f.p=='damask'),grow=big&&f.z==3?1.3:1,n=big?[4,2,2][(f.z||2)-1]*N/512:[8,4,2][(f.z||2)-1]*N/U,s=N/n,b=f.b,hand=MO[f.p]?.09:.035,each=fn=>{seed=31;for(let j=0;j<n;j++)for(let i=0;i<n;i++)fn((i+(n<2?.5:j%2?.75:.25)+(rnd()-.5)*hand)*s,(j+.5+(rnd()-.5)*hand)*s,i*5+j*3)},wr=(g,x,y,q,fn)=>wrap(g,x,y,q,fn,N);
 g.fillStyle=g.strokeStyle=b;
 if(f.p=='dots')each((x,y)=>wr(g,x,y,s,()=>{g.beginPath();g.arc(0,0,s*.2,0,7);g.fill()}));
 else if(f.p=='stripes')for(let i=0;i<n;i++){g.fillRect(i*s,0,s*.46,N);g.globalAlpha=.5;g.fillRect(i*s+s*.6,0,s*.06,N);g.globalAlpha=1}
 else if(f.p=='candy'){g.lineWidth=s*.34;for(let i=-n;i<n*2;i++){g.beginPath();g.moveTo(i*s,-9);g.lineTo(i*s+N+18,N+9);g.stroke()}}
 else if(f.p=='check'){g.globalAlpha=.5;for(let i=0;i<n;i++){g.fillRect(i*s,0,s/2,N);g.fillRect(0,i*s,N,s/2)}g.globalAlpha=1}
 else if(f.p=='tartan'){for(let i=0;i<n;i++)for(const[o,w,a,c]of[[0,.4,.5,b],[.17,.06,.9,lt(b,.7)],[.6,.08,.7,dk(b,.4)],[.74,.04,.8,b]]){g.globalAlpha=a;g.fillStyle=c;g.fillRect((i+o)*s,0,w*s,N);g.fillRect(0,(i+o)*s,N,w*s)}g.globalAlpha=1}
 else if(f.p=='zig'){g.lineWidth=s*.24;for(let j=-1;j<=n;j++){g.beginPath();for(let i=-1;i<=n*2+1;i++)g.lineTo(i*s/2,(j+(i%2?.3:.7))*s);g.stroke()}}
 else if(f.p=='scales'){g.lineWidth=s*.08;for(let j=-1;j<=n*2;j++)for(let i=-1;i<=n;i++){g.beginPath();g.arc((i+(j%2?.5:0))*s,j*s/2,s*.48,0,PI);g.stroke()}}
 else if(f.p=='damask')each((x,y)=>wr(g,x,y,s,()=>{g.scale(s/24*grow,s/24*grow);g.fill(new Path2D('M0-11C4-7 4-4 0-1-4-4-4-7 0-11ZM0 11C3 7 3 4 0 2-3 4-3 7 0 11ZM-1 0C-5-5-11-3-9 2-8 5-4 4-5 1-6 5-2 6-1 0ZM1 0C5-5 11-3 9 2 8 5 4 4 5 1 6 5 2 6 1 0Z'))}));
 else if(MO[f.p])each((x,y,i)=>wr(g,x,y,s,()=>{g.rotate(big?0:(i%7-3)*.1);g.scale(s/29*grow,s/29*grow);g.shadowColor='#3a1a1e66';g.shadowBlur=2;g.shadowOffsetY=2;for(const[d,q]of MO[f.p]){const p=new Path2D(d);if(q[0]=='s'&&q.length==2){g.strokeStyle=role(q[1],b);g.lineWidth=1.8;g.lineCap='round';g.stroke(p)}else{g.fillStyle=role(q,b);g.fill(p)}g.shadowColor='transparent'}}))}

/* ---------- swatches: one shared pattern per fabric ---------- */
const DEFS={},maps={},vault=document.createElementNS('http://www.w3.org/2000/svg','svg');vault.setAttribute('style','position:absolute;width:0;height:0');vault.setAttribute('aria-hidden','true');document.body.append(vault);
const put=(id,s)=>{if(!DEFS[id]){DEFS[id]=s;const h=document.createElementNS('http://www.w3.org/2000/svg','defs');h.innerHTML=s;vault.append(h)}return`url(#${id})`};
const urls={},ids={};let LITE=0;
const key=(f,q)=>[f.m,f.p,f.a,MO[f.p]||f.p!='plain'?f.b:'',f.p=='plain'?'':f.z,q?'s':''].join('_').replace(/[^\w]/g,'');
const mapOf=m=>maps[m]||(seed=7,maps[m]=(MAT[m]||MAT.cotton)[1]());
/* q: a quarter-size piece, enough for a swatch or a tiny picture */
function cloth(f,q=0){
 const k=key(f,q);if(urls[k])return urls[k];
 const m=MAT[f.m]||MAT.cotton,{v:s,pale,hue,cell}=mapOf(f.m),n=q?U:N,c=cv(n),g=c.getContext('2d',{willReadFrequently:true}),plain=f.p=='plain'||f.p=='fade';
 g.fillStyle=mix(f.a,'#a08c78',.05);g.fillRect(0,0,n,n);if(!plain)print(g,f,n);
 const dark=1-(parseInt(f.a.substr(1,2),16)+parseInt(f.a.substr(3,2),16)+parseInt(f.a.substr(5,2),16))/765,I=g.getImageData(0,0,n,n),d=I.data,al=m[3],src=cell&&!plain?d.slice():null,K=.48+.52*dark;
 for(let y=0;y<n;y++)for(let x=0;x<n;x++){const i=y*N+x,o=(y*n+x)*4,v=s[i];let R,G,B;
  if(src){const e=cell[i],w=(Math.min(n-1,(e/N|0))*n+Math.min(n-1,e%N))*4;R=src[w];G=src[w+1];B=src[w+2]}else{R=d[o];G=d[o+1];B=d[o+2]}
  if(pale){const p=pale[i];R+=(236-R)*p;G+=(229-G)*p;B+=(214-B)*p}
  if(hue){const h=hue[i]*.16;R*=1+h;B*=1-h}
  if(v<0){const t=Math.max(.16,1+v*K);d[o]=R*t;d[o+1]=G*t*(1+v*.06);d[o+2]=B*t}else{const t=v>.92?.92:v;d[o]=R+(255-R)*t;d[o+1]=G+(252-G)*t;d[o+2]=B+(244-B)*t}
  if(al)d[o+3]=v>.2?235:al*255}
 g.putImageData(I,0,0);if(m[2]){seed=11;m[2](g,n)}
 return urls[k]=al?c.toDataURL('image/png'):c.toDataURL('image/jpeg',.86)}
let idn=0;
const fill=(f,q=LITE)=>{const k=key(f,q),u=cloth(f,q),id=ids[k]||(ids[k]='t'+idn++),w=q?110:220;return put(id,`<pattern id="${id}" width="${w}" height="${w}" patternUnits="userSpaceOnUse"><image href="${u}" width="${w+.5}" height="${w+.5}" preserveAspectRatio="none"/></pattern>`)};
/* get the materials ready one at a time while nothing else is happening */
const warm=(L=[...DRESSM,'wood','yarn'])=>{const m=L.find(x=>!maps[x]);if(m)(window.requestIdleCallback||(f=>setTimeout(f,60)))(()=>{mapOf(m);setTimeout(()=>warm(L),30)})};
const fab=(m='cotton',a='#f6efe2',p='plain',b='#c9727f',z=2)=>({m,p,a,b,z});
/* soft light and shadow used on every piece */
const grad=(id,x2,y2,st)=>put(id,`<linearGradient id="${id}" x2="${x2}" y2="${y2}">${st.map(([o,c,a])=>`<stop offset="${o}" stop-color="${c}" stop-opacity="${a}"/>`).join('')}</linearGradient>`);
const SK='#3a1220',shSide=grad('shS',1,0,[[0,SK,.3],[.22,'#fff',.1],[.42,'#fff',.2],[.7,SK,.03],[1,SK,.36]]),shSkin=grad('shK',1,0,[[0,SK,.24],[.3,'#fff',.05],[.6,'#fff',.05],[1,SK,.24]]),shDown=grad('shD',0,1,[[0,'#fff',.16],[.6,SK,0],[1,SK,.24]]);
const fadeTo=c=>grad('fd'+c.slice(1),0,1,[[.1,c,0],[1,c,1]]);
/* soft folds and wear, on a much bigger and tilted tile so it never lines up with the weave */
const worn=()=>{if(DEFS.worn)return'url(#worn)';seed=23;const n=200,c=cv(n),g=c.getContext('2d'),I=g.createImageData(n,n),a=soft(4,3),b=soft(9,5),e=soft(3,2);for(let y=0;y<n;y++)for(let x=0;x<n;x++){const X=x/n*N,Y=y/n*N,t=a(X,Y)*.6+b(X,Y)*.35+Math.sin(X/N*6*PI+e(X,Y)*4)*.35,o=(y*n+x)*4,p=t>0;I.data[o]=p?255:58;I.data[o+1]=p?250:18;I.data[o+2]=p?238:32;I.data[o+3]=Math.min(1,Math.abs(t))*(p?26:36)}g.putImageData(I,0,0);return put('worn',`<pattern id="worn" width="467" height="467" patternUnits="userSpaceOnUse" patternTransform="rotate(9)"><image href="${c.toDataURL()}" width="467.500" height="467.500" preserveAspectRatio="none"/></pattern>`)};
/* how the edge of each material is finished */
const EDGE={fur:(d,f)=>[[15,.35,'.8 3.700 1.200 2.300 .6 4.100',dk(f.a,.18)],[12,.6,'1.400 1.900 .9 2.700 1.700 1.500',mix(f.a,'#a08c78',.1)],[8,.8,'2.200 1.100 1.600 .9',f.a],[10,.5,'.7 5.300 .9 3.900',lt(f.a,.4)]].map(([w,o,q,c])=>`<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" stroke-opacity="${o}" stroke-dasharray="${q}" stroke-linejoin="round"/>`).join(''),
feather:(d,f)=>`<path d="${d}" fill="none" stroke="${lt(f.a,.2)}" stroke-width="9" stroke-opacity=".7" stroke-dasharray="3.100 1.200 2.300 .9" stroke-linejoin="round"/>`,
wool:(d,f)=>`<path d="${d}" fill="none" stroke="${dk(f.a,.2)}" stroke-width="4" stroke-dasharray=".1 4.600" stroke-linecap="round"/>`,
lace:(d,f)=>`<path d="${d}" fill="none" stroke="${lt(f.a,.35)}" stroke-width="6" stroke-dasharray=".1 6.500" stroke-linecap="round"/>`};
/* one sewn piece: soft drop shadow, cloth, light, worn edge */
const sewn=(d,f,o={})=>`${o.flat?'':`<path d="${d}" fill="${SK}" opacity=".2" transform="translate(2 4)"/>`}${!LITE&&!o.flat&&EDGE[f.m]?EDGE[f.m](d,f):''}<path d="${d}" fill="${fill(f)}"/>${f.p=='fade'?`<path d="${d}" fill="${fadeTo(f.b)}"/>`:''}${LITE||o.flat?'':`<path d="${d}" fill="${worn()}"/>`}<path d="${d}" fill="${o.sh||shSide}" stroke="${dk(f.a,.45)}" stroke-width="1.300" stroke-opacity=".55" stroke-linejoin="round"/>`;
const stitch=(d,c,w=1.6)=>`<path d="${d}" fill="none" stroke="${SK}" stroke-opacity=".3" stroke-width="${w}" stroke-dasharray="6 4.500" stroke-linecap="round" transform="translate(.6 1)"/><path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" stroke-dasharray="6 4.500" stroke-linecap="round"/>`;
