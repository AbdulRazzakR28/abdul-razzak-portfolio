'use client'
import {useEffect,useRef} from 'react'
const stack=['Postman','Jira','GitHub','Grafana','Swagger','PostgreSQL','Supabase','MQTT']
export default function Sculpture({still}:{still:boolean}){
 const paused=useRef(still),angle=useRef(0)
 useEffect(()=>{paused.current=still},[still])
 const host=useRef<HTMLDivElement>(null)
 useEffect(()=>{
 const box=host.current!;let dead=false,clean=()=>{};
 import('three').then(T=>{
 if(dead)return
 const canvas=document.createElement('canvas')
 if(!canvas.getContext('webgl2',{antialias:true,alpha:true}))return
 const renderer=new T.WebGLRenderer({canvas,alpha:true,antialias:true})
 renderer.setPixelRatio(Math.min(devicePixelRatio,2))
 const scene=new T.Scene(),camera=new T.OrthographicCamera(-4,4,4,-4,.1,40);camera.position.z=12
 const point=(t:number)=>{
 const a=t*Math.PI*4.4
 return new T.Vector3(2.55*Math.sin(a),3-6*t,2.55*Math.cos(a))
 }
 const curve=new T.CatmullRomCurve3(Array.from({length:221},(_,i)=>point(i/220)))
 const geo=new T.TubeGeometry(curve,1440,.19,32,false)
 const badges=Array.from(box.querySelectorAll<HTMLElement>('.tool-orbit'))
 const nodes=stack.map((_,i)=>point((i+.5)/stack.length))
 const pos=geo.attributes.position,normal=geo.attributes.normal
 for(let i=0;i<pos.count;i++){const a=geo.attributes.uv.getX(i)*Math.PI*2*180;const r=.054*Math.cos(a);pos.setXYZ(i,pos.getX(i)+r*normal.getX(i),pos.getY(i)+r*normal.getY(i),pos.getZ(i)+r*normal.getZ(i))}
 geo.computeVertexNormals()
 const mat=new T.ShaderMaterial({vertexShader:`varying vec3 N;varying vec3 P;varying vec2 V;void main(){N=normalMatrix*normal;P=(modelViewMatrix*vec4(position,1.)).xyz;V=uv;gl_Position=projectionMatrix*vec4(P,1.);}`,fragmentShader:`varying vec3 N;varying vec3 P;varying vec2 V;
 void main(){vec3 n=normalize(N);float lum=dot(n,normalize(vec3(-.42,.82,.58)))*.5+.5;
 vec3 col=mix(vec3(.105,.035,.37),vec3(.43,.24,.97),smoothstep(.05,.64,lum));
 col=mix(col,vec3(.8,.74,1.),smoothstep(.6,1.,lum));
 col=mix(col,vec3(.16,.68,1.),smoothstep(.1,1.,n.x)*.76);
 col=mix(col,vec3(1.,.53,.74),pow(max(0.,-n.x*.86-n.y*.46),3.)*.9);
 col+=vec3(.42,.43,.44)*pow(max(0.,dot(n,normalize(vec3(-.24,.42,1.)))),16.);
 col+=vec3(.2,.18,.33)*pow(1.-abs(n.z),3.);
 col*=.84+.16*cos(V.x*1130.973);col*=.92+.08*clamp((P.z+13.)*.5,0.,1.);gl_FragColor=vec4(col,1.);}`})
 const mesh=new T.Mesh(geo,mat);scene.add(mesh);box.append(canvas)
 const size=()=>{let w=box.clientWidth,h=box.clientHeight;if(!w||!h)return;renderer.setSize(w,h);const d=4.03;camera.left=-d*Math.max(1,w/h);camera.right=-camera.left;camera.top=d*Math.max(1,h/w);camera.bottom=-camera.top;camera.updateProjectionMatrix()}
 const ro=new ResizeObserver(size);ro.observe(box);size()
 let last=0,drag=false,old=0,frame=0,visible=true
 const move=(e:PointerEvent)=>{if(drag){angle.current+=(e.clientX-old)*.012;old=e.clientX}}
 const down=(e:PointerEvent)=>{drag=true;old=e.clientX;canvas.setPointerCapture(e.pointerId)}
 const up=()=>{drag=false;}
 canvas.onpointermove=move;canvas.onpointerdown=down;canvas.onpointerup=canvas.onpointercancel=canvas.onpointerleave=up
 const io=new IntersectionObserver(([e])=>visible=e.isIntersecting);io.observe(box)
 const draw=(time:number)=>{frame=requestAnimationFrame(draw);const dt=Math.min(50,time-last);last=time
 if(!visible)return
 if(!paused.current&&!drag)angle.current+=dt*.00039
 mesh.rotation.set(.015,angle.current,-.19,'ZXY')
 mesh.updateMatrixWorld()
 badges.forEach((badge,i)=>{
 const world=nodes[i].clone().applyMatrix4(mesh.matrixWorld)
 const depth=(world.z+3.1)/6.2
 const v=world.project(camera)
 badge.style.left=(50+50*v.x)+'%'
 badge.style.top=(50-50*v.y)+'%'
 badge.style.transform='translate(-50%,-50%) scale('+(.74+.27*depth)+')'
 badge.style.zIndex=String(1+Math.round(depth*100))
 badge.style.opacity=String(.65+.35*depth)
 })
 renderer.render(scene,camera);box.classList.add('loaded')};draw(0)
 clean=()=>{cancelAnimationFrame(frame);io.disconnect();ro.disconnect();geo.dispose();mat.dispose();renderer.dispose();canvas.remove();box.classList.remove('loaded')}
 }).catch(()=>{});return()=>{dead=true;clean()}
 },[])
 return <div ref={host} className="sculpt" role="img" aria-label={'Rotating technology spiral featuring '+stack.join(', ')+'. Drag horizontally to rotate.'}>
 {stack.map((name,i)=><span className="tool-orbit" key={name} style={{left:(25+i%2*50)+'%',top:(12+Math.floor(i/2)*19)+'%'}}><i style={{maskImage:'url('+(process.env.NEXT_PUBLIC_BASE_PATH || '')+'/logos/'+name.toLowerCase()+'.svg)'}}/>{name}</span>)}
 </div>
}
