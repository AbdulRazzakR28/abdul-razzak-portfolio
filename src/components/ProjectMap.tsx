import {useState} from 'react'
import {Ship,ChartNoAxesCombined,Sprout,Terminal,Network,Check} from 'lucide-react'
import {PROJECTS} from '../lib/data'

const icons=[Ship,ChartNoAxesCombined,Sprout,Terminal]
const names=['SOL-X Safety','Fleet Monitoring','DCON Ag','QA Tooling']
const branches=[
 'M50 50H30Q25 50 25 44V25','M50 50H70Q75 50 75 44V25',
 'M50 50H30Q25 50 25 56V75','M50 50H70Q75 50 75 56V75'
]

export default function ProjectMap(){
 const [selected,select]=useState(0)
 const project=PROJECTS[selected]
 return <div className="project-layout">
  <div className="network-panel" role="group" aria-label="Choose a project to explore">
   <svg className="traces" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
    {branches.map((d,i)=><path key={d} d={d} vectorEffect="non-scaling-stroke" stroke={i===selected?'#bba5ff':'#625c86'}/>)}
    <path d={branches[selected]} vectorEffect="non-scaling-stroke" className="signal"/>
   </svg>
   <div className="hub"><Network size={21}/>QA × Product</div>
   {PROJECTS.map((item,i)=>{
    const Icon=icons[i]
    return <button key={item.title} className="node" aria-label={item.title} aria-pressed={selected===i} aria-controls="project-info" onClick={()=>select(i)}>
     <Icon size={23}/><span>{names[i]}</span>{i===selected&&<Check className="node-check" size={15}/>}
    </button>
   })}
  </div>
  <div id="project-info" aria-live="polite" aria-atomic="true">
   <article className={'case c'+selected} key={selected}>
    <div className="label">0{selected+1} / {project.kicker}</div>
    <h3>{project.title}</h3><p>{project.description}</p>
    <ul>{project.features.map(f=><li key={f}>{f}</li>)}</ul>
    <div className="chips">{project.tech.map(t=><span key={t}>{t}</span>)}</div>
   </article>
  </div>
 </div>
}
