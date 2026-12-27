import { useMemo, useRef, useEffect, type RefObject } from "react"
import { useFrame } from "@react-three/fiber"
import { CanvasTexture, CatmullRomCurve3, Group, SRGBColorSpace, Vector3 } from "three"
import { orderedSkills } from "../content/portfolio"
import { logo } from "../content/skillLogo"
import { blocks } from "./blocks"

// The boardwalk leaves the shop steps and loops back to the career bridge.
const route = new CatmullRomCurve3([
  [9.5,2], [10,4], [11.4,6], [11.7,9], [13.3,11], [16,10.4], [17,7.8], [15.1,5], [13.26,2]
].map(([x,z]) => new Vector3(x,.23,z)))
const count = orderedSkills.length
const point = (t:number) => route.getPointAt(Math.min(1,Math.max(0,t)))
export function walkPoint(index:number, tangent?:Vector3) {
  const t=.22+.66*index/Math.max(1,count-1)
  if(tangent) route.getTangentAt(t,tangent)
  return point(t)
}
const stops = orderedSkills.map((_,i) => walkPoint(i))
export type SkillTravel = { blend:number, index:number, active:number }
export function SkillPier({travel,night}:{travel:RefObject<SkillTravel>,night:boolean}) {
  const root=useRef<Group>(null!)
  const light=useRef<Group>(null!)
  const deck=useMemo(()=>{
    const {box,finish}=blocks()
    const n=Math.ceil(route.getLength()/.34)
    for(let i=0;i<=n;i++){
      const p=point(i/n), tangent=route.getTangentAt(i/n)
      const yaw=Math.atan2(tangent.x,tangent.z)
      box(p.x,p.y-.19,p.z,1.42,.26,.38,i%4===0?"#c38655":"#e6b781",.045,0,yaw)
      if(i%17===7){
        const x=p.x+.63*Math.cos(yaw), z=p.z-.63*Math.sin(yaw)
        box(x,.36,z,.12,.55,.12,"#774b36")
        box(x,.69,z,.18,.18,.18,"#ffe7a4")
        box(x,.81,z,.23,.06,.23,"#42655e")
      }
      if(i%5===0) {
        for(const side of [-.61,.61]){
          box(p.x+side*Math.cos(yaw),-.21,p.z-side*Math.sin(yaw),.15,.85,.15,"#925636")
        }
      }
    }
    return finish()
  },[])
  const maps=useMemo(()=>orderedSkills.map(({name})=>{
    const canvas=document.createElement("canvas")
    canvas.width=canvas.height=96
    logo(canvas.getContext("2d")!,name,48,48,41)
    const map=new CanvasTexture(canvas)
    map.colorSpace=SRGBColorSpace
    return map
  }),[])
  useEffect(()=>()=>maps.forEach(map=>map.dispose()),[maps])
  useFrame(()=>{
    root.current.visible=travel.current.blend>0
    const p=stops[travel.current.active]
    if(p) light.current.position.set(p.x,p.y+.01,p.z)
  })
  return <group ref={root} visible={false}>
    {night && <pointLight position={[9.9,3.8,2.4]} color="#ffd6a2" intensity={30} distance={10}/>}
    <mesh geometry={deck} receiveShadow><meshStandardMaterial vertexColors/></mesh>
    <group ref={light}><mesh><boxGeometry args={[1.1,.10,1.08]}/><meshStandardMaterial color="#ffd078" emissive="#f6ad3e" emissiveIntensity={.85}/></mesh></group>
    {stops.map((p,i)=><group key={orderedSkills[i].name} position={p}>
      <mesh position={[0,.087,0]}><boxGeometry args={[.9,.12,.9]}/><meshStandardMaterial color="#fff4d6"/></mesh>
      <mesh position={[0,.151,0]} rotation={[-Math.PI/2,0,0]}><planeGeometry args={[.86,.86]}/><meshBasicMaterial map={maps[i]} transparent toneMapped={false}/></mesh>
    </group>)}
  </group>
}

