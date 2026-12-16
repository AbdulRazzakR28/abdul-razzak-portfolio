'use client'
import {useState,useRef,useEffect} from 'react'
import {PROFILE as p,NAV,SKILL_GROUPS,PROJECTS,EXPERIENCE,ACHIEVEMENTS} from '../lib/data'
import Sculpture from './Sculpture'
import {TechLogo} from './TechLogo'
function Arrow({down=false}:{down?:boolean}){return <svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true" style={{rotate:down?'135deg':'0deg'}}><path d="M5 19 19 5M5 5h14v14"/></svg>}
function Title({i,name,children}:{i:number,name:string,children:React.ReactNode}){return <div className="title"><div className="label">0{i} / {name}</div><h2>{children}</h2></div>}
export default function Studio(){
 const [menu,setMenu]=useState(false),[still,setStill]=useState(false),[flip,setFlip]=useState(false),[group,setGroup]=useState(0),[work,setWork]=useState(0),[copy,setCopy]=useState('Copy email'),[active,setActive]=useState('')
 const dlg=useRef<HTMLDialogElement>(null),vid=useRef<HTMLVideoElement>(null)
 useEffect(()=>{setStill(matchMedia('(prefers-reduced-motion:reduce)').matches);const keys=(e:KeyboardEvent)=>{if(e.key==='Escape')setMenu(false)};window.addEventListener('keydown',keys)
 const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting)e.target.classList.add('seen')}),{threshold:.04});document.querySelectorAll('.enter').forEach(e=>io.observe(e))
 const scroll=()=>{let n='';for(const item of NAV)if(document.getElementById(item.toLowerCase())!.getBoundingClientRect().top<innerHeight*.45)n=item;setActive(n)};scroll();window.addEventListener('scroll',scroll,{passive:true});return()=>{io.disconnect();window.removeEventListener('keydown',keys);window.removeEventListener('scroll',scroll)}},[])
 useEffect(()=>{
   if(still)return
   let last:HTMLElement|null=null
   function reset(){
     if(last){
       last.classList.remove('tracking')
       for(const key of ['--pitch','--yaw','--light-x','--light-y'])last.style.removeProperty(key)
       last=null
     }
   }
   function move(e:PointerEvent){
     if(e.pointerType==='touch'||!(e.target instanceof Element))return
     const card=e.target.closest<HTMLElement>('.tiles>div,.case,.deck article,.numbers a,.path article,.choices button,.portrait')
     if(card!==last)reset()
     if(!card)return
     last=card
     const r=card.getBoundingClientRect()
     const x=Math.min(1,Math.max(0,(e.clientX-r.left)/r.width))
     const y=Math.min(1,Math.max(0,(e.clientY-r.top)/r.height))
     const tilt=Math.min(14,3600/r.width)
     card.style.setProperty('--pitch',(0.5-y)*tilt+'deg')
     card.style.setProperty('--yaw',(x-0.5)*tilt+'deg')
     card.style.setProperty('--light-x',x*100+'%')
     card.style.setProperty('--light-y',y*100+'%')
     card.classList.add('tracking')
   }
   document.addEventListener('pointermove',move)
   document.addEventListener('pointerleave',reset)
   window.addEventListener('blur',reset)
   return ()=>{
     reset()
     document.removeEventListener('pointermove',move)
     document.removeEventListener('pointerleave',reset)
     window.removeEventListener('blur',reset)
   }
 },[still])
 const project=PROJECTS[work]
 return <div className={still?'studio still':'studio'} id="top"><header><div className="wrap bar"><a href="#top" className="brand" onClick={()=>setMenu(false)}><span className="mark">ar<span>.</span></span>Abdul Razzak</a><nav className={menu?'show':''}>{NAV.slice(0,5).map(n=><a key={n} className={active===n?'active':''} onClick={()=>setMenu(false)} href={'#'+n.toLowerCase()}>{n}</a>)}</nav><div className="tools"><button className="motion" title={still?'Enable motion':'Pause motion'} aria-label={still?'Enable motion':'Pause motion'} onClick={()=>setStill(!still)}>{still?'▶':'Ⅱ'}</button><a className="dark btn" href="#contact" onClick={()=>setMenu(false)}>Let’s talk <Arrow/></a><button className="menu" aria-expanded={menu} onClick={()=>setMenu(!menu)}>{menu?'Close':'Menu'}</button></div></div></header>
 <main><section className="hero wrap"><div className="intro"><div className="location"><i/> Chennai, India</div><h1>Abdul<br/>Razzak<span>.</span></h1><h3>QA Engineer <span>×</span> Product Management</h3><p>I turn client requirements into testable features for maritime safety, connected devices and B2B software.</p><div className="row"><a href="#work" className="btn purple">Explore my work <Arrow down/></a><button className="play" onClick={()=>{dlg.current?.showModal();vid.current?.play().catch(()=>{})}}><span>▶</span> Watch intro <small>0:10</small></button></div></div>
 <div className="art"><Sculpture still={still}/><b className="star">✳</b><div className="art-note">↔ &nbsp; Drag to rotate</div></div></section>
 <dialog ref={dlg} onClose={()=>vid.current?.pause()} aria-label="Video introduction"><div className="dialogbar">Abdul Razzak R · Introduction<button onClick={()=>dlg.current?.close()} aria-label="Close introduction">✕</button></div><video ref={vid} controls playsInline preload="none" src={(process.env.NEXT_PUBLIC_BASE_PATH || '') + '/hero/hero.mp4'}/></dialog>
 <div className="ribbon"><div className="wrap numbers">{[ACHIEVEMENTS[4],ACHIEVEMENTS[0],ACHIEVEMENTS[2],ACHIEVEMENTS[1]].map(a=><a href="#achievements" key={a.label}><strong>{a.value}{a.suffix}</strong><span>{a.label}</span></a>)}</div></div>
 <section id="about" className="wrap block split enter"><div><Title i={1} name="About">From QA to <em>product.</em></Title><p className="lead">I’m a QA Engineer at Circle Digital Ventures, working on SOL-X. I’m moving into Associate Product Management.</p><p>Before development starts, I work with clients, designers and engineers to clarify requirements and define acceptance criteria. During testing, I follow data from a wearable through the API to the dashboard to see whether the feature works as intended.</p><div className="row"><a className="btn dark" href={(process.env.NEXT_PUBLIC_BASE_PATH || '') + '/resume.pdf'} download>Resume ↓</a><a className="link" href={p.linkedin}>LinkedIn <Arrow/></a></div></div><div className="portrait"><button className={'badge '+(flip?'turned':'')} onClick={()=>setFlip(!flip)} aria-pressed={flip} aria-label="Flip profile card"><span className="face"><img src={(process.env.NEXT_PUBLIC_BASE_PATH || '') + '/portrait-bust.webp'} alt="Abdul Razzak R"/><b>{p.name}</b><small>QA Engineer · SOL-X</small><i>↻</i></span><span className="face back"><b>Chennai, India</b><span>B.E. Computer Science<br/>Nandha College of Technology<br/>CGPA 7.98 / 10</span><span>English · Tamil · Malayalam</span><i>↻</i></span></button></div></section>
 <section id="skills" className="tint"><div className="block wrap enter"><Title i={2} name="Skills">My <em>tools.</em></Title><div className="tabs">{SKILL_GROUPS.map((g,i)=><button key={g.name} aria-pressed={group===i} onClick={()=>setGroup(i)}>{g.name}</button>)}</div><div className="tiles" key={group}>{SKILL_GROUPS[group].skills.map((s,i)=><div key={s} style={{animationDelay:i*32+'ms'}}><span className="tile-icon"><TechLogo name={s} small/></span><span className="tile-name">{s}</span></div>)}</div></div></section>
 <section id="work" className="wrap block enter"><Title i={3} name="Selected work">Projects in <em>focus.</em></Title><div className="workgrid"><div className="choices">{PROJECTS.map((v,i)=><button key={v.title} aria-pressed={i===work} onClick={()=>setWork(i)}><small>0{i+1}</small>{v.title}<Arrow/></button>)}</div><article className={'case c'+work} key={work}><div className="label">{project.kicker}</div><h3>{project.title}</h3><p>{project.description}</p><ul>{project.features.map(f=><li key={f}>{f}</li>)}</ul><div className="chips">{project.tech.map(t=><span key={t}>{t}</span>)}</div></article></div></section>
 <section id="experience" className="night"><div className="wrap block enter"><Title i={4} name="Experience & education">My <em>path.</em></Title><div className="path">{EXPERIENCE.map(x=><article key={x.title}><small>{x.date}</small><div><h3>{x.title}</h3><b>{x.place}</b><p>{x.detail}</p></div></article>)}</div></div></section>
 <section id="achievements" className="wrap block enter"><Title i={5} name="Achievements">Measured <em>impact.</em></Title><div className="deck">{ACHIEVEMENTS.map((a,i)=><article key={a.label} className={'c'+i}><strong>{a.value}{a.suffix}</strong><h3>{a.label}</h3><p>{a.detail}</p></article>)}</div></section>
 <section id="contact"><div className="wrap block"><div className="label">06 / Contact</div><h2>Let’s <em>talk.</em> <span aria-hidden="true">✳</span></h2><div className="row"><a className="mail" href={'mailto:'+p.email}>{p.email}</a><button className="btn dark" aria-live="polite" onClick={async()=>{try{await navigator.clipboard.writeText(p.email);setCopy('Copied ✓')}catch{setCopy('Select the email to copy')}setTimeout(()=>setCopy('Copy email'),2500)}}>{copy}</button></div><div className="row"><a href="tel:+918760061017">{p.phone}</a><a className="link" href={p.linkedin}>LinkedIn <Arrow/></a><a href={(process.env.NEXT_PUBLIC_BASE_PATH || '') + '/resume.pdf'} download>Resume ↓</a></div></div></section></main><footer className="wrap">© 2026 Abdul Razzak R<a href="#top">Back to top ↑</a></footer></div>
}
