import {Vector3,Euler,Matrix4} from './three.core.js'
const canvas=document.querySelector('canvas'),ctx=canvas.getContext('2d')
const portrait=new Image()
let w,h,x,y,r,mobile,frame,clock=0,last=0,dx=0,dy=0,start=0
const tau=Math.PI*2,rand=Math.random,colors=['#6156bc','#8675ee','#ae94ff','#cfbaff','#f0eaff','#ffffff','#51cfe9','#91fbff']
let cloud=[],face=[],lines=[]
const stars=Array.from({length:370},()=>[rand(),rand(),rand()])
function dot(a,b,c,color,size=1){cloud.push([a,b,c,color,size,rand()])}
portrait.onload=()=>{
 const off=document.createElement('canvas');off.width=off.height=420
 const g=off.getContext('2d');g.drawImage(portrait,0,0,420,420)
 const data=g.getImageData(0,0,420,420).data
 cloud=[]
 for(let j=0;j<420;j++)for(let i=0;i<420;i++){
 const n=4*(420*j+i)
 if(data[n]>244&&data[n+1]>244&&data[n+2]>244)continue
 const a=(i-210)/208,b=(j-210)/208
 const lum=(data[n]*.5+data[n+1]*.4+data[n+2]*.1)/255
 const rim=Math.abs(a)>.41&&b<.35||b>.62&&Math.abs(a)>.6
 if(rand()>.23+lum*.65+(rim?.18:0))continue
 const z=Math.sqrt(Math.max(0,1-(a/.53)**2-((b+.23)/.72)**2))*.38+.095*Math.exp(-100*a*a-70*b*b)
 const scatter=rand()<.055?rand()*.19:.004
 const color=a>.29&&rand()<.55?6+(rand()<.35?1:0):Math.min(5,Math.floor(lum*5.1+rand()*1.3+(rim?.9:0)))
 dot(a+(rand()-.5)*scatter,b+(rand()-.5)*scatter,z+rand()*.028,color,.55+rand()*.86)
 }
 face=cloud;rebuild()
}
portrait.src='face.webp'
function line(a,b,c=3){
 lines.push([a,b,c])
 const length=new Vector3(...a).distanceTo(new Vector3(...b))
 for(let j=0;j<length*115;j++){
 let t=rand();dot(...a.map((v,i)=>v+(b[i]-v)*t+(rand()-.5)*.015),rand()<.12?5:c,.65+rand())
 }
}
function loop(points,c){points.forEach((p,i)=>line(p,points[(i+1)%points.length],c))}
function box(a,b,c,u,v,d,color=2){
 const pts=Array.from({length:8},(_,i)=>[a+u*((i&1)-.5),b+v*(((i>>1)&1)-.5),c+d*((i>>2)-.5)])
 pts.forEach((p,i)=>{for(const k of [1,2,4])if(!(i&k))line(p,pts[i+k],color)})
 for(let k=0;k<u*v*1500;k++)dot(a+(rand()-.5)*u,b+(rand()-.5)*v,c+d/2,rand()<.8?0:color)
}
function ring(a,b,c,radius,col=6,flat=false){
 loop(Array.from({length:52},(_,k)=>{let t=k*tau/52;return [a+radius*Math.cos(t),flat?b:b+radius*Math.sin(t),flat?c+radius*Math.sin(t):c]}),col)
}
function laptop(a=0,b=0,s=1){
 box(a,b,0,1.5*s,s,.08,3);box(a,b+.54*s,.47*s,1.52*s,.08,.98*s)
 for(let j=0;j<7;j++)line([a-.57*s,b+(.11*j-.34)*s,.06],[a+(.14+Math.sin(j)*.3)*s,b+(.11*j-.34)*s,.06],j%2?7:2)
 for(let k=0;k<5;k++)box(a,b+.49*s,(.18+.11*k)*s,1.24*s,.012,.05*s,1)
}
function watch(a,b,s){
 box(a,b,0,.45*s,1.5*s,.13*s,1);box(a,b,.09,.74*s,.84*s,.21*s,4)
 ring(a,b,.22,.3*s,6)
 const pulse=[[-.25,0],[-.12,0],[-.04,-.16],[.05,.13],[.13,0],[.25,0]]
 for(let i=1;i<pulse.length;i++)line(...pulse.slice(i-1,i+1).map(([x,y])=>[a+x*s,b+y*s,.25]),7)
}
function build(){
 lines=[];cloud=[]
 switch(index){
 case 0:case 9:cloud=face;break
 case 1:
 for(let j=0;j<4;j++)loop([[-1,-.37+j*.02,0],[0,-.37+j*.02,-.85],[1,-.37+j*.02,0],[0,-.37+j*.02,.85]],3)
 for(let j=0;j<12;j++)ring(0,-.29+.04*j,0,.54,2,true)
 line([.9,-.31,0],[.9,.36,0],7);box(.9,.44,0,.07,.23,.07,6)
 for(let j=0;j<3;j++)box(0,.39+j*.12,0,1.27,.11,.83,2+j)
 break
 case 2:laptop(0,-.14);ring(.37,.03,.5,.34,7);line([.6,.29,.5],[.96,.72,.5],7);break
 case 3:
 for(let j=0;j<7;j++)box(0,.56,-.9+j*.3,1.62,.09,.19,1)
 for(let i=-1;i<=1;i++)for(let j=-1;j<=1;j++){
 let a=i*.54,b=j*.6;line([a,.5,b],[a,-.18,b],7)
 for(let k=0;k<6;k++){let d=k%2?.24:-.24,f=.38-k*.09;loop([[a,f,b],[a+d*.6,f-.16,b+.08],[a+d,f-.18,b],[a+d*.6,f-.08,b-.07]],6)}
 }break
 case 4:
 for(let j=0;j<15;j++){let t=j/15,u=.32-.14*t;loop([[-.98,.12+t*.44,-u],[.69,.12+t*.44,-u],[1.22-.29*t,.12+t*.44,0],[.69,.12+t*.44,u],[-.98,.12+t*.44,u]],j===2?7:2)}
 box(-.71,-.18,0,.37,.58,.53,3);box(-.71,-.49,0,.49,.16,.7,4)
 for(let i=0;i<5;i++)box(-.89+.09*i,-.49,.36,.05,.07,.01,6)
 line([-.7,-.55,0],[-.7,-.89,0],7)
 for(let i=0;i<5;i++)for(let j=0;j<(i===4?1:2);j++)box(-.365+i*.247,.015-j*.21,0,.23,.19,.52,(i+j)%2?6:3)
 for(let j=0;j<7;j++)line([-.9+.25*j,.27,.32],[-.84+.25*j,.27,.32],7)
 break
 case 5:watch(-.78,0,.66);laptop(.65,0,.62)
 for(let j=0;j<3;j++)box(-.12,.22-j*.21,0,.37,.16,.38,6)
 line([-.54,0,0],[.22,0,0],7);break
 case 6:watch(0,0,1.25);for(let j=0;j<3;j++)ring(0,0,0,.78+.09*j,1+j,true);break
 case 7:box(0,0,0,1.84,1.26,.08,3)
 for(let j=0;j<3;j++){let a=(j-1)*.57;line([a-.22,-.49,.06],[a+.22,-.49,.06],7);for(let i=0;i<3-j;i++)box(a,-.27+i*.31,.1,.46,.22,.07,2+j*2)}break
 case 8:for(let j=0;j<4;j++){let v=.32+j*.36;box(-.69+.46*j,.7-v/2,0,.32,v,.45,j===3?7:j+1)}break
 }
}
function rebuild(){
 cancelAnimationFrame(frame)
 if(!canvas.offsetWidth)return
 mobile=innerWidth<=800
 w=canvas.clientWidth;h=canvas.clientHeight
 const scale=Math.min(2,devicePixelRatio)
 canvas.width=w*scale;canvas.height=h*scale;ctx.scale(scale,scale)
 x=w*(mobile?.5:.706);y=mobile?h*.557:h*.44
 r=mobile?Math.min((h-85)*.41,w*.34):Math.min(w*.203,h*.315)
 build();start=performance.now();last=0;draw(start)
}
function path(a,b,c,d,col){
 ctx.strokeStyle=col;ctx.beginPath();ctx.moveTo(a,b);ctx.lineTo(c,d);ctx.stroke()
}
function ellipse(rx,ry,angle,col,cy=y){
 ctx.strokeStyle=col;ctx.beginPath();ctx.ellipse(x,cy,rx,ry,angle,0,tau);ctx.stroke()
}
const matrix=new Matrix4(),v=new Vector3(),rot=new Euler()
function project(a,b,c){
 v.set(a,b,c).applyMatrix4(matrix)
 const s=r*4/(4-v.z)
 return [x+v.x*s,y+v.y*s]
}
function draw(now){
 if(!paused)frame=requestAnimationFrame(draw)
 if(last&&now-last<32)return
 if(last)clock+=Math.min(60,now-last)/1000
 last=now
 const t=clock,isFace=index===0||index===9
 const fade=paused?1:Math.min(1,(now-start)/650)
 ctx.clearRect(0,0,w,h)
 for(const [a,b,s] of stars){
 ctx.fillStyle='rgba(177,177,255,'+(.12+s*.55)+')';ctx.fillRect(a*w,b*h+Math.sin(t+a*38)*4,s*1.8,s*1.8)
 }
 ctx.lineWidth=.8
 const base=y+r*.99
 for(let i=-18;i<=18;i++)path(x+i*r*.11,base-r*.19,x+i*r*.48,base+r*.49,'#957cff16')
 for(let i=0;i<10;i++){let f=base-r*.19+i*i*r*.008;path(0,f,w,f,'#957cff16')}
 for(let i=0;i<5;i++)ellipse(r*(.8+i*.09),r*(.1+i*.016),0,['#b19aff99','#a487ff88','#6146eb66','#7767ed44','#967dff33'][i],base)
 let glow=ctx.createRadialGradient(x,0,0,x,0,r)
 glow.addColorStop(0,'#9566ffac');glow.addColorStop(1,'#6045ff00')
 ctx.save();ctx.translate(0,base);ctx.scale(1,.15);ctx.fillStyle=glow;ctx.fillRect(x-r,-r,r*2,r*2);ctx.restore()
 for(let j=0;j<3;j++){
 const angle=[-.51,.56,-.19][j],a=r*(1.46-j*.08),b=r*(.58+j*.18)
 ellipse(a,b,angle,'#ad96ff46')
 const u=t*.23+j*2.1+3.25
 ctx.save();ctx.translate(x,y);ctx.rotate(angle)
 ctx.shadowBlur=14;ctx.shadowColor=colors[j?6:3];ctx.fillStyle=colors[j?7:4]
 ctx.beginPath();ctx.arc(a*Math.cos(u),b*Math.sin(u),r*.015,0,tau);ctx.fill();ctx.restore()
 }
 const amount=(1-fade)**3
 rot.set(isFace?dy*.09:-.29+dy*.22,(isFace?.11:.38)*Math.sin(t*.55)+dx*.32+(isFace?0:-.29)+amount,0)
 matrix.makeRotationFromEuler(rot)
 ctx.globalAlpha=fade*.46
 for(const [a,b,c] of lines)path(...project(...a),...project(...b),colors[c])
 ctx.globalAlpha=fade
 const size=Math.max(.7,r/190)
 for(const [a,b,c,k,s,f] of cloud){
 const [u,q]=project(a+amount*(f-.5)*2,b+amount*Math.sin(f*70),c)
 ctx.fillStyle=colors[k];ctx.fillRect(u,q,size*s,size*s)
 }
 if(index>1&&index<8){
 const labels=[[],[],['TDD','Code review'],['Sensors','REST API'],['Wearables','Geofence'],['Watch','API','Grafana'],['MQTT','ADB'],['Backlog','UAT']][index]
 ctx.font='600 '+(mobile?11:13)+'px Manrope'
 ctx.textAlign='center'
 labels.forEach((label,i)=>{
 const sign=i===0?-1:1
 const u=x+sign*r*(i===2?.85:1.06),q=y+r*((i===0?-.54:i===1?-.72:.62)+.055*Math.sin(t*1.3+i))
 const width=ctx.measureText(label).width+22
 path(u,q,u-sign*r*.24,q+r*.18,'#84e7ff80')
 ctx.beginPath();ctx.roundRect(u-width/2,q-13,width,26,8)
 ctx.fillStyle='#14152e';ctx.fill();ctx.strokeStyle='#a9b8f58a';ctx.stroke()
 ctx.fillStyle='#cbfaff';ctx.fillText(label,u,q+4)
 })
 }
 ctx.globalAlpha=1
 if(index===5||index===4){
 for(let i=0;i<6;i++){
 const u=(t*.35+i/6)%1
 const [a,b]=project(-.7+1.4*u,index===4?-.81+u*.68-.4*Math.sin(u*Math.PI):-.36*Math.sin(u*Math.PI),.25)
 ctx.fillStyle='#acffff';ctx.fillRect(a,b,4,4)
 }}
}
window.addEventListener('scenechange',rebuild)
window.addEventListener('resize',rebuild)
window.addEventListener('pointermove',e=>{if(!paused){dx=e.clientX/innerWidth-.5;dy=e.clientY/innerHeight-.5}})
rebuild()
