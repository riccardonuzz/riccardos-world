import { Canvas, useFrame, useThree } from "@react-three/fiber"
import { useEffect, useMemo, useRef, useState } from "react"
import { studio } from "./Studio"
import { overlook, overlookPoint } from "./Overlook"
import { village } from "./Village"
import { Avatar } from "./Avatar"
import { Water } from "./Water"
import { careerTrail, trailPoint } from "./Trail"
import { labPoint, creativeLab, doorCentre, doorPanel, labBench, labDoor, labFacade } from "./Lab"
import { type Group, MeshStandardMaterial, Vector3 } from "three"
import { Signs } from "./Signs"
import { SkillTiles, tiles } from "./SkillTiles"
import { SkillPier, walkPoint } from "./SkillPier"
import { orderedSkills } from "../content/portfolio"
import { bindMobileChapters } from "./mobileChapters"
import { bindProjectTour } from "./projectTour"
import { CelestialBody, Lanterns } from "./Atmosphere"

function LabEntry({progress}:{progress:{current:number}}){
  const facade=useMemo(labFacade,[])
  const panel=useMemo(doorPanel,[])
  const bench=useMemo(labBench,[])
  const shell=useRef<Group>(null!)
  const doors=useRef<Group>(null!)
  const paint=useMemo(()=>new MeshStandardMaterial({transparent:true,vertexColors:true}),[])
  useFrame(()=>{
    const {slide,opacity}=labDoor(Math.min(1,progress.current-3))
    shell.current.visible=opacity>0
    paint.opacity=opacity
    doors.current.children[0].position.x=-.415-slide
    doors.current.children[1].position.x=.415+slide
  })
  return <>
    <mesh geometry={bench} receiveShadow castShadow><meshStandardMaterial vertexColors/></mesh>
    <group ref={shell}>
      <mesh geometry={facade} material={paint}/>
      <group ref={doors} position={doorCentre}>
        <mesh geometry={panel} material={paint}/>
        <mesh geometry={panel} material={paint}/>
      </group>
    </group>
  </>
}

function Landscape({build}:{build:typeof studio}){
  const geometry=useMemo(build,[build])
  return <mesh geometry={geometry} receiveShadow castShadow><meshStandardMaterial vertexColors/></mesh>
}

function Journey({night}:{night:boolean}){
  const [chapter,setChapter]=useState(0)
  const builtChapter=useRef(0)
  const progress=useRef(0)
  const celestial=useRef<Group>(null)
  const travel=useRef({blend:0,index:0,active:0})
  const [pierMounted,setPierMounted]=useState(false)
  const chapters=useRef<ReturnType<typeof bindMobileChapters> | null>(null)
  const projected=useMemo(()=>new Vector3(),[])
  const leader=useRef<SVGPathElement | null>(null)
  const stacked=useRef(false)
  const invalidate=useThree(s=>s.invalidate)
  const setDpr=useThree(s=>s.setDpr)
  useEffect(()=>{
    const arch=document.getElementById("arch")!
    const skills=document.getElementById("skills")!
    const crossing=document.getElementById("trail-start")!
    const earlier=document.getElementById("earlier")!
    const labStart=document.getElementById("lab-start")!
    const projects=document.getElementById("projects")!
    const contact=document.getElementById("contact")!
    const overlookStart=document.getElementById("overlook-start")!
    leader.current=document.querySelector(".landmark-line path")
    chapters.current=bindMobileChapters()
    const tour=bindProjectTour(projects,overlookStart)
    const rows=Array.from(skills.querySelectorAll<HTMLElement>(".skills-catalog > div"))
    let current=-1, span=1, titleOffset=-1
    let gate=0, skillsStart=0, bridge=0, terrace=0, lab=0, exit=0, coast=0, end=0, dpr=0
    function read(){
      const y=Math.max(0,scrollY)
      const labProgress=Math.max(0,Math.min(1,(y-lab)/Math.max(1,exit-lab)))
      if (!stacked.current) tour.update(labProgress)
      // Bring the skills storefront into view at the mobile chapter heading.
      const villageProgress=stacked.current && y>=skillsStart
        ? 1.55+.45*(y-skillsStart)/(bridge-skillsStart)
        : 1+(y-gate)*(stacked.current ? .55/(skillsStart-gate) : 1/(bridge-gate))
      progress.current=y<gate ? y/Math.max(1,gate) : y<bridge ? villageProgress
        : y<terrace ? 2+(y-bridge)/(terrace-bridge)
        : y<lab ? 3+.49*(y-terrace)/(lab-terrace)
        : y<exit ? 3.49+.51*labProgress
        : y<coast ? 4+.84*(y-exit)/(coast-exit)
        : 4.84+.16*Math.min(1,(y-coast)/Math.max(1,end-coast))
      const landmarkProgress=chapters.current?.read(y)
      if(landmarkProgress!=null) progress.current=landmarkProgress
      const local=y-skillsStart
      const offset=Math.min(120,Math.max(0,local))
      if(stacked.current && offset!==titleOffset){
        skills.style.setProperty("--skill-title-shift", -offset+"px")
        titleOffset=offset
      }
      const length=Math.max(0,rows.length-1)
      const index=Math.max(0,Math.min(length,local/span*length))
      const blend=stacked.current && rows.length ? Math.max(0,Math.min(1,
        1+local/Math.max(1,skillsStart-gate),(bridge-y)/Math.max(1,bridge-skillsStart-span))) : 0
      travel.current.blend=blend
      travel.current.index=index
      const active=Math.round(index)
      travel.current.active=active
      if(current!==active) {
        rows.forEach((row,i)=>{
          row.dataset.position=i<active ? "past" : i===active ? "active" : "next"
        })
        current=active
      }
      invalidate()
    }
    function measure(){
      stacked.current=getComputedStyle(document.documentElement).getPropertyValue("--scroll-layout").trim()==="stacked"
      setPierMounted(stacked.current && orderedSkills.length>0)
      const targetDpr=Math.max(1,Math.min(devicePixelRatio,stacked.current ? 1.35 : 1.65))
      if (targetDpr!==dpr) {
        dpr=targetDpr
        setDpr(dpr)
      }
      skillsStart=skills.offsetTop
      gate=arch.offsetTop
      bridge=skillsStart+crossing.offsetTop
      span=Math.max(1,bridge-skillsStart-innerHeight*.75)
      terrace=earlier.offsetTop+labStart.offsetTop
      lab=projects.offsetTop
      exit=lab+overlookStart.offsetTop
      coast=contact.offsetTop+(stacked.current ? Math.min(96,innerHeight*.11) : 0)
      end=document.documentElement.scrollHeight-innerHeight
      if (stacked.current) {
        tour.showReadingList()
      }
      chapters.current?.measure(stacked.current,bridge)
      read()
    }
    const observer=new ResizeObserver(measure)
    document.querySelectorAll("main, .chapter, #more-projects").forEach(element=>observer.observe(element))
    window.addEventListener("scroll",read,{passive:true})
    window.addEventListener("resize",measure)
    const idle=setInterval(()=>{if(!document.hidden) invalidate()},65)
    measure()
    return ()=>{
      observer.disconnect()
      tour.dispose()
      chapters.current?.dispose()
      window.removeEventListener("scroll",read)
      window.removeEventListener("resize",measure)
      clearInterval(idle)
    }
  },[invalidate,setDpr])
  useFrame(({camera,size})=>{
    const mobile=stacked.current
    const mobileLandscape=mobile && size.width>size.height && (size.width<=760 || size.height<=480)
    const t=Math.min(1,progress.current)
    const u=Math.min(1,progress.current-t)
    const walk=Math.min(1,progress.current-t-u)
    const labT=Math.min(1,progress.current-t-u-walk)
    const coastT=Math.max(0,progress.current-4)
    const arrival=coastT*(1.55-.55*coastT)
    const glide=labT*(2.32-1.96*labT+.64*labT*labT)
    const follow=walk*(1.46-.46*walk)
    const pan=u*(1.55-.55*u)
    const x=-.2+.49*t+9.84*pan+12.85*follow+10.06*glide+10.8*arrival, z=.33+.22*t
    const angle=.47-.44*t+.31*pan-.18*Math.sin(walk*Math.PI)-.08*glide
    camera.position.set(x+16*Math.sin(angle),11.4+walk+.39*glide,z+16*Math.cos(angle))
    const labHeadroom=mobile ? glide*(1-arrival) : 0
    camera.lookAt(x,1.24+walk+.39*glide-.91*arrival+.45*labHeadroom,z)
    // Expand the left side of the orthographic view, keeping the right frame intact.
    const width=size.width*(mobile && !mobileLandscape ? 1 : .62)
    const frame=14.45-2.25*t+1.55*pan-.94*glide+2.42*arrival
    camera.zoom=Math.min(width/(mobile ? frame*(.9+.025*labHeadroom) : frame),size.height/(mobile ? 9.5 : 11.2))
    if ("isOrthographicCamera" in camera) {
      const xShift=mobile && !mobileLandscape ? -.06*(1-t)*size.width : -(size.width-width)/2
      const introClearance=Math.max(0,700-size.height,(size.width-500)*.5)*.4
      const yShift=mobile && !mobileLandscape
        ? (1-t)*(.12*size.height+introClearance)-(.21*t+.1*labHeadroom)*size.height
        : 0
      camera.right=size.width/2+xShift/camera.zoom
      camera.left=camera.right-size.width
      camera.top=size.height/2+yShift/camera.zoom
      camera.bottom=camera.top-size.height
    }
    const {blend,index}=travel.current
    if(blend>0 && "isOrthographicCamera" in camera){
      const p=walkPoint(index)
      const targetX=x+(p.x-x)*blend, targetZ=z+(p.z-z)*blend
      const targetY=(1.24+walk+.39*glide-.91*arrival+.45*labHeadroom)*(1-blend)+p.y*blend
      const yaw=angle+(-.14-angle)*blend
      camera.position.set(targetX+16*Math.sin(yaw),targetY+10.2+4*blend,targetZ+16*Math.cos(yaw))
      camera.lookAt(targetX,targetY,targetZ)
      const oldZoom=camera.zoom
      const shiftX=(camera.right-size.width/2)*oldZoom
      const shiftY=(camera.top-size.height/2)*oldZoom
      const zoom=Math.min(size.width/(mobileLandscape?13:8.6),size.height/8.6)
      camera.zoom+=(zoom-camera.zoom)*blend
      camera.right=size.width/2+(shiftX*(1-blend)-size.width*(mobileLandscape?.29:.31)*blend)/camera.zoom
      camera.left=camera.right-size.width
      camera.top=size.height/2+(shiftY*(1-blend)+size.height*(mobileLandscape?0:.045)*blend)/camera.zoom
      camera.bottom=camera.top-size.height
    }
    if(mobile && progress.current>=2 && "isOrthographicCamera" in camera){
      // Track the original avatar route through the bridge, desks and final seat.
      const p=coastT>0 ? overlookPoint(coastT) : labT>0 ? labPoint(labT) : trailPoint(walk,2)
      const weight=Math.min(1,walk*6)
      const aimX=x+(p.x-x+1.6*arrival)*weight, aimZ=z+(p.z-z)*weight
      const aimY=1.24+walk+(p.y+1.05-1.24-walk)*weight
      camera.position.set(aimX+16*Math.sin(angle),aimY+10.2,aimZ+16*Math.cos(angle))
      camera.lookAt(aimX,aimY,aimZ)
      const zoom=Math.min(size.width/((mobileLandscape?12.5:8.2)+3.6*arrival),size.height/8.5)
      camera.zoom+=(zoom-camera.zoom)*weight
      const sx=(mobileLandscape?-.27:-.04)*size.width
      const sy=(mobileLandscape?0:-.23)*size.height
      camera.right+=(size.width/2+sx/camera.zoom-camera.right)*weight
      camera.top+=(size.height/2+sy/camera.zoom-camera.top)*weight
      camera.left=camera.right-size.width
      camera.bottom=camera.top-size.height
    }
    // Prefetch the next scenery beyond the right edge, including panoramic screens.
    const rightEdge=x+size.width*.5/camera.zoom+4
    const needed=rightEdge>=37 ? 3 : rightEdge>=26 ? 2 : rightEdge>=13 ? 1 : 0
    if(needed>builtChapter.current){
      builtChapter.current=needed
      setChapter(needed)
    }
    camera.updateProjectionMatrix()
    if(leader.current && mobile && chapters.current?.active){
      camera.updateMatrixWorld()
      const stop=chapters.current.active
      projected.fromArray(stop.anchor).project(camera)
      const ax=(1+projected.x)*size.width/2, ay=(1-projected.y)*size.height/2
      const bx=stop.left-9, by=stop.y-scrollY
      const d=!mobileLandscape && by>size.height*.43 && by<size.height*.88 && ay<by &&
        ax>0 && ax<size.width && ay>0
        ? `M${ax.toFixed(1)} ${ay.toFixed(1)}  L${bx.toFixed(1)} ${Math.max(ay,size.height*.409).toFixed(1)} V${by.toFixed(1)} h5` : ""
      if(leader.current.getAttribute("d")!==d) leader.current.setAttribute("d",d)
    }
    if (celestial.current) {
      // Anchor the sky behind the diorama after applying the asymmetric frustum.
      camera.updateMatrixWorld()
      celestial.current.position.set(mobile ? .76 : .78,mobile ? .46+.2*t : .56,.84).unproject(camera)
      celestial.current.quaternion.copy(camera.quaternion)
      celestial.current.scale.setScalar(Math.min(52,Math.max(32,size.width*.09))/camera.zoom)
    }
  })
  return <>
    <hemisphereLight color={night ? "#b0c5ff" : "#fff9ef"}
      groundColor={night ? "#7a789b" : "#ffe2cb"} intensity={night ? .8 : 1.82}/>
    <directionalLight position={[-5,10,6]} color={night ? "#a9c5ff" : "#ffffff"}
      intensity={night ? .6 : 2.25} castShadow
      shadow-mapSize={[2048,2048]} shadow-normalBias={.027}
      shadow-camera-left={-8} shadow-camera-right={42} shadow-camera-top={31} shadow-camera-bottom={-8}/>
    <CelestialBody anchor={celestial} night={night}/>
    <Water night={night}/>
    <Lanterns night={night}/>
    <Landscape build={studio}/>
    <Landscape build={village}/>
    {chapter>=1 && <Landscape build={careerTrail}/>}
    {chapter>=2 && <><Landscape build={creativeLab}/><LabEntry progress={progress}/></>}
    {chapter>=3 && <Landscape build={overlook}/>}
    <Signs trail={chapter>=1} lab={chapter>=2}/>
    {pierMounted && <SkillPier travel={travel} night={night}/>}
    <Avatar progress={progress} travel={travel}/>
  </>
}

export default function Scene({theme,started,failed}:{theme:"day" | "night",started:()=>void,failed:()=>void}){
  const controls=useRef<HTMLDivElement>(null)
  return <><Canvas aria-hidden="true" orthographic shadows frameloop="demand" dpr={[1,1.65]}
    gl={{antialias:true,alpha:true}} camera={{position:[8,11,16],near:.1,far:60}}
    onCreated={({gl})=>{
      gl.domElement.addEventListener("webglcontextlost",failed,{once:true})
      started()
    }}>
    <Journey night={theme === "night"}/>
    {!!tiles.length && <SkillTiles controls={controls}/>}
  </Canvas>
  <svg className="landmark-line" aria-hidden="true"><path/></svg>
  <div className="skill-targets" ref={controls} role="group" aria-label="Skills" hidden>
    {tiles.map(({name})=><button type="button" key={name} aria-label={name}
      onClick={event=>event.currentTarget.focus({preventScroll:true})}
      onKeyDown={event=>{if(event.key==="Escape") event.currentTarget.blur()}}/>)}
  </div></>
}

