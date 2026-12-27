import { useEffect, useMemo, type RefObject } from "react"
import { type Group, Shape } from "three"
import { blocks } from "./blocks"
import { labPoint } from "./Lab"
import { trailPoint } from "./Trail"

const trailLamps = [12,19].map(index=>{
  const {x,y,z} = trailPoint(index/23,2)
  return {x,y,z:z+1.15}
})
const overlook = labPoint(1)
const lamps = [
  {x:.15,y:0,z:3.18},
  {x:9.78,y:0,z:3.12},
  ...trailLamps,
  {x:28.55,y:labPoint(0).y,z:3.2},
  {x:42.8,y:overlook.y,z:overlook.z+1.12},
]

function lanterns() {
  const frame = blocks()
  const glass = blocks()
  const iron = "#32545a"
  for (const {x,y,z} of lamps) {
    frame.box(x,y+.12,z,.36,.24,.36,"#ddbc91")
    frame.box(x,y+.77,z,.105,1.19,.105,iron)
    frame.box(x,y+1.36,z,.33,.13,.33,iron)
    glass.box(x,y+1.56,z,.235,.32,.235,"#fff0c1",.025)
    for (const a of [-.128,.128]) for (const b of [-.128,.128]) {
      frame.box(x+a,y+1.55,z+b,.044,.36,.044,iron,.012)
    }
    frame.box(x,y+1.76,z,.4,.12,.4,iron)
    frame.box(x,y+1.84,z,.27,.11,.27,"#4d7278")
  }
  return {frame:frame.finish(),glass:glass.finish()}
}

export function Lanterns({night}:{night:boolean}) {
  const geometry = useMemo(lanterns,[])
  useEffect(()=>()=>{
    geometry.frame.dispose()
    geometry.glass.dispose()
  },[geometry])
  return <>
    <mesh geometry={geometry.frame} receiveShadow castShadow><meshStandardMaterial vertexColors/></mesh>
    <mesh geometry={geometry.glass}>
      <meshStandardMaterial vertexColors emissive="#ffc368" emissiveIntensity={night ? 1.65 : 0}/>
    </mesh>
    {night && lamps.map(({x,y,z})=><pointLight key={x} position={[x,y+1.5,z-.15]}
      color="#ffc27d" intensity={13} distance={4.5}/>)}
  </>
}

const crescent = new Shape()
crescent.moveTo(.12,.48)
crescent.bezierCurveTo(-.56,.66,-.81,-.4,-.17,-.49)
crescent.bezierCurveTo(.12,-.55,.38,-.4,.46,-.22)
crescent.bezierCurveTo(-.03,-.43,-.32,.08,.12,.48)

export function CelestialBody({anchor,night}:{anchor:RefObject<Group | null>,night:boolean}) {
  return <group ref={anchor}>
    {night ? <mesh rotation-z={-.12}>
      <shapeGeometry args={[crescent,12]}/>
      <meshBasicMaterial color="#f6edce" toneMapped={false}/>
    </mesh> : <mesh>
      <icosahedronGeometry args={[.5,2]}/>
      <meshBasicMaterial color="#ffcb76" toneMapped={false}/>
    </mesh>}
  </group>
}
