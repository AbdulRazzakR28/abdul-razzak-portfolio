// Pentatonic intervals let neighbouring keys ring together.
const pianoButton=document.querySelector('#piano')
let keysMuted=false, pianoContext, pianoBus
pianoButton.onclick=()=>{
 keysMuted=!keysMuted
 pianoButton.ariaPressed=String(keysMuted)
 pianoButton.title=pianoButton.ariaLabel=keysMuted?'Enable piano sound':'Mute piano sound'
 if(pianoBus)pianoBus.gain.setTargetAtTime(keysMuted?0:.24,pianoContext.currentTime,.012)
}

function unlockKeys(){
 const AudioEngine=window.AudioContext||window.webkitAudioContext
 if(!AudioEngine||keysMuted)return
 if(!pianoContext){
  pianoContext=new AudioEngine()
  pianoBus=pianoContext.createGain()
  pianoBus.gain.value=.24
  pianoBus.connect(pianoContext.destination)
 }
 if(pianoContext.state!=='running')pianoContext.resume().catch(()=>{})
}
function soundKey(i){
 if(keysMuted||!pianoContext)return
 const pitch=[0,2,4,7,9,12,14,16,19,21,24,21,19,16,14,12,9,7,4,2]
 const hz=261.626*2**(pitch[i%pitch.length]/12)
 const t=pianoContext.currentTime
 // Upper partials decay quickly, leaving the fundamental ringing.
 for(const [ratio,level,duration] of [[1,.59,1.45],[2.002,.23,.83],[3.006,.11,.49],[4.014,.055,.26],[6.04,.032,.12]]){
  const tone=pianoContext.createOscillator(),env=pianoContext.createGain()
  tone.frequency.value=hz*ratio
  env.gain.setValueAtTime(0,t)
  env.gain.linearRampToValueAtTime(level,t+.006)
  env.gain.exponentialRampToValueAtTime(level*.32,t+.085)
  env.gain.exponentialRampToValueAtTime(.0001,t+duration)
  tone.connect(env).connect(pianoBus)
  tone.start(t);tone.stop(t+duration+.02)
 }
}
function pianoHeading(heading){
 const keys=[...heading.querySelectorAll('.word>span')].filter(el=>/\p{L}/u.test(el.textContent))
 let held=null,previous=-1,boxes
 heading.title='Drag across the letters to play piano'
 function strike(i){
  const key=keys[i]
  soundKey(i)
  key.classList.add('lit')
  clearTimeout(key.fade)
  key.fade=setTimeout(()=>key.classList.remove('lit'),320)
  if(document.body.classList.contains('still')||matchMedia('(prefers-reduced-motion: reduce)').matches)return
  key.swing?.cancel()
  key.swing=key.animate([{translate:'0 0',rotate:'0deg'},{translate:'0 .09em',rotate:'-8deg'},{translate:'0 -.03em',rotate:'5deg'},{translate:'0 0',rotate:'0deg'}],{duration:420,easing:'ease-out'})
 }
 function slide(e){
  if(held!==e.pointerId)return
  const i=boxes.findIndex(b=>e.clientX>=b.left&&e.clientX<b.right&&e.clientY>=b.top&&e.clientY<b.bottom)
  if(i<0||i===previous)return
  if(previous>=0&&Math.abs(boxes[i].top-boxes[previous].top)<boxes[i].height*.45){
   const step=Math.sign(i-previous)
   for(let k=previous+step;k!==i;k+=step)strike(k)
  }
  strike(i);previous=i
 }
 heading.onpointerdown=e=>{
  if(!e.isPrimary||e.button!==0)return
  unlockKeys()
  boxes=keys.map(key=>key.getBoundingClientRect())
  held=e.pointerId;previous=-1
  heading.setPointerCapture(held)
  slide(e)
 }
 heading.onpointermove=slide
 heading.onlostpointercapture=heading.onpointercancel=heading.onpointerup=()=>{held=null;previous=-1}
}
