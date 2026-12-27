import { useEffect, useMemo } from "react"
import { CanvasTexture, SRGBColorSpace } from "three"
import { blocks } from "./blocks"
import { markers, markerPosition } from "./Trail"
import { extraDepth, labStations } from "./Lab"
import { reactLogo } from "../content/skillLogo"

type Brush=CanvasRenderingContext2D
const cream="#fff6e5", blue="#215d82"

function text(c:Brush,value:string,x:number,y:number,size:number,width:number,color=cream){
  c.font="bold "+size+"px Trebuchet MS, Arial, sans-serif"
  c.fillStyle=color
  c.textAlign="center"
  c.textBaseline="middle"
  c.fillText(value,x,y,width)
}

type SignProps={
  position:[number,number,number]
  width:number
  height:number
  tilt?:number
  yaw?:number
  label:string
  wooden?:boolean
}

function Sign({position,width,height,tilt=-.34,yaw=0,label,wooden=false}:SignProps){
  const frame=useMemo(()=>{
    const shape=blocks()
    shape.box(0,0,0,width,height,.14,wooden?"#70402d":"#93543a",.06)
    return shape.finish()
  },[width,height,wooden])

  const map=useMemo(()=>{
    const canvas=document.createElement("canvas")
    const w=canvas.width=640
    const h=canvas.height=Math.round(w*(height-.09)/(width-.09))
    const c=canvas.getContext("2d")!
    const company=label!=="Skills" && label!=="React" && label!=="Creative Lab"
    c.fillStyle=wooden?"#b8734c":company?cream:blue
    c.beginPath()
    c.roundRect(0,0,w,h,Math.min(h*.14,35))
    c.fill()
    if(wooden){
      c.save()
      c.globalAlpha=.22
      c.strokeStyle="#6f3d2b"
      c.lineWidth=7
      for(let y=18;y<h;y+=34){
        c.beginPath()
        c.moveTo(0,y)
        c.bezierCurveTo(w*.22,y-8,w*.46,y+9,w*.7,y)
        c.bezierCurveTo(w*.84,y-7,w*.93,y+5,w,y-2)
        c.stroke()
      }
      c.restore()
    }
    if(label==="React"){
      reactLogo(c,w/2,h/2,Math.min(w,h)*.445)
    } else {
      text(c,label,w/2,h*.54,h*.72,w*.86,wooden?cream:company?blue:cream)
    }
    const texture=new CanvasTexture(canvas)
    texture.colorSpace=SRGBColorSpace
    texture.anisotropy=4
    return texture
  },[label,width,height,wooden])
  useEffect(()=>()=>map.dispose(),[map])
  return <group position={position} rotation={[tilt,yaw,0,"YXZ"]}>
    <mesh geometry={frame}><meshStandardMaterial vertexColors/></mesh>
    <mesh position={[0,0,.073]}>
      <planeGeometry args={[width-.09,height-.09]}/>
      <meshBasicMaterial map={map} transparent toneMapped={false}/>
    </mesh>
  </group>
}

export function Signs({trail,lab}:{trail:boolean,lab:boolean}){
  return <>
    <Sign label="Skills" position={[9.85,3.36,.35]} width={2.72} height={.87}/>
    {lab && <Sign label="Creative Lab" position={[32.32,5.58,-2.62-extraDepth]} width={4.35} height={.86}/>}
    {lab && labStations.map(({x,z,label})=>label &&
      <Sign key={x} label={label} position={[x,4.09,z+.04]} width={1.94} height={.62} tilt={-.2}/>
    )}
    {trail && markers.map(({name,index,width})=>
      <Sign key={index} label={name} width={width} height={.62} position={markerPosition(index)} yaw={.23} wooden/>
    )}
  </>
}



