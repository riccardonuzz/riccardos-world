import { blocks } from "./blocks"
import { trailPoint } from "./Trail"
import { CatmullRomCurve3, Vector3 } from "three"
import { projectsByStation } from "../content/portfolio"

const entrance=trailPoint(1,2)
const step=.594
const doorX=entrance.x+5*step
const front=1.27
const aisle=.14
export const extraDepth=3*.7
const lime="#fff1cd",stone="#eed2a1",blue="#28688a",wood="#93543a"
const clay="#db6641",ink="#19343a",water="#a3d9d3",sage="#92b47a"

export const labStations=[
  {x:29.45,z:-3.48},
  {x:31.12,z:-2.36},
  {x:33.52,z:-3.6},
  {x:35.08,z:-2.36}
].map((position, index) => {
  const project = projectsByStation[index]
  return {...position, label: project?.signLabel || project?.name || ""}
})
const ramp=(t:number,a:number,b:number)=>Math.max(0,Math.min(1,(t-a)/(b-a)))

// Approach each desk from the aisle, clear of the .705-deep front edge and swinging arms.
const stop=(i:number,offset=0)=>[labStations[i].x+offset,labStations[i].z+1.43]
const tour=new CatmullRomCurve3([
  [doorX,aisle],[29.38,-1.12],stop(0,-.17),[29.55,-1.45],
  [30.16,-.71],stop(1),[32.04,-.65],[32.84,-1.31],
  stop(2,-.4),[33.5,-1.46],[34.1,-.72],stop(3),
  [35.44,-.38],[34.65,.43],[34.06,.12],[32.35,.08],[30.54,.23],
  [doorX,.78],[doorX,entrance.z+.39]
].map(([x,z])=>new Vector3(x,0,z)))

// getPointAt travels by arc length. Convert the four desk knots to that scale.
const distances=tour.getLengths()
export const stationProgress=[2,5,8,11].map(knot=>{
  const sample=knot*(distances.length-1)/(tour.points.length-1)
  const i=Math.floor(sample)
  return (distances[i]+(distances[i+1]-distances[i])*(sample-i))/tour.getLength()
})

export function labPoint(t:number){
  if(t>=.49){
    const u=ramp(t,.49,1)
    const point=tour.getPointAt(u)
    const direction=tour.getTangentAt(u)
    return {
      x:point.x,z:point.z,
      y:entrance.y+.115*(1-ramp(point.z,1.22,1.63)),
      yaw:Math.atan2(direction.x,direction.z)
    }
  }
  const approach=ramp(t,0,.29)
  const enter=ramp(t,.29,.49)
  return {
    x:entrance.x+approach*(doorX-entrance.x),
    y:entrance.y+.115*ramp(t,.33,.395),
    z:entrance.z+(aisle-entrance.z)*enter,
    yaw:Math.PI/2*(1+ramp(t,.25,.32))
  }
}

export function labDoor(t:number){
  if(t>.92){
    const {z}=labPoint(t)
    return {slide:.92*(1-ramp(z,1.92,2.38)),opacity:ramp(z,.38,1.39)}
  }
  return {slide:ramp(t,.185,.315)*.92,opacity:1-ramp(t,.34,.49)}
}

const ivory="#fff8df",teal="#216371",steel="#92b9bc",glass="#64cbce"
const amber="#ffac32",light="#bffff1",mint="#2bdfa6",berry="#d6598b"
type Kit=ReturnType<typeof blocks>

function flask({cylinder:c,box:b}:Kit,x:number,y:number,z:number,k:number,fluid:string){
  c(x,y+.34*k,z,.57*k,.85*k,.68*k,fluid)
  c(x,y+.9*k,z,.23*k,.57*k,.44*k,light)
  c(x,y+1.37*k,z,.23*k,.23*k,.54*k,glass)
  c(x,y+1.64*k,z,.32*k,.32*k,.14*k,ivory)
  c(x,y+1.72*k,z,.2*k,.2*k,.05*k,teal)
  for(const [dx,dy] of [[-.27,.33],[.15,.52],[.29,.21]])
    b(x+dx*k,y+dy*k,z+(.84-.43*dy)*k,.115*k,.12*k,.08*k,ivory,.04)
}

function turbine({box:b,cylinder:c}:Kit,x:number,z:number){
  b(x,5.08,z,1.56,.45,1.56,steel,.13)
  c(x,5.34,z,.7,.7,.11,ivory)
  c(x,5.41,z,.59,.59,.05,ink)
  for(let i=0;i<6;i++){
    const a=i*Math.PI/3
    b(x+.33*Math.cos(a),5.46,z+.33*Math.sin(a),.44,.07,.19,steel,.04,0,-a+.36)
  }
  c(x,5.5,z,.15,.15,.12,amber)
}

function sideWall(b:Kit['box'],s:number){
    const centre=32.32
    const x=centre+s*4.21
    b(x,2.95,-.79-extraDepth/2,.3,3.12,4.12+extraDepth,ivory)
    b(x,3,front,.32,3.23,.32,teal)
    b(x,1.68,front,.44,.51,.44,steel)
    b(x,4.56,-.79-extraDepth/2,.37,.22,4.47+extraDepth,teal)

    b(x,3,1.46,.11,1.95,.05,light)
    for(const z of [-4.04,-2.9,-1.76,-.62,.52]){
      b(x+s*.16,3.38,z,.08,1.62,1,blue)
      b(x+s*.22,3.38,z,.06,1.41,.84,glass)
      b(x+s*.25,3.73,z,.05,.1,.84,ivory)
    }
  }

// Retract the sealed front module and its mechanical roof at the threshold.
export function labFacade(){
  const kit=blocks(),{box:b,cylinder:c,finish}=kit
  sideWall(b,1)
  b(32.32,4.69,-.8-extraDepth/2,9.12,.42,4.69+extraDepth,teal,.17)
  b(32.32,4.92,-.8-extraDepth/2,8.92,.17,4.47+extraDepth,ivory,.08)
  b(32.32,4.68,1.56,8.6,.09,.06,light)
  for(const x of [34.39,36.03]) turbine(kit,x,-.32)
  b(32.16,5.08,-.43,1.99,.17,2.38,teal)
  for(let i=0;i<4;i++) b(32.16,5.2,-1.24+i*.54,1.77,.16,.46,water,.05,0,0,.2)
  for(let i=0;i<2;i++){
    const x=28.48+i*.72,h=1.27-i*.41
    c(x,5+h/2,-1.89,.26,.26,h,steel)
    for(const dy of [0,.38]) c(x,5+h-dy,-1.89,.31,.31,.15,teal)
    c(x,5.08+h,-1.89,.21,.21,.04,ink)
  }
  // Large chemical beacon over the entrance.
  c(doorX,5.1,.04,1.05,1.13,.24,teal)
  c(doorX,5.26,.04,.94,.98,.12,amber)
  flask(kit,doorX,5.33,.04,1.03,mint)
  for(const [dx,h,r] of [[-.15,7.36,.135],[.18,7.61,.09],[.39,7.26,.075]])
    b(doorX+dx,h,.04,r*2,r*2,r*2,mint,r*.72)

  // Insulated pipes feeding the roof manifold.
  for(const [i,color] of [amber,glass].entries()){
    const z=-2.56+i*.43
    b(34.84,5.22,z,3.8,.22,.22,color,.09)
    b(36.76,4.15,z,.22,2.34,.22,color,.09)
    for(const x of [33.41,35.04,36.55]) b(x,5.22,z,.12,.33,.33,teal)
  }
  b(28.52,2.97,front,1.15,3.09,.32,ivory)
  b(33.64,2.97,front,5.64,3.09,.32,ivory)
  b(33.64,1.77,1.45,5.6,.55,.13,teal)
  b(33.64,3.24,1.46,5.16,1.93,.19,ink,.12)
  for(let i=0;i<4;i++){
    const x=31.76+i*1.25
    b(x,3.25,1.58,1.15,1.71,.12,glass,.07)
    b(x,3.88,1.65,1.1,.12,.03,light)
    b(x-.31,3.24,1.65,.14,1.01,.035,"#96e4db",.015,-.36)
    b(x,2.19,1.51,1.23,.1,.25,steel)
  }
  for(let i=0;i<5;i++) b(28.48,2.37+i*.21,1.47,.66,.095,.15,teal)
  // Ball-and-stick emblem fixed to the long window.
  for(let i=0;i<5;i++){
    const x=32.4+i*.62
    c(x,i%2?3.54:2.99,1.77,.19,.19,.14,i%2?amber:ivory,0,Math.PI/2)
    if(i<4) b(x+.31,3.265,1.73,.8,.087,.09,teal,.03,i%2?-.72:.72)
  }
  b(doorX,4.12,front,2,.81,.38,ivory)
  for(const s of [-1,1]) b(doorX+s*.89,2.66,1.46,.17,2.56,.34,teal)
  b(doorX,3.95,1.65,2.46,.32,.82,teal,.1)
  b(doorX,3.94,2.08,1.64,.1,.06,light)
  b(doorX+1.07,2.64,1.72,.28,.49,.19,ink)
  b(doorX+1.07,2.74,1.83,.18,.16,.05,mint)
  return finish()
}

export function doorPanel(){
  const {box:b,finish}=blocks()
  b(0,0,0,.83,2.24,.13,teal)
  b(0,.15,.078,.69,1.73,.05,water)
  b(0,-.09,.11,.73,.11,.04,ivory)
  for(let i=-1;i<=1;i++) b(i*.21,-.91,.083,.11,.23,.05,amber,.015,-.39)
  return finish()
}

export const doorCentre:[number,number,number]=[doorX,2.6,front+.34]

export function creativeLab(){
  const {box:b,finish}=blocks()
  const floor=entrance.y
  const centre=32.32
  // Extend the top terrace at the exact height of the last career tile.
  b(32.23,.02,-extraDepth/2,10.02,2.18,7.35+extraDepth,"#d49966",.1)
  b(32.23,floor-.12,-extraDepth/2,10.03,.24,7.44+extraDepth,"#a9c860",.09)
  for(let i=0;i<17;i++){
    const x=entrance.x+(i+1)*step
    for(let row=0;row<5;row++)
      b(x,1-row*.44,3.65,step-.012,.43,.32,(i+row)%3?stone:"#edbc85",.045)
    if(i>=5) continue
    const z=entrance.z
    b(x,floor+.03,z,step,.145,1.82,lime,.024)
    b(x,floor+.049,z,step,.115,.56,blue,.018)
    if(i===4){
      for(const s of [-1,1]) b(x+s*.07,floor+.11,z,.055,.02,.24,lime,.01,0,s*.68)
    } else for(const s of [-1,1]) b(x,floor+.11,z+s*.07,.24,.02,.055,lime,.01,0,s*.68)
  }

  // Enamel floor, coloured service lines and a recessed equipment wall.
  b(centre,1.35,-.84-extraDepth/2,8.75,.19,4.32+extraDepth,steel)
  for(let col=0;col<12;col++) for(let row=0;row<9;row++)
    b(centre+(col-5.5)*.705,1.46,1-row*.70,.70,.04,.69,(col+row)%2?"#cde3da":"#e6f1dd",.014)
  b(doorX,1.46,front,1.89,.09,.42,teal)
  for(let i=-3;i<=3;i++) b(doorX+i*.24,1.51,front,.12,.02,.37,amber,.01,0,-.4)
  b(centre,1.487,-.24,8,.014,.08,amber)
  b(centre,3.04,-2.8-extraDepth,8.72,3.28,.32,teal)
  for(const s of [-1,1]){
    b(centre+s*1.67,5.05,-2.74-extraDepth,.17,1.13,.19,teal)
  }
  sideWall(b,-1)
  for(const {x,z} of labStations){
    b(x,3.15,z-0.88,1.92,2.75,.18,"#417e86",.09)
    b(x,4.52,z-0.82,1.83,.15,.3,light)
    for(let i=-3;i<=3;i++) b(x+i*.23,3.85,z-0.76,.14,.89,.06,teal)
  }
  b(centre,4.71,-2.77-extraDepth,8.93,.19,.48,ivory)
  for(const x of [28.2,31.54,33.68,35.81]){
    b(x,1.49,3.29,.89,.45,.57,clay)
    for(let i=-1;i<=1;i++){
      b(x+i*.23,1.83,3.29,.28,.52,.28,i?sage:"#588342",.085,-i*.45)
      b(x+i*.31,2.08,3.29,.16,.16,.16,i?lime:"#ffbf43")
    }
  }
  return finish()
}

// Freestanding sample station leaves a clear aisle between it and the consoles.
function instruments(kit:Kit){
  const {box:b,cylinder:c}=kit
  const x=32.24,z=1.2
  b(x,1.91,z,3.31,.84,.68,teal,.08)
  b(x,2.36,z,3.5,.14,.82,ivory)
  for(let i=-1;i<=1;i++){
    b(x+i*1.06,1.91,z+.35,.97,.62,.06,steel)
    b(x+i*1.06,2.07,z+.41,.41,.07,.07,ink)
  }
  // Microscope with eyepiece, stage, focus wheels and objective turret.
  const m=28.74
  b(m,1.91,z,1.02,.86,.78,teal)
  b(m,2.36,z,1.15,.14,.87,ivory)
  b(m,2.5,z,.86,.14,.58,ink)
  b(m-.28,2.97,z,.2,.91,.26,ivory)
  b(m,2.81,z,.79,.09,.5,teal)
  b(m+.11,2.88,z,.29,.05,.21,glass)
  b(m,3.37,z,.71,.24,.31,ivory)
  c(m+.18,3.19,z,.24,.17,.19,ink)
  for(const s of [-1,1]) c(m+.18+s*.1,3.04,z,.064,.064,.2,steel,s*.27)
  c(m+.04,3.62,z,.14,.14,.5,steel,.55)
  c(m-.1,3.84,z,.18,.18,.18,ink,.55)
  c(m-.29,3.09,z+.17,.13,.13,.12,amber,0,Math.PI/2)
  flask(kit,x-.14,2.43,z,.42,berry)
  flask(kit,x+.49,2.43,z+.04,.32,mint)
  b(x-1.05,2.7,z,.91,.53,.52,steel)
  b(x-1.05,2.7,z+.27,.8,.43,.04,ink)
  for(let i=0;i<9;i++)
    b(x-1.37+i*.08,2.7+.1*Math.sin(i*1.52),z+.305,.105,.04,.03,mint,.01,Math.cos(i*1.52))
  for(let i=0;i<4;i++){
    const tx=x+.88+i*.19
    c(tx,2.76,z,.075,.075,.6,water)
    c(tx,2.62,z,.08,.08,.32,[amber,berry,glass,mint][i])
    c(tx,3.08,z,.095,.095,.075,ink)
  }
  for(const h of [2.46,2.8]) b(x+1.16,h,z,.91,.065,.31,wood)

  // Articulated arm with a two-finger gripper.
  const a=36.02
  c(a,1.64,z,.38,.43,.32,teal)
  c(a,1.89,z,.31,.31,.23,amber)
  b(a-.09,2.27,z,.27,.87,.28,amber,.06,.24)
  b(a-.42,2.85,z,.65,.25,.24,amber,.05,-.55)
  for(const [dx,y] of [[0,1.99],[-.19,2.69],[-.68,3.01]]){
    c(a+dx,y,z,.2,.2,.38,ink,0,Math.PI/2)
    c(a+dx,y,z+.21,.1,.1,.06,steel,0,Math.PI/2)
  }
  b(a-.68,2.78,z,.13,.35,.14,steel)
  b(a-.68,2.62,z,.5,.1,.13,ink)
  for(const s of [-1,1]) b(a-.68+s*.2,2.49,z,.075,.26,.1,ink,.02,-s*.2)
}

export function labBench(){
  const kit=blocks(),{box:b,finish}=kit
  instruments(kit)
  for(const {x,z:stationZ} of labStations){
    b(x,1.93,stationZ,1.87,.9,1.24,teal,.1)
    b(x,2.43,stationZ,1.96,.15,1.41,ivory)
    for(const s of [-1,1]){
      b(x+s*.44,1.94,stationZ+.62,.8,.68,.09,steel)
      for(let i=0;i<3;i++) b(x+s*.44,2.1-i*.17,stationZ+.69,.51,.06,.04,teal)
    }
    b(x,3.15,stationZ-.1,1.86,1.19,.26,ink,.11)
    b(x,3.15,stationZ+.04,1.66,1.01,.07,"#fff6e5")
    b(x,2.55,stationZ+.44,1.27,.09,.38,steel)
    for(let j=0;j<7;j++) b(x+(j-3)*.17,2.61,stationZ+.44,.14,.05,.22,ink)
    for(let j=0;j<3;j++) b(x+.78,2.59,stationZ+.21+j*.16,.17,.16,.13,[mint,amber,clay][j])
  }
  // Ceramic paw, bar chart and a calendar with a selected day.
  const [pet,chart,menu,workout]=labStations
  b(workout.x,3.15,workout.z+.13,1.49,.12,.1,ink)
  for(const s of [-1,1]){
    b(workout.x+s*.45,3.15,workout.z+.13,.21,.8,.14,blue)
    b(workout.x+s*.62,3.15,workout.z+.13,.13,.54,.12,clay)
  }
  b(pet.x,3.1,pet.z+.12,.63,.4,.11,clay,.16)
  for(let i=0;i<4;i++) b(pet.x+(i-1.5)*.29,3.53-Math.abs(i-1.5)*.12,pet.z+.12,.23,.27,.12,clay,.11)
  for(let i=0;i<6;i++){
    const h=[.28,.48,.39,.78,.62,.86][i]
    b(chart.x+(i-2.5)*.27,2.74+h/2,chart.z+.12,.2,h,.11,i===3?clay:blue)
  }
  b(menu.x,3.49,menu.z+.12,1.57,.18,.11,clay)
  for(let i=0;i<10;i++)
    b(menu.x+(i%5-2)*.31,3.19-Math.floor(i/5)*.29,menu.z+.12,.24,.22,.11,i===6?blue:water)
  return finish()
}




