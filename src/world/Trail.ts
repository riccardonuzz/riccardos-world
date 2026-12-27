import { blocks } from "./blocks"
import { experiences } from "../content/portfolio"

const stone="#eed2a1", lime="#fff1cd", blue="#28688a", wood="#93543a"
const step=.594
const start=13.26
const climb=(i:number)=>Math.max(0,Math.min(6,Math.floor((i-8)/2)))*.21
const bend=(i:number)=>2-1.6*Math.sin(Math.PI*Math.max(0,i-10)/13)**2

// The walker and the tile centres share the same elevation and bend.
export function trailPoint(t:number, entryZ:number) {
  const i=t*23
  const n=Math.floor(i)
  const lift=Math.max(0,Math.min(1,(i-n-.25)*2))
  return {
    x:start+i*step,
    y:climb(n)+(climb(n+1)-climb(n))*lift,
    z:bend(i)+(entryZ-bend(0))*Math.max(0,1-i),
    yaw:Math.atan2(step,bend(i+.5)-bend(i-.5))
  }
}

export const markers=[3,8,12,16,20,23].flatMap((index, slot) => {
  const job = experiences.find(job => job.trailSlot === slot + 1)
  if (!job) return []
  const name = job.signLabel || job.company
  const width = Math.min(2.6, Math.max(1.58, name.length * .22 + .3))
  return [{index,name,width,slot:slot+1}]
})

export function markerPosition(i:number):[number,number,number]{
  return [start+i*step,climb(i)+(i===20?3.29:1.83),bend(i)-(i===23?1.99:1.13)]
}

export function careerTrail(){
  const {box:b,finish}=blocks()

  function post(x:number,y:number,z:number){
    b(x,y+.38,z,.18,.79,.18,wood)
    b(x,y+.8,z,.25,.13,.25,stone)
  }
  function milestone(x:number,y:number,z:number){
    b(x,y+.42,z,.42,.84,.42,stone,.065)
    b(x,y+.9,z,.54,.16,.54,lime)
    b(x,y+1.14,z,.34,.34,.34,blue,.055,Math.PI/4)
    b(x,y+1.14,z+.18,.13,.13,.04,lime,.02,Math.PI/4)
  }
  // Wooden crossing from the village, with six ceramic markers along the route.
  for(let i=3;i<10;i++){
    const x=start+i*step
    b(x,-.1,2,.585,.27,2.24,i%2?"#bb7249":"#d49966")
    for(const s of [-1,1]){
      if(i%2) post(x,0,2+s)
      b(x,s<0?.58:.27,2+s,.61,.104,.11,wood)
      if(i===4||i===8) b(x,-.62,2+s*.82,.34,1.15,.34,wood)
    }
  }

  function cypress(x:number,y:number,z:number,h:number){
    b(x,y+.5,z,.29,1,.29,wood)
    for(let i=0;i<3;i++){
      const w=1.12-.24*i
      b(x,y+.69+h*(.25+i*.27),z,w,h*.53,w,["#487453","#588342","#739944"][i],.2)
    }
  }
  function flowers(x:number,y:number,z:number){
    for(let i=-1;i<=1;i++){
      b(x+i*.19,y+.2,z,.17,.4,.19,"#588342",.06,-i*.38)
      b(x+i*.25,y+.42,z,.16,.18,.16,i?lime:"#ef8759")
    }
  }
  for(let i=1;i<=23;i++){
    const x=start+i*step, y=climb(i), z=bend(i)
    if(i>=10){
      b(x,(y-1.14)/2,0,step,y+.98,7.35,"#d49966",.05)
      b(x,y-.12,0,step,.24,7.44,"#a9c860",.065)
      for(let j=0;j<3+Math.round(y/.21);j++)
        b(x,y-.35-j*.245,3.65,step-.01,.24,.31,(i+j)%3?stone:"#edbc85",.042)
      if(i%3===1) flowers(x,y,3.07)
      if(i%2===0) cypress(x,y,-2.36+(i%3)*.48,1.35+(i%4)*.43)
      if(i%3===0) flowers(x,y,z-1.23)
    }
    const turn=Math.atan2(bend(i+1)-bend(i-1),2*step)
    if(i<3||i>=10){
      b(x,y+.03,z,step,.145,1.82,lime,.024)
    }
    b(x,y+.049,z,step,.115,.56+Math.abs(Math.sin(turn))*.35,blue,.018)
    for(const s of [-1,1]) b(x,y+.11,z+s*.07,.24,.02,.055,lime,.01,0,s*.68-turn)
    if(markers.some(marker=>marker.index===i)){
      const [,top,back]=markerPosition(i)
      milestone(x,y,back)
      b(x,(top+y+1)/2,back,.14,top-y-1,.14,wood)
    }
  }
  return finish()
}
