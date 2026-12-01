const cv=document.getElementById('c'),ctx=cv.getContext('2d');
const WW=640,WH=480,CX=320,CY=240,NN=WW*WH;
const P32=(r,g,b)=>(255<<24)|(b<<16)|(g<<8)|r;
const hash=(x,y)=>{let h=Math.imul(x,374761393)+Math.imul(y,668265263);h=Math.imul(h^(h>>>13),1274126177);return((h^(h>>>16))&255)/255};
const BY=[0,8,2,10,12,4,14,6,3,11,1,9,15,7,13,5],bay=(x,y)=>BY[(y&3)*4+(x&3)]/16;
function mul(s){return()=>{s|=0;s=s+0x6D2B79F5|0;let t=Math.imul(s^s>>>15,1|s);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}}
const rnd=mul(21);
// ---------- world generation
const T=new Uint8Array(NN),COL=new Uint32Array(NN),DST=new Uint8Array(NN).fill(60),HT=new Float32Array(NN),HM=new Uint8Array(NN);
function hgt(x,y){const dx=(x-CX)/165,dy=(y-CY)/120,a=Math.atan2(dy,dx),d=Math.hypot(dx,dy)*(1+.12*Math.sin(3*a+1)+.08*Math.sin(5*a+2.5)+.04*Math.sin(9*a));return 1-d+.03*Math.sin(x*.09)*Math.sin(y*.11)}
{const q=new Uint32Array(NN);let qh=0,qt=0;
 for(let y=0;y<WH;y++)for(let x=0;x<WW;x++){const i=y*WW+x,h=hgt(x,y);HT[i]=h;if(h>0){DST[i]=0;q[qt++]=i}
  HM[i]=h>.42&&(Math.sin(x*.03+1)*Math.cos(y*.035)+.5*Math.sin(x*.07-y*.05))>.3?1:0;T[i]=h<=0?0:h<.1?2:HM[i]?4:3}
 while(qh<qt){const i=q[qh++],d=DST[i]+1;if(d>60)continue;const x=i%WW,y=(i/WW)|0;
  for(const j of [x>0?i-1:-1,x<WW-1?i+1:-1,y>0?i-WW:-1,y<WH-1?i+WW:-1])if(j>=0&&DST[j]>d){DST[j]=d;q[qt++]=j}}
 const S=[P32(246,226,156),P32(238,208,128),P32(228,190,108)],G=[P32(92,164,54),P32(110,186,62),P32(76,144,48)],
 HG=[P32(136,204,74),P32(156,216,90),P32(116,184,62)],CL=[P32(160,106,72),P32(130,84,60)];
 for(let y=0;y<WH;y++)for(let x=0;x<WW;x++){const i=y*WW+x,t=T[i];if(!t){if(DST[i]<=6)T[i]=1;continue}
  const k=Math.min(2,((hash(x>>1,y>>1)*.55+bay(x,y)*.55+hash(x,y)*.25)*3)|0);
  if(t==2)COL[i]=HT[i]<.025?P32(214,178,104):S[k];
  else{COL[i]=t==4?HG[k]:G[k];
   if(t==3&&!HM[i]&&y>3&&(HM[i-WW]||HM[i-2*WW]||HM[i-3*WW]))COL[i]=CL[(x+y)&1];
   if(t==3&&Math.abs(y-(CY+28*Math.sin(x*.03)))<2.5&&x>CX-140&&x<CX+150)COL[i]=P32(222,190,118);}}}
const tp=(x,y)=>{x=Math.floor(x);y=Math.floor(y);return x<0||y<0||x>=WW||y>=WH?0:T[y*WW+x]};
const dst=(x,y)=>{x=Math.floor(x);y=Math.floor(y);return x<0||y<0||x>=WW||y>=WH?99:DST[y*WW+x]};
// ---------- objects
const npcs=[],objs=[],crabs=[],birds=[],schools=[],tufts=[],sky=[];
function add(t,x,y,r,e){const o={t,x,y,r:r||0,ph:rnd()*6.28,sh:0,...e};objs.push(o);return o}
function scatter(n,test,fn){for(let k=0,t=0;k<n&&t<30000;t++){const x=(rnd()*WW)|0,y=(rnd()*WH)|0;if(test(T[y*WW+x],x,y,y*WW+x)){fn(x,y);k++}}}
const free=(x,y,m)=>objs.every(o=>(o.x-x)**2+(o.y-y)**2>m*m);
scatter(15,(t,x,y,i)=>(t==3||t==2)&&HT[i]>.05&&HT[i]<.5&&free(x,y,26),(x,y)=>add('palm',x,y,4,{lean:rnd()*2-1}));
scatter(14,(t,x,y)=>(t==2||t==3)&&free(x,y,14),(x,y)=>{const s=3+((rnd()*4)|0);add('rock',x,y,s*1.3+1,{s})});
scatter(22,(t,x,y)=>t==3&&free(x,y,12),(x,y)=>add('bush',x,y,0,{fc:['#ff8fb3','#ffd34d','#fff','#b79cff'][(rnd()*4)|0]}));
scatter(70,t=>t==3,(x,y)=>add('flower',x,y,0,{c:['#ff8fb3','#ffd34d','#ffffff','#b79cff'][(rnd()*4)|0]}));
scatter(18,(t,x,y,i)=>t==2&&DST[i]==0&&HT[i]<.08,(x,y)=>add(rnd()<.2?'star':'shell',x,y));
scatter(10,t=>t==2||t==3,(x,y)=>add('stone',x,y));
scatter(8,(t,x,y,i)=>t==0&&DST[i]>10&&DST[i]<26,(x,y)=>add('stack',x,y,0,{s:7+((rnd()*5)|0)}));
for(const [x,y] of [[70,90],[585,385],[90,415],[560,70],[330,25]])add('isle',x,y);
scatter(480,t=>t>=3,(x,y)=>tufts.push([x,y,rnd()]));
scatter(9,(t,x,y,i)=>t==2&&HT[i]>.03,(x,y)=>crabs.push({x,y,st:'pause',tm:rnd()*2,dir:1}));
scatter(5,(t,x,y,i)=>t==2&&HT[i]>.03,(x,y)=>birds.push({x,y,s:'perch',z:0,tm:10+rnd()*25,tx:x,ty:y,tot:1,prog:0}));
for(let i=0;i<7;i++)sky.push({x:rnd()*WW,y:rnd()*WH,v:16+rnd()*10,ph:rnd()*5});
scatter(6,(t,x,y,i)=>t<=1&&DST[i]>2&&DST[i]<30,(x,y)=>{const n=3+((rnd()*3)|0),f=[];for(let k=0;k<n;k++)f.push([rnd()*14-7,rnd()*10-5,4+((rnd()*3)|0)]);
 schools.push({x,y,h:rnd()*6.28,v:9+rnd()*7,c:['#f08a3c','#d8e8f0','#f6d84a','#3b6fa0','#f06a8a'][(rnd()*5)|0],f})});
const P={x:CX,y:CY+20,face:'down',mv:false,lx:0,ly:1,dist:0,wt:0,held:false,fl:0};
const blk=(x,y)=>{const t=tp(x,y);if(t==0)return true;for(const n of npcs)if((n.x-x)**2+(n.y-y)**2<49)return true;for(const o of objs)if(o.r&&!o.dead&&(o.x-x)**2+(o.y-y)**2<o.r*o.r)return true;return false};
for(let k=0;k<500;k++){const x=CX+(rnd()-.5)*80,y=CY+(rnd()-.5)*60;if(tp(x,y)>=3&&!objs.some(o=>o.r&&Math.hypot(o.x-x,o.y-y)<16)){P.x=x;P.y=y;break}}
const cam={x:P.x,y:P.y},foot=[],rip=[];
const SPR=[
 {
  "n": "Sunny",
  "l": [
   "The tide is so gentle today.",
   "I could stand here all day."
  ],
  "u": "assets/npcs/sunny.png"
 },
 {
  "n": "Rusty",
  "l": [
   "I tried counting the waves. I lost count.",
   "The sand is warm right here."
  ],
  "u": "assets/npcs/rusty.png"
 },
 {
  "n": "Wren",
  "l": [
   "Have you tried skipping a stone?",
   "The sea always answers back."
  ],
  "u": "assets/npcs/wren.png"
 },
 {
  "n": "Old Beard",
  "l": [
   "Best seat on the island is the sand.",
   "Nothing to do, and that's the point."
  ],
  "u": "assets/npcs/old-beard.png"
 },
 {
  "n": "Violet",
  "l": [
   "Shh... listen to the water.",
   "Even the wind sounds slow here."
  ],
  "u": "assets/npcs/violet.png"
 },
 {
  "n": "Ash",
  "l": [
   "The palms lean toward the sun, like us.",
   "Did you see the gulls?"
  ],
  "u": "assets/npcs/ash.png"
 },
 {
  "n": "Ember",
  "l": [
   "Warm sun, cool shade. Perfect.",
   "I found a shell earlier."
  ],
  "u": "assets/npcs/ember.png"
 },
 {
  "n": "Moss",
  "l": [
   "The grass sways in a lovely rhythm.",
   "I'll just sit a while."
  ],
  "u": "assets/npcs/moss.png"
 },
 {
  "n": "Azure",
  "l": [
   "The sea looks different every hour.",
   "There are small islands out there."
  ],
  "u": "assets/npcs/azure.png"
 },
 {
  "n": "Cloak",
  "l": [
   "...",
   "(they watch the horizon quietly)"
  ],
  "u": "assets/npcs/cloak.png"
 }
],NB=objs.length,SPN={x:P.x,y:P.y};
SPR.forEach(s=>{for(let t=0;t<900;t++){const x=CX+(rnd()-.5)*250,y=CY+(rnd()-.5)*180,k=tp(x,y);if((k==3||k==2)&&HT[(y|0)*WW+(x|0)]>.06&&free(x,y,16)&&Math.hypot(x-P.x,y-P.y)>30&&npcs.every(n=>Math.hypot(n.x-x,n.y-y)>38)){const im=new Image();im.src=s.u;npcs.push({x,y,im,n:s.n,l:s.l,li:0,ph:rnd()*6});break}}});
// ---------- view
let VW,VH,PK,img,buf,sa,ca,sb,cb,sc,rsa,rca,rsb,rcb,rsc,ox=0,oy=0;
function resize(){PK=Math.max(2,Math.round(Math.min(innerWidth,innerHeight)/200));VW=Math.ceil(innerWidth/PK);VH=Math.ceil(innerHeight/PK);cv.width=VW;cv.height=VH;
 img=ctx.createImageData(VW,VH);buf=new Uint32Array(img.data.buffer);[sa,ca,sb,cb,sc]=[0,0,0,0,0].map(()=>new Float32Array(VW));[rsa,rca,rsb,rcb,rsc]=[0,0,0,0,0].map(()=>new Float32Array(VH))}
addEventListener('resize',resize);resize();
const W0=P32(120,232,208),W1=P32(62,214,200),W2=P32(40,182,214),W3=P32(32,148,222),SP=P32(200,246,248),FM=P32(240,252,250);
const shade=c=>((c&0xfefefe)>>1)+((c&0xfcfcfc)>>2)+((c&0xf8f8f8)>>3)|(255<<24);
function renderWorld(t){
 for(let i=0;i<VW;i++){const wx=ox+i,a=wx*.08+t*1.5,b=wx*.03+t;sa[i]=Math.sin(a);ca[i]=Math.cos(a);sb[i]=Math.sin(b);cb[i]=Math.cos(b);sc[i]=Math.sin(wx*.02+t*.15)}
 for(let j=0;j<VH;j++){const wy=oy+j,a=wy*.5,b=-wy*.23;rsa[j]=Math.sin(a);rca[j]=Math.cos(a);rsb[j]=Math.sin(b);rcb[j]=Math.cos(b);rsc[j]=Math.sin(wy*.025+t*.05)}
 const fp=2.5+2*Math.sin(t*.9);
 for(let j=0;j<VH;j++){const wy=oy+j;for(let i=0;i<VW;i++){const wx=ox+i;let c,d=99,id=-1;
  if(wx>=0&&wy>=0&&wx<WW&&wy<WH){id=wy*WW+wx;d=DST[id]}
  if(id>=0&&T[id]>=2)c=COL[id];
  else{const s=sa[i]*rca[j]+ca[i]*rsa[j]+sb[i]*rcb[j]+cb[i]*rsb[j],q=d+bay(wx,wy)*4;
   c=q<3?W0:q<8?W1:q<18?W2:W3;if(s>1.55)c=SP;
   if(d<99){const n=hash(wx>>1,wy>>1);if((d<=1&&n>.35)||(d>1&&Math.abs(d-fp+n*1.5-.7)<.55))c=FM}}
  if(sc[i]*rsc[j]>.5)c=shade(c);buf[j*VW+i]=c}}
 ctx.putImageData(img,0,0)}
// ---------- drawing helpers
const F=(x,y,w,h,c)=>{ctx.fillStyle=c;ctx.fillRect(Math.round(x-ox),Math.round(y-oy),w,h)};
const blob=(x,y,rx,ry,c1,c2,c3)=>{rx=Math.floor(rx);ry=Math.max(1,Math.floor(ry));for(let dy=-ry;dy<=ry;dy++){const w=Math.floor(rx*Math.sqrt(1-dy*dy/(ry*ry+.5)));F(x-w,y+dy,w*2+1,1,dy<-ry*.3?c2:dy>ry*.4?c3:c1)}};
const shadow=(x,y,rx,ry)=>{ctx.globalAlpha=.2;blob(x,y,rx,ry,'#000','#000','#000');ctx.globalAlpha=1};
function palm(o,t){const x=o.x,y=o.y,Hh=46,sw=Math.sin(t*1.1+o.ph)*(1+o.sh*4);shadow(x+8,y,14,4);
 for(let i=0;i<Hh;i++){const u=i/Hh,off=Math.round(o.lean*u*u*9+sw*u*1.6);F(x+off-(i<10?1:0),y-i,i<10?4:3,1,(i>>2)&1?'#8a5a35':'#6f4527')}
 const cx=x+Math.round(o.lean*9+sw*1.6),cy=y-Hh;
 for(let k=0;k<8;k++){const a=k/8*6.283+o.ph*.2;for(let s=1;s<=11;s++){const px=Math.round(cx+Math.cos(a)*s*2.2),py=Math.round(cy+Math.sin(a)*s*.7+s*s*.1+Math.sin(t*1.4+s*.5+o.ph)*.5);
  F(px,py,3,2,s>7?'#2f7d32':'#3f9a3a');if(Math.sin(a)<.3)F(px,py-1,3,1,'#6cc24a')}}
 F(cx-1,cy+1,3,3,'#5a3a22')}
function spire(x,y,w,h){for(let r=0;r<h;r++){const ww=Math.max(2,Math.round(w*(1-r/h*.75)));F(x-ww/2,y-r,ww/2,1,r>h-4?'#f0b64a':'#c98058');F(x,y-r,ww/2,1,r>h-4?'#e0a03a':'#a45f43')}}
function mini(x,y,h){F(x,y-h,1,h,'#6f4527');F(x-4,y-h,9,1,'#3f9a3a');F(x-3,y-h-1,7,1,'#6cc24a');F(x-5,y-h+1,3,1,'#2f7d32');F(x+3,y-h+1,3,1,'#2f7d32')}
function drawObj(o,t){const x=o.x,y=o.y;switch(o.t){
 case'palm':palm(o,t);break;
 case'rock':shadow(x+2,y+1,o.s*1.4,o.s*.5);blob(x,y-o.s*.5,o.s*1.3,o.s,'#8c8579','#b3ac9c','#6a645c');break;
 case'bush':{const s=Math.round(Math.sin(t*1.5+o.ph)*.7);blob(x+s,y-4,8,5,'#3f8f3a','#5fb34a','#2f7230');F(x+s-3,y-6,1,1,o.fc);F(x+s+2,y-4,1,1,o.fc);F(x+s,y-7,1,1,o.fc);break}
 case'flower':F(x-1,y,3,1,o.c);F(x,y-1,1,3,o.c);F(x,y,1,1,'#ffe066');break;
 case'shell':F(x-1,y-1,3,2,'#fff4ea');F(x,y-2,1,1,'#f5c4c0');break;
 case'star':F(x-2,y-1,5,1,'#e8572d');F(x,y-3,1,5,'#e8572d');F(x,y-1,1,1,'#ffd9a0');break;
 case'stone':shadow(x+1,y+1,4,1);blob(x,y,3,2,'#9a948a','#bdb7aa','#77716a');break;
 case'coco':blob(x,y,2,2,'#7a4a28','#9a6a40','#4a2a14');break;
 case'stack':ctx.globalAlpha=.25;F(x-4,y+2,9,6,'#4a6a8a');ctx.globalAlpha=1;spire(x,y,o.s,o.s*2);F(x-6,y,13,1,'#fff');F(x-4,y+1,9,1,'#dff');break;
 case'isle':{F(x-36,y-1,72,3,'#dff');blob(x,y-3,32,7,'#f0d68c','#f6e3a6','#e0bf72');spire(x-12,y-6,12,22);spire(x+2,y-6,16,30);spire(x+16,y-6,10,18);F(x+4,y-14,4,7,'#5fd0d8');mini(x-22,y-4,22);mini(x+24,y-4,18);mini(x+10,y-4,26);break}}}
function crab(c,t){if(c.st=='hide'){F(c.x-3,c.y,7,1,'#c9a35e');if(((t*3)|0)%4==0)F(c.x,c.y-2,1,1,'#fff');return}
 shadow(c.x,c.y+1,4,1);F(c.x-2,c.y-2,5,3,'#e2553a');F(c.x-1,c.y-2,2,1,'#f58a6a');F(c.x-2,c.y-4,1,2,'#222');F(c.x+2,c.y-4,1,2,'#222');
 F(c.x-5,c.y-4,2,2,'#e2553a');F(c.x+4,c.y-4,2,2,'#e2553a');const f=((t*8)|0)&1;F(c.x-3,c.y+1,1,1,'#b33a24');F(c.x+3,c.y+1,1,1,'#b33a24');if(f)F(c.x-1,c.y+1,1,1,'#b33a24');else F(c.x+1,c.y+1,1,1,'#b33a24')}
function bird(b,t){shadow(b.x,b.y,4,1);const y=b.y-b.z;
 if(b.s=='perch'){F(b.x-2,y-4,5,4,'#f4f4f0');F(b.x-2,y-3,3,2,'#9aa3ad');F(b.x+(b.tx<b.x?-3:3),y-5,2,2,'#f4f4f0');F(b.x+(b.tx<b.x?-4:4),y-4,1,1,'#f0a030');F(b.x,y,1,1,'#e08040')}
 else{const w=((t*10)|0)&1;F(b.x-3,y-(w?3:0),3,1,'#f4f4f0');F(b.x,y-(w?3:0),3,1,'#f4f4f0');F(b.x-1,y-1,3,2,'#f4f4f0');F(b.x+(b.tx<b.x?-2:2),y-2,1,1,'#f0a030')}}
function npc(n,t){const im=n.im;if(!im.naturalWidth)return;shadow(n.x,n.y,Math.min(8,im.naturalWidth/3),2);const b=Math.round(Math.sin(t*2+n.ph)*.5+.5);ctx.drawImage(im,Math.round(n.x-im.naturalWidth/2-ox),Math.round(n.y-im.naturalHeight-oy-b))}
// ---------- character
function hero(x,y,face,mv,t){const L=face=='left',fr=((t*8)|0)&1,bob=mv&&fr?-1:0,X=x-9,Y=y-27+bob;
 const f=(dx,dy,w,h,c)=>F(X+(L?18-dx-w:dx),Y+dy,w,h,c);
 const hair='#cfc6e6',hd='#a99fcb',skin='#f8dccc',eye='#6f8fa3',ed='#2f3f4f',cape='#f3eee2',trim='#c4a064',gem='#c8283a',lg='#2e2b33',bt='#8a5a35',bd='#5e3b22',blink=(t%4)<.15;
 shadow(x,y,8,3);
 if(face=='down'||face=='up'){const fa=face=='down',sw=mv?(fr?1:-1):0;
  f(0,5,3,15,hair);f(15,5,3,15,hair);f(0,17,3,3,hd);f(15,17,3,3,hd);f(2,3,2,2,'#3a3440');f(14,3,2,2,'#3a3440');
  f(6,20,2,4-(mv&&fr?1:0),lg);f(10,20,2,4-(mv&&!fr?1:0),lg);f(5,24-(mv&&fr?1:0),4,3,bt);f(9,24-(mv&&!fr?1:0),4,3,bt);f(5,26,4,1,bd);f(9,26,4,1,bd);
  f(4,15,10,5,'#faf7ef');f(4,19,10,1,trim);f(5,15,8,1,'#34303a');
  f(2,12+sw,2,6,cape);f(14,12-sw,2,6,cape);f(2,16+sw,2,1,trim);f(14,16-sw,2,1,trim);f(2,18+sw,2,2,skin);f(14,18-sw,2,2,skin);
  f(3,11,12,4,cape);f(3,14,12,1,trim);f(6,10,6,2,trim);
  if(fa){f(8,11,2,2,gem);f(3,0,12,5,hair);f(5,5,8,6,skin);f(3,5,2,6,hair);f(13,5,2,6,hair);f(5,2,8,3,hair);f(8,4,2,2,hair);f(5,1,3,1,'#e6e0f4');
   if(blink){f(6,8,2,1,ed);f(10,8,2,1,ed)}else{f(6,7,2,2,eye);f(10,7,2,2,eye);f(6,7,2,1,ed);f(10,7,2,1,ed)}f(9,10,1,1,'#d89a8a');
   f(2,6,3,1,skin);f(3,7,2,1,skin);f(13,6,3,1,skin);f(13,7,2,1,skin);f(2,8,1,3,gem);f(15,8,1,3,gem)}
  else{f(3,0,12,11,hair);f(8,0,1,7,hd);f(3,9,12,2,hd);f(2,6,2,1,skin);f(14,6,2,1,skin)}}
 else{const s=mv?(fr?2:-2):0;
  f(1,4,4,16,hair);f(1,17,3,3,hd);f(6+s,20,2,4,lg);f(9-s,20,2,4,lg);f(5+s,24,4,3,bt);f(8-s,24,4,3,bt);f(5+s,26,4,1,bd);f(8-s,26,4,1,bd);
  f(5,15,9,5,'#faf7ef');f(5,19,9,1,trim);f(4,11,10,4,cape);f(4,14,10,1,trim);f(8,10,5,2,trim);f(11,11,2,2,gem);
  f(3,0,11,11,hair);f(9,5,5,6,skin);f(9,2,5,3,hair);f(5,3,2,2,'#3a3440');f(3,9,5,2,hd);
  if(blink)f(11,8,2,1,ed);else{f(11,7,2,2,eye);f(11,7,2,1,ed)}f(13,10,1,1,'#d89a8a');f(7,6,3,2,skin);f(7,8,1,3,gem);
  f(7+(mv?(fr?-1:1):0),12,3,6,cape);f(7+(mv?(fr?-1:1):0),16,3,1,trim);f(7+(mv?(fr?-1:1):0),18,3,2,skin)}}
// ---------- input & audio
const K={};let sid=null,so={x:0,y:0};const stick={x:0,y:0};let started=false,actx=null;
const msgEl=document.getElementById('msg'),cntEl=document.getElementById('cnt');let mt,finds=0;
function say(s){msgEl.textContent=s;msgEl.style.opacity=1;clearTimeout(mt);mt=setTimeout(()=>msgEl.style.opacity=0,2600)}
addEventListener('keydown',e=>{if(!started||e.target.tagName=='INPUT')return;K[e.key.toLowerCase()]=true;if(e.key.toLowerCase()=='e')interact();if(e.key.startsWith('Arrow'))e.preventDefault()});
addEventListener('keyup',e=>K[e.key.toLowerCase()]=false);
const $=id=>document.getElementById(id);
const joy=$('joy'),knob=joy.firstElementChild;let jid=null;
function jm(e){const r=joy.getBoundingClientRect(),R=r.width/2-10;let dx=e.clientX-(r.left+r.width/2),dy=e.clientY-(r.top+r.height/2);const l=Math.hypot(dx,dy);if(l>R){dx*=R/l;dy*=R/l}knob.style.transform='translate('+dx+'px,'+dy+'px)';stick.x=dx/R;stick.y=dy/R}
joy.addEventListener('pointerdown',e=>{jid=e.pointerId;joy.setPointerCapture(e.pointerId);jm(e);e.preventDefault()});
joy.addEventListener('pointermove',e=>{if(e.pointerId===jid)jm(e)});
const jend=e=>{if(e.pointerId===jid){jid=null;stick.x=stick.y=0;knob.style.transform=''}};joy.addEventListener('pointerup',jend);joy.addEventListener('pointercancel',jend);
$('act').addEventListener('pointerdown',e=>{e.preventDefault();interact()});
// ---------- profiles & saving (browser localStorage)
let me=null;
const rd=()=>{try{return JSON.parse(localStorage.getItem('li_db')||'{}')}catch(e){return{}}};
const wr=d=>{try{localStorage.setItem('li_db',JSON.stringify(d));return true}catch(e){return false}};
const hp=s=>{let a=3735928559,b=1103547991;for(let i=0;i<s.length;i++){const c=s.charCodeAt(i);a=Math.imul(a^c,2654435761);b=Math.imul(b^c,1597334677)}a=Math.imul(a^a>>>16,2246822507)^Math.imul(b^b>>>13,3266489909);return(a>>>0).toString(36)};
const key=n=>n.trim().toLowerCase();
function snap(){return{x:P.x,y:P.y,finds,held:P.held,dead:objs.slice(0,NB).map((o,i)=>o.dead?i:-1).filter(i=>i>=0),dyn:objs.slice(NB).filter(o=>!o.dead).map(o=>[o.t,o.x,o.y])}}
function apply(s){P.x=s.x;P.y=s.y;P.held=!!s.held;finds=s.finds||0;objs.length=NB;objs.forEach(o=>o.dead=false);(s.dead||[]).forEach(i=>objs[i]&&(objs[i].dead=true));(s.dyn||[]).forEach(d=>add(d[0],d[1],d[2]));cam.x=P.x;cam.y=P.y;cntEl.textContent='shells '+finds;cntEl.style.opacity=finds?1:0}
function save(){if(!me)return;const d=rd();if(d[me]){d[me].s=snap();wr(d)}}
function pane(p,m){document.querySelectorAll('#ov .pn').forEach(e=>e.hidden=e.id!=p);$('err').textContent=m||''}
function enter(){started=true;document.body.classList.add('play');$('ov').style.display='none';startAudio();save();say('welcome, '+rd()[me].name)}
$('bc').onclick=()=>pane('pc');$('bl').onclick=()=>pane('pl');document.querySelectorAll('.bk').forEach(b=>b.onclick=()=>pane('pm'));
$('bcc').onclick=()=>{const n=$('cn').value.trim(),p=$('cp').value,d=rd(),k=key(n);if(n.length<2||p.length<3)return pane('pc','Name: 2+ characters. Password: 3+.');
 if(d[k])return pane('pc','That name is already taken.');d[k]={name:n,h:hp(k+':'+p),s:null};if(!wr(d))return pane('pc','Could not save on this device.');me=k;$('cp').value='';pane('pm','Profile "'+n+'" created. Press Start!')};
$('bs').onclick=()=>{if(!me)return pane('pm','Create a profile first, or press Continue.');const u=rd()[me];apply(u&&u.s?u.s:{x:SPN.x,y:SPN.y});enter()};
$('bll').onclick=()=>{const d=rd(),k=key($('ln').value),u=d[k];if(!u||u.h!=hp(k+':'+$('lp').value))return pane('pl','Wrong name or password.');me=k;$('lp').value='';apply(u.s||{x:SPN.x,y:SPN.y});enter()};
$('mb').onclick=()=>{save();started=false;for(const k in K)K[k]=false;stick.x=stick.y=0;knob.style.transform='';document.body.classList.remove('play');$('ov').style.display='flex';pane('pm','Progress saved.')};
setInterval(()=>started&&save(),4000);addEventListener('pagehide',save);document.addEventListener('visibilitychange',()=>document.hidden&&save());
function startAudio(){if(actx)return;actx=new (window.AudioContext||window.webkitAudioContext)();const m=actx.createGain();m.gain.value=.7;m.connect(actx.destination);
 const b=actx.createBuffer(1,actx.sampleRate*3,actx.sampleRate),d=b.getChannelData(0);let l=0;for(let i=0;i<d.length;i++){l=(l+.04*(Math.random()*2-1))/1.04;d[i]=l*6}
 const bed=(ty,fq,q,base,dep,rt)=>{const s=actx.createBufferSource();s.buffer=b;s.loop=true;const f=actx.createBiquadFilter();f.type=ty;f.frequency.value=fq;f.Q.value=q;
  const g=actx.createGain();g.gain.value=base;const o=actx.createOscillator();o.frequency.value=rt;const od=actx.createGain();od.gain.value=dep;o.connect(od);od.connect(g.gain);s.connect(f);f.connect(g);g.connect(m);s.start();o.start()};
 bed('lowpass',900,.5,.22,.18,.11);bed('bandpass',500,.7,.08,.06,.07);bed('highpass',2500,.5,.03,.025,.13);
 (function ch(){const n=2+(Math.random()*3|0),bf=2200+Math.random()*1500;for(let i=0;i<n;i++){const t=actx.currentTime+i*.14,o=actx.createOscillator(),g=actx.createGain();
  o.frequency.setValueAtTime(bf,t);o.frequency.exponentialRampToValueAtTime(bf*1.4,t+.08);g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(.03,t+.02);g.gain.linearRampToValueAtTime(0,t+.1);o.connect(g);g.connect(m);o.start(t);o.stop(t+.12)}
  setTimeout(ch,3500+Math.random()*7000)})()}
// ---------- interaction
function scare(b){for(let k=0;k<80;k++){const x=rnd()*WW,y=rnd()*WH;if(tp(x,y)==2&&Math.hypot(x-P.x,y-P.y)>90&&Math.hypot(x-b.x,y-b.y)>50){b.tx=x;b.ty=y;b.tot=Math.hypot(x-b.x,y-b.y);b.s='fly';b.tm=15+rnd()*30;return}}b.tm=5}
function interact(){if(!started)return;let best=null,bd=20;
 const chk=(o,k)=>{const d=Math.hypot(o.x-P.x,o.y-P.y);if(d<bd){bd=d;best={o,k}}};
 for(const o of objs)if(!o.dead&&'shell star stone palm bush flower rock coco'.includes(o.t))chk(o,o.t);
 for(const c of crabs)chk(c,'crab');for(const n of npcs)chk(n,'npc');for(const b of birds)if(b.s=='perch')chk(b,'bird');
 if(!best){if(P.held){const ax=P.x+P.lx*38,ay=P.y+P.ly*38;
   if(tp(ax,ay)<=1){for(let k=0;k<4;k++)rip.push({x:P.x+P.lx*(14+k*(11-k*2)),y:P.y+P.ly*(14+k*(11-k*2)),a:-k*.22});P.held=false;say('skip, skip, skip...')}
   else{add('stone',P.x+P.lx*8,P.y+P.ly*8);P.held=false;say('you set the stone down')}}
  else say('the sea breathes in, the sea breathes out');return}
 const o=best.o;switch(best.k){
 case'shell':o.dead=true;finds++;cntEl.textContent='shells '+finds;cntEl.style.opacity=1;say('a tiny shell, still cool from the water');break;
 case'coco':o.dead=true;finds++;cntEl.textContent='shells '+finds;cntEl.style.opacity=1;say('a coconut. it is heavier than it looks');break;
 case'star':say('a starfish. it looks content here');break;
 case'stone':if(P.held){say('your hands are full');break}o.dead=true;P.held=true;say('a smooth, warm stone. try tossing it at the sea');break;
 case'palm':o.sh=1.5;if(rnd()<.5)add('coco',o.x+rnd()*14-7,o.y+3+rnd()*5);say('the palm rustles overhead');for(const b of birds)if(b.s=='perch'&&Math.hypot(b.x-o.x,b.y-o.y)<120)scare(b);break;
 case'bush':say('it smells faintly of flowers');break;case'flower':say('a small wildflower, nodding in the wind');break;case'rock':say('warm from the sun');break;
 case'npc':say(o.n+': '+o.l[o.li++%o.l.length]);break;case'crab':o.st='hide';o.tm=4;say('it scuttles into the sand');break;case'bird':scare(o);say('wings, and then quiet');break}}
// ---------- update
function update(dt,t){let ix=(K.d||K.arrowright?1:0)-(K.a||K.arrowleft?1:0)+stick.x,iy=(K.s||K.arrowdown?1:0)-(K.w||K.arrowup?1:0)+stick.y;
 const l=Math.hypot(ix,iy);if(l>1){ix/=l;iy/=l}const mv=l>.12;P.mv=mv;
 if(mv){const sp=52*dt,nx=P.x+ix*sp,ny=P.y+iy*sp;let mx=0;if(!blk(nx,P.y)){P.x=nx;mx=1}if(!blk(P.x,ny)){P.y=ny;mx=1}
  P.mv=mv&&mx;const n=Math.hypot(ix,iy);P.lx=ix/n;P.ly=iy/n;const ax=Math.abs(ix),ay=Math.abs(iy);P.face=ax>ay*.6?(ix<0?'left':'right'):(iy<0?'up':'down');
  P.dist+=sp;if(P.dist>7){P.dist=0;P.fl^=1;if(tp(P.x,P.y)==2)foot.push({x:P.x,y:P.y,t,s:P.fl})}
  P.wt-=dt;if(tp(P.x,P.y)==1&&P.wt<=0){P.wt=.3;rip.push({x:P.x,y:P.y-1,a:0})}}
 else P.face='down';
 cam.x+=(P.x-cam.x)*Math.min(1,dt*6);cam.y+=(P.y-cam.y)*Math.min(1,dt*6);
 cam.x=Math.max(VW/2-40,Math.min(WW-VW/2+40,cam.x));cam.y=Math.max(VH/2-40,Math.min(WH-VH/2+40,cam.y));
 for(const o of objs)if(o.sh>0)o.sh=Math.max(0,o.sh-dt*1.2);
 for(const r of rip)r.a+=dt/1.3;for(let i=rip.length-1;i>=0;i--)if(rip[i].a>=1)rip.splice(i,1);
 while(foot.length&&t-foot[0].t>18)foot.shift();
 for(const s of schools){s.h+=(rnd()-.5)*dt*2;const nx=s.x+Math.cos(s.h)*s.v*dt,ny=s.y+Math.sin(s.h)*s.v*dt;
  if(tp(nx,ny)>=2||dst(nx,ny)>40||nx<-30||nx>WW+30)s.h+=Math.PI*(.6+rnd()*.5);else{s.x=nx;s.y=ny}}
 for(const c of crabs){const dx=c.x-P.x,dy=c.y-P.y,d=Math.hypot(dx,dy);c.tm-=dt;
  if(c.st=='hide'){if(c.tm<=0){c.st='pause';c.tm=1}continue}
  if(d<26){const sx=Math.sign(dx)||1,nx=c.x+sx*34*dt;if(d>10&&tp(nx,c.y)==2)c.x=nx;else{c.st='hide';c.tm=4+rnd()*3}continue}
  if(c.st=='pause'){if(c.tm<=0){c.st='walk';c.tm=1+rnd()*2;c.dir=rnd()<.5?-1:1}}
  else{const nx=c.x+c.dir*12*dt,ny=c.y+Math.sin(c.tm*3)*3*dt;if(tp(nx,ny)==2){c.x=nx;c.y=ny}else c.dir*=-1;if(c.tm<=0){c.st='pause';c.tm=.5+rnd()*2.5}}}
 for(const b of birds){b.tm-=dt;if(b.s=='perch'){if(Math.hypot(b.x-P.x,b.y-P.y)<32||b.tm<=0)scare(b)}
  else{const ex=b.tx-b.x,ey=b.ty-b.y,L=Math.hypot(ex,ey);if(L<3){b.s='perch';b.z=0}else{b.x+=ex/L*60*dt;b.y+=ey/L*60*dt;b.prog=Math.min(1,1-L/b.tot);b.z=Math.sin(b.prog*Math.PI)*24}}}
 for(const b of sky){b.x+=b.v*dt;if(b.x>WW+120){b.x=-120;b.y=rnd()*WH}}}
// ---------- draw
const vis=(x,y,m=50)=>x>ox-m&&x<ox+VW+m&&y>oy-m-30&&y<oy+VH+m+70;
function draw(t){ox=Math.floor(cam.x-VW/2);oy=Math.floor(cam.y-VH/2);renderWorld(t);
 ctx.globalAlpha=.6;for(const s of schools){if(!vis(s.x,s.y,40))continue;const dr=Math.cos(s.h)>0?1:-1;s.f.forEach((f,k)=>{const x=s.x+f[0],y=s.y+f[1]+Math.sin(t*3+k)*.8;
  F(x,y,f[2],2,s.c);F(dr>0?x-1:x+f[2],y-1,1,4,s.c)})}ctx.globalAlpha=1;
 for(const f of foot){const a=1-(t-f.t)/18;ctx.globalAlpha=a*.6;F(f.x+(f.s?2:-3),f.y-1,2,1,'#bf9a58');ctx.globalAlpha=1}
 for(const r of rip){if(r.a<0||!vis(r.x,r.y))continue;const rad=r.a*14+1,n=Math.max(8,(rad*3)|0);ctx.globalAlpha=1-r.a;
  for(let k=0;k<n;k++){const an=k/n*6.283;F(r.x+Math.cos(an)*rad,r.y+Math.sin(an)*rad*.55,1,1,'#eafcff')}ctx.globalAlpha=1}
 for(const g of tufts){if(!vis(g[0],g[1],8))continue;const l=Math.round(Math.sin(t*2+g[0]*.1+g[1]*.07)*1.2);F(g[0],g[1],1,2,'#2f7d32');F(g[0]+l,g[1]-2,1,2,'#6cc24a');F(g[0]+1,g[1]-1,1,1,'#3f9a3a')}
 const L=[];for(const o of objs)if(!o.dead&&vis(o.x,o.y,o.t=='isle'?60:50))L.push([o.y+(o.t=='isle'||o.t=='stack'?-100:0),()=>drawObj(o,t)]);
 for(const n of npcs)if(vis(n.x,n.y))L.push([n.y,()=>npc(n,t)]);
 for(const c of crabs)if(vis(c.x,c.y))L.push([c.y,()=>crab(c,t)]);
 for(const b of birds)if(vis(b.x,b.y))L.push([b.y,()=>bird(b,t)]);
 L.push([P.y,()=>{hero(P.x,P.y,P.face,P.mv,t);if(P.held)blob(P.x+(P.face=='left'?-8:8),P.y-12,3,2,'#9a948a','#bdb7aa','#77716a')}]);
 L.sort((a,b)=>a[0]-b[0]);for(const l of L)l[1]();
 for(const b of sky){const y=b.y-46;if(!vis(b.x,y,10)&&!vis(b.x,b.y,10))continue;ctx.globalAlpha=.15;F(b.x-3,b.y,6,1,'#000');ctx.globalAlpha=1;const w=((t*6+b.ph)|0)&1;
  F(b.x-4,y-(w?1:0),2,1,'#2e4560');F(b.x-2,y,2,1,'#2e4560');F(b.x,y,2,1,'#2e4560');F(b.x+2,y-(w?1:0),2,1,'#2e4560')}}
let last=performance.now(),tt=0;
(function loop(now){requestAnimationFrame(loop);const dt=Math.min(.05,(now-last)/1000);last=now;tt+=dt;if(started){update(dt,tt);draw(tt)}})(last);
