const $=s=>document.querySelector(s)
const chapters=[
 ['Intro','Chennai, India','Abdul <br><em>Razzak.</em>','QA Engineer → Product Management','I test maritime safety systems, from the watch on a crew member’s wrist to the dashboard on shore.'],
 ['Education','2023 · Perundurai','Computer <em>Science.</em>','Nandha College of Technology','I graduated with a B.E. in Computer Science in 2023, with a CGPA of 7.98 out of 10. My next step was learning how to test software in a working team.'],
 ['First role','Jul – Dec 2023 · Bangalore','Finding <em>defects.</em>','QA Intern · Kodnest Technology','I documented more than 20 bugs and joined code reviews. Test-driven development showed me how an expected result can guide a feature before anyone builds it.','TDD|Code review'],
 ['Agri IoT','Jul – Dec 2024 · Coimbatore','Smarter <em>irrigation.</em>','Quality Analyst · Mobitech','What happens when a farmer overrides an automated watering schedule? I tested sensor inputs, weather data and manual controls across 150+ test cases.','IoT|Postman|REST APIs',2],
 ['Maritime','Mar 2025 – Present · Chennai','Crew <em>safety.</em>','QA Engineer · Circle Digital Ventures','At SOL-X, I work with clients and engineers to define how safety alerts should behave. I test what the crew sees on a watch and what the operations team sees on shore.','Geofencing|Health alerts|Jira',0],
 ['Data flow','SOL-X · API testing','Watch to <em>dashboard.</em>','Fleet monitoring','I trace records from connected devices through APIs and database queries to dashboard charts. I check that the right vessel, time and filters produce the right numbers.','Postman|PostgreSQL|Grafana',1],
 ['Tooling','SOL-X · Automation','Tools for <em>testers.</em>','Two internal tools for the QA team','I built a decoder for unreadable MQTT payloads and a stress testing framework for Android watches. I’m also learning Playwright with JavaScript.','MQTT|ADB|JavaScript',3],
 ['Product','Next step · Associate Product Manager','From QA to <em>product.</em>','Turning requirements into decisions','When a crew member enters a restricted zone, who should receive an alert, and when? I work with stakeholders to turn questions like these into acceptance criteria. I want to bring that experience to an APM role.','Requirements|Agile|UAT'],
 ['Impact','Selected results','Measured <em>impact.</em>','15% shorter delivery cycles at Mobitech','Three process improvements helped shorten cycle time. At SOL-X, I validated over 1,000 daily IoT data points and tracked defects against resolution targets.','99.9% sync accuracy|95% fixed within SLA'],
 ['Contact','Chennai, India','Let’s <em>talk.</em>','Open to QA and Associate Product Manager roles','Interested in connected devices, B2B software or improving release quality? I’d love to hear from you.']
]
const id=i=>chapters[i][0].toLowerCase().replaceAll(' ','-')
const footer=$('footer'),audio=$('audio'),dialog=$('dialog')
let index=0,paused=matchMedia('(prefers-reduced-motion: reduce)').matches
const contact='<a class="primary" href="mailto:'+PROFILE.email+'">Email me ↗</a><a href="'+PROFILE.linkedin+'">LinkedIn ↗</a>'
const detail=p=>'<h3>'+p.title+'</h3><p>'+p.description+'</p><b>'+p.metric+' '+p.metricLabel+'</b><ul>'+p.features.map(f=>'<li>'+f+'</li>').join('')+'</ul><div class="tags">'+p.tech.join(' · ')+'</div>'
$('#summary').innerHTML='<div class="tag">Chennai · India</div><h2>Abdul Razzak R</h2><h3>QA Engineer · Seeking Associate Product Manager roles</h3><p>I work on SOL-X at Circle Digital Ventures. I clarify client requirements, define acceptance criteria and test connected devices, APIs and dashboards. I’m looking for an APM role in B2B software.</p><div class="actions">'+contact+'<a href="resume.pdf" download>Download resume ↓</a></div><div class="grid">'+ACHIEVEMENTS.slice(0,4).map(a=>'<div><h3>'+a.value+a.suffix+' '+a.label+'</h3><p>'+a.detail+'</p></div>').join('')+'</div><h3>Experience & education</h3><div class="grid">'+[...EXPERIENCE].reverse().map(e=>'<div><small>'+e.date+'</small><h3>'+e.title+'</h3>'+e.place+'<p>'+e.detail+'</p></div>').join('')+'</div><h3>Selected projects</h3><div class="grid">'+PROJECTS.map(p=>'<div>'+detail(p)+'</div>').join('')+'</div><h3>Skills</h3>'+SKILL_GROUPS.map(g=>'<p><b>'+g.name+'</b><br>'+g.skills.join(' · ')+'</p>').join('')+'<div class="actions">'+contact+'</div>'
footer.innerHTML=chapters.map((c,i)=>'<button><small>'+String(i+1).padStart(2,'0')+'</small>'+c[0]+'</button>').join('')
function go(i){location.hash=id((i+chapters.length)%chapters.length)}
Array.from(footer.children).forEach((b,i)=>b.onclick=()=>go(i))
$('#prev').onclick=()=>go(index-1)
$('#next').onclick=()=>go(index+1)
$('#quick').onclick=()=>location.hash='recruiter'
$('#experience').onclick=()=>go(index)
function animateHeading(heading){
 heading.setAttribute('aria-label',heading.textContent)
 let order=0
 const walker=document.createTreeWalker(heading,NodeFilter.SHOW_TEXT)
 const nodes=[]
 while(walker.nextNode())nodes.push(walker.currentNode)
 for(const node of nodes){
  const parts=node.data.split(/(\s+)/).map(word=>{
   if(!word.trim())return word
   const group=document.createElement('span')
   group.className='word'
   group.setAttribute('aria-hidden','true')
   const chars=Array.from(word)
   chars.forEach((char,i)=>{
    const letter=document.createElement('span')
    letter.textContent=char
    letter.style.setProperty('--order',order++)
    letter.style.setProperty('--shade',i/Math.max(1,chars.length-1)*100+'%')
    group.append(letter)
   })
   group.onpointerenter=e=>{
    if(e.buttons||paused||e.pointerType==='touch'||matchMedia('(prefers-reduced-motion: reduce)').matches)return
    Array.from(group.children).forEach((letter,i)=>{
     if(letter.getAnimations().length)return
     letter.animate([0,-9,5,-2,0].map(angle=>({rotate:angle+'deg'})),
      {duration:670,delay:i*32,easing:'ease-in-out'})
    })
   }
   return group
  })
  node.replaceWith(...parts)
 }
 pianoHeading(heading)
}
function motion(){
 document.body.classList.toggle('still',paused)
 if(paused)document.querySelectorAll('article .word span').forEach(el=>el.getAnimations().forEach(a=>a.cancel()))
 $('#motion').textContent=paused?'▶':'Ⅱ'
 $('#motion').ariaLabel=paused?'Play animation':'Pause animation'
 window.dispatchEvent(new Event('scenechange'))
}
$('#motion').onclick=()=>{paused=!paused;motion()}
function render(){
 audio.pause();audio.currentTime=0
 const quick=location.hash==='#recruiter'
 $('#quick').ariaPressed=String(quick);$('#experience').ariaPressed=String(!quick)
 $('#summary').hidden=!quick;$('#stage').hidden=quick
 window.scrollTo(0,0)
 if(quick){motion();return}
 index=Math.max(0,chapters.findIndex((_,i)=>'#'+id(i)===location.hash))
 const [label,tag,title,role,desc,tags,project]=chapters[index]
 const action=index===9?contact:'<button class="primary" id="advance">'+(index===0?'Start journey':project!=null?'View project':'Continue')+' →</button>'+(index===0?'<button class="listen"><i>▶</i> Play intro</button>':project!=null?'<button id="skip">Continue →</button>':'')
 $('article').innerHTML='<div class="enter"><div class="tag">'+tag+'</div><h'+(index?2:1)+'>'+title+'</h'+(index?2:1)+'><h3>'+role+'</h3><p>'+desc+'</p>'+(tags?'<div class="tags">'+tags.split('|').map(t=>'<span>'+t+'</span>').join('')+'</div>':'')+'<div class="actions">'+action+'</div></div>'
 animateHeading($('article h1, article h2'))
 if($('#advance'))$('#advance').onclick=()=>{if(project==null)return go(index+1);$('dialog div').innerHTML=detail(PROJECTS[project]);dialog.showModal()}
 if($('#skip'))$('#skip').onclick=()=>go(index+1)
 const play=$('.listen')
 if(play)play.onclick=async()=>{if(!audio.paused)return audio.pause();try{await audio.play()}catch{play.textContent='Audio unavailable'}}
 Array.from(footer.children).forEach((b,i)=>b.setAttribute('aria-current',String(i===index)))
 footer.style.setProperty('--progress','calc((100% - 54px) * '+(index/9)+')')
 footer.style.setProperty('--mobile',index*96+'px')
 footer.scrollLeft=footer.children[index].offsetLeft-footer.clientWidth/2+48
 $('#count').textContent=String(index+1).padStart(2,'0')+' / 10'
 motion()
}
audio.onplay=audio.onpause=()=>{if($('.listen'))$('.listen').innerHTML=audio.paused?'<i>▶</i> Play intro':'<i>Ⅱ</i> Pause intro'}
window.onhashchange=render
window.onkeydown=e=>{if(!dialog.open&&!$('#stage').hidden&&['ArrowRight','ArrowLeft'].includes(e.key)){e.preventDefault();go(index+(e.key==='ArrowRight'?1:-1))}}
let last=0
window.addEventListener('wheel',e=>{
 if(dialog.open||$('#stage').hidden||innerWidth<=800||e.ctrlKey||Math.abs(e.deltaY)<6||document.documentElement.scrollHeight>innerHeight+2)return
 const now=performance.now()
 if(now-last>850){last=now;go(Math.min(9,Math.max(0,index+Math.sign(e.deltaY))))}
},{passive:true})
render()
