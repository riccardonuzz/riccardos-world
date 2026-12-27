import { useFrame } from "@react-three/fiber"
import { useMemo } from "react"
import { MeshStandardMaterial } from "three"
import { blocks } from "./blocks"
import { extraDepth } from "./Lab"

function sea() {
  const {box,finish}=blocks()
  function pool(x:number,width:number,depth=0){
    box(x,-1.23,.2-depth/2,width,.38,8.35+depth,"#73cdca",.18)
  }
  pool(0,10.9)
  pool(10.3,9.7)
  pool(21.54,12.78)
  pool(32.8,9.74,extraDepth)
  pool(43.93,12.54)
  return finish()
}

export function Water({night}:{night:boolean}){
  const geometry=useMemo(sea,[])
  const time=useMemo(()=>({value:0}),[])
  const glintStrength=useMemo(()=>({value:1}),[])
  const material=useMemo(()=>{
    const paint=new MeshStandardMaterial({vertexColors:true})
    // Shared coordinates keep the ripples continuous across the five pools.
    paint.onBeforeCompile=shader=>{
      shader.uniforms.tide=time
      shader.uniforms.glintStrength=glintStrength
      shader.vertexShader="varying vec3 waterPoint; uniform float tide;\n"+shader.vertexShader.replace(
        "#include <begin_vertex>", `#include <begin_vertex>
        waterPoint = position;
        transformed.y += 0.028*sin(tide*1.35)*smoothstep(-1.42,-1.04,position.y);`
      )
      shader.fragmentShader="varying vec3 waterPoint; uniform float tide; uniform float glintStrength;\n"+shader.fragmentShader.replace(
        "#include <color_fragment>", `#include <color_fragment>
        float surface = smoothstep(-1.19, -1.04, waterPoint.y);
        vec2 p = waterPoint.xz;
        float swell = sin(p.x*2.1 + p.y*4.0 - tide*1.5);
        float ripple = sin(p.y*8.0 - p.x*1.6 + tide*1.9 + swell);
        diffuseColor.rgb *= 1.0 + surface*(0.09*swell + 0.06*ripple);

        // Stagger the short, square-ended reflections along each row.
        float row = floor(p.y*2.5);
        float phase = row*7.7 + tide*1.8;
        float u = p.x*0.68 + row*0.37 + 0.18*sin(phase*0.45);
        float glint = smoothstep(-0.65, 0.95, sin(phase + floor(u)*2.3));
        vec2 d = abs(fract(vec2(u, p.y*2.5 + 0.14*sin(phase))) - 0.5);
        float stripe = (1.0-smoothstep(0.13*glint, 0.13*glint+0.035, d.x))
                     * (1.0-smoothstep(0.07, 0.15, d.y));
        diffuseColor.rgb = mix(diffuseColor.rgb, vec3(0.68,1.0,1.0), surface*glint*stripe*glintStrength);
      `)
    }
    return paint
  },[time,glintStrength])
  useFrame(({clock})=>{
    time.value=clock.elapsedTime
    glintStrength.value=night ? .38 : 1
  })
  return <mesh geometry={geometry} material={material} receiveShadow/>
}
