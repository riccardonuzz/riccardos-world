import { useEffect, useMemo, useRef, type RefObject } from "react"
import { useFrame } from "@react-three/fiber"
import { CanvasTexture, SRGBColorSpace, Vector3 } from "three"
import { skills } from "../content/portfolio"
import { logo } from "../content/skillLogo"

export const counterX=9.85
const span=6.84
const pitch=span/Math.max(1,skills.length)
export const tiles=skills.map(({name},i)=>({
  name, x:counterX-span/2+pitch*(i+.5),width:pitch*.92
}))

export function SkillTiles({controls}:{controls:RefObject<HTMLDivElement|null>}){
  const texture=useMemo(()=>{
    const canvas=document.createElement("canvas")
    const cell=Math.min(128, Math.max(1, Math.floor(4096/Math.max(1,tiles.length))))
    canvas.width=cell*Math.max(1,tiles.length)
    canvas.height=128
    const c=canvas.getContext("2d")!
    c.scale(cell/128,1)
    tiles.forEach(({name},i)=>logo(c,name,i*128+64,64,50))
    const map=new CanvasTexture(canvas)
    map.colorSpace=SRGBColorSpace
    map.anisotropy=4
    return map
  },[])
  useEffect(()=>()=>texture.dispose(),[texture])

  // Project the same centres used by the meshes into focusable DOM targets.
  const projected=useMemo(()=>new Vector3(),[])
  const corners=useMemo(()=>Array.from({length:4},()=>new Vector3()),[])
  const lastView=useRef({x:NaN,y:NaN,z:NaN,zoom:NaN,width:0,height:0})
  useFrame(({camera,size})=>{
    if(!controls.current) return
    // Skip idle frames while the shop and viewport stay in the same position.
    const last=lastView.current
    if(last.x===camera.position.x && last.y===camera.position.y && last.z===camera.position.z &&
      last.zoom===camera.zoom && last.width===size.width && last.height===size.height) return
    last.x=camera.position.x
    last.y=camera.position.y
    last.z=camera.position.z
    last.zoom=camera.zoom
    last.width=size.width
    last.height=size.height
    camera.updateMatrixWorld()
    const bounds=controls.current
    const active=document.activeElement
    if(active instanceof HTMLButtonElement && bounds.contains(active) && !active.matches(":focus-visible"))
      active.blur()
    projected.set(counterX,.56,1.076).project(camera)
    if(Math.abs(projected.x)>1.65){
      bounds.hidden=true
      return
    }
    bounds.hidden=false
    const start="left" in camera ? -(camera.left+camera.right)*camera.zoom : 0
    tiles.forEach(({x},i)=>{
      const button=bounds.children[i] as HTMLButtonElement
      const tileWidth=tiles[i].width
      const [leftCorner,rightCorner,topCorner,bottomCorner]=corners
      leftCorner.set(x-tileWidth/2,.56,1.076).project(camera)
      rightCorner.set(x+tileWidth/2,.56,1.076).project(camera)
      topCorner.set(x,.56+.49/2,1.076).project(camera)
      bottomCorner.set(x,.56-.49/2,1.076).project(camera)
      projected.set(x,.56,1.076).project(camera)
      const left=(projected.x+1)*size.width/2
      const top=(1-projected.y)*size.height/2
      const screenLeft=(leftCorner.x+1)*size.width/2
      const screenRight=(rightCorner.x+1)*size.width/2
      const screenTop=(1-topCorner.y)*size.height/2
      const screenBottom=(1-bottomCorner.y)*size.height/2
      const buttonWidth=Math.hypot(screenRight-screenLeft,(rightCorner.y-leftCorner.y)*size.height/2)
      const buttonHeight=Math.hypot(screenBottom-screenTop,(bottomCorner.x-topCorner.x)*size.width/2)
      const angle=Math.atan2((rightCorner.y-leftCorner.y)*-size.height/2,(rightCorner.x-leftCorner.x)*size.width/2)
      button.hidden=left<start+buttonWidth/2 || left>size.width-buttonWidth/2
      if(button.hidden) return
      button.style.width=buttonWidth+"px"
      button.style.height=Math.max(22,buttonHeight)+"px"
      button.style.setProperty("--angle",angle*180/Math.PI+"deg")
      button.style.setProperty("--counter-angle",angle*-180/Math.PI+"deg")
      button.style.transform="translate("+left+"px,"+top+"px) translate(-50%,-50%) rotate(var(--angle))"
      button.style.setProperty("--shift",Math.max(65-left,Math.min(0,size.width-65-left))+"px")
    })
  })
  return tiles.length ? <mesh position={[counterX,.56,1.076]}>
    <planeGeometry args={[span,.49]}/>
    <meshBasicMaterial map={texture} transparent toneMapped={false}/>
  </mesh> : null
}

