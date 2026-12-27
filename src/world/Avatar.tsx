import { useMemo, useRef } from "react"
import { useFrame } from "@react-three/fiber"
import { type Group, Vector3 } from "three"
import { blocks } from "./blocks"
import { walkPoint, type SkillTravel } from "./SkillPier"
import { trailPoint } from "./Trail"
import { labPoint } from "./Lab"
import { overlookPoint, seated } from "./Overlook"

function torso(){
  const {box:b,finish}=blocks()
  const hair="#43291f",skin="#ffb57d"
  b(0,.61,0,.49,.5,.34,"#14578a",.08)
  b(0,.69,.172,.17,.34,.04,"#fff9db")
  b(0,.66,.207,.065,.63,.045,"#924829",.02,.76)
  b(.246,.46,.115,.22,.24,.31,"#db612f")
  b(0,1.128,0,.706,.633,.63,skin,.105)
  b(0,1.42,-.036,.79,.25,.71,hair,.092)
  b(0,1.22,-.244,.75,.44,.27,hair,.056)
  b(-.185,1.36,.259,.46,.19,.228,hair,.06,.19)
  b(.167,1.5,.075,.422,.21,.46,"#563425",.07,-.24)
  for(const s of [-1,1]){
    b(s*.355,1.23,-.048,.09,.29,.45,hair)
    b(s*.364,1.09,.088,.12,.17,.15,skin)
    b(s*.164,1.105,.319,.071,.122,.041,"#332221")
    b(s*.221,1.012,.318,.1,.049,.026,"#ea8664")
  }
  b(0,.961,.319,.103,.029,.03,hair)
  return finish()
}

function limb(arm:boolean){
  const {box:b,finish}=blocks()
  if(arm){
    b(0,-.116,0,.175,.332,.253,"#216b9b")
    b(0,-.328,0,.16,.173,.19,"#ffb57d")
  } else {
    b(0,-.096,0,.205,.23,.22,"#263449")
  }
  return finish()
}

function lowerLeg(){
  const {box:b,finish}=blocks()
  b(0,-.052,0,.205,.146,.22,"#263449")
  b(0,-.12,.038,.222,.153,.34,"#fff1d2")
  return finish()
}

export function Avatar({progress,travel}:{progress:{current:number},travel:{current:SkillTravel}}){
  const root=useRef<Group>(null!)
  const body=useRef<Group>(null!)
  const pieces=useMemo(()=>[torso(),limb(false),limb(true),lowerLeg()],[])
  const last=useRef(0)
  const stride=useRef(0)
  const phase=useRef(0)
  const returning=useRef(false)
  const facing=useRef(0)
  const pierTangent=useMemo(()=>new Vector3(),[])
  const pierHeading=useRef(0)
  useFrame(({clock},dt)=>{
    const t=Math.min(1,progress.current)
    const village=Math.min(1,progress.current-t)
    const walk=Math.min(1,progress.current-t-village)
    const lab=Math.min(1,progress.current-t-village-walk)
    const coast=Math.max(0,progress.current-4)
    const change=progress.current-last.current
    const speed=change/Math.max(dt,.001)
    if(change!==0) returning.current=change<0
    last.current=progress.current
    stride.current=Math.min(1,Math.abs(speed)*12+stride.current*Math.exp(-dt*13))
    // Keep alternating feet even when a long anchor jump spans many tiles per frame.
    const cadence=coast?90:lab>.49?212:lab?60:walk?94:village?64:46
    phase.current+=Math.min(Math.abs(change)*cadence,dt*16,1.15)
    const sit=seated(coast)
    const swing=Math.sin(phase.current)*stride.current*.59*(1-sit)
    const u=Math.max(0,(t-.21)/.79)
    const v=Math.min(1,t/.21)
    const x=-1+4.72*u+9.54*village
    const z=.67+1.42*v+.13*Math.sin(u*5.7)-.018*Math.min(1,village*8)
    const step=(a:number)=>Math.max(0,Math.min(1,(t-a)/.045))
    const previousX=root.current.position.x, previousZ=root.current.position.z
    root.current.position.set(x,.36-.16*step(.035)-.095*step(.098)+.09*Math.abs(swing),z)
    let heading=Math.PI/2*Math.max(0,Math.min(1,(t-.17)/.08))
    if(lab>0){
      const point=coast ? overlookPoint(coast) : labPoint(lab)
      root.current.position.set(point.x,point.y+.105+.09*Math.abs(swing),point.z)
      heading=point.yaw
    } else if(walk>0){
      const point=trailPoint(walk,z)
      root.current.position.set(point.x,point.y+.105+.09*Math.abs(swing),point.z)
      heading=point.yaw
    }
    if(returning.current) heading=coast>=.86 ? 0 : heading+Math.PI
    if(travel.current.blend>0){
      const p=walkPoint(travel.current.index,pierTangent)
      p.x-=.48
      p.y+=.05+.09*Math.abs(swing)
      root.current.position.lerp(p,travel.current.blend)
      if(travel.current.blend===1){
        pierHeading.current=Math.atan2(pierTangent.x,pierTangent.z)+(returning.current ? Math.PI : 0)
      } else {
        // Between routes the blended position follows a different direction from the deck.
        const dx=root.current.position.x-previousX, dz=root.current.position.z-previousZ
        if(Math.hypot(dx,dz)>1e-6) pierHeading.current=Math.atan2(dx,dz)
      }
      heading=pierHeading.current
    }
    // Keep the original resting poses at the authored checkpoints.
    if(!travel.current.blend && !lab && stride.current<.2 && Math.abs(progress.current-Math.round(progress.current))<.001)
      heading=progress.current<.001 ? 0 : .26
    const delta=heading-facing.current
    const angle=Math.atan2(Math.sin(delta),Math.cos(delta))
    facing.current+=Math.sign(angle)*Math.min(Math.abs(angle),dt*21)
    if(coast>=.95) facing.current=heading
    root.current.rotation.y=facing.current
    body.current.position.y=.016*Math.sin(clock.elapsedTime*2.7)
    for(let i=1;i<=4;i++){
      const joint=root.current.children[i]
      const strideAngle=(i===1||i===4?1:-1)*swing
      joint.rotation.x=strideAngle-(i<=2?Math.PI/2:.61)*sit
      if(i<=2) joint.children[0].rotation.x=Math.PI/2*sit
    }
  })
  return <group ref={root}>
    <group ref={body}><mesh castShadow geometry={pieces[0]}><meshStandardMaterial vertexColors/></mesh></group>
    {[-1,1,-1,1].map((s,i)=><mesh key={i} castShadow geometry={pieces[i<2?1:2]}
      position={[s*(i<2?.124:.314),i<2?.41:.764,0]}>
      <meshStandardMaterial vertexColors/>
      {i<2 && <mesh castShadow geometry={pieces[3]} position={[0,-.21,0]}>
        <meshStandardMaterial vertexColors/>
      </mesh>}
    </mesh>)}
  </group>
}
