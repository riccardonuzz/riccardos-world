"use client"

import dynamic from "next/dynamic"
import { Component, useEffect, useState, type ReactNode } from "react"
import { useTheme } from "../app/Theme"

const Scene = dynamic(() => import("./Scene"), { ssr:false })

class Fallback extends Component<{children:ReactNode}> {
  state = { failed:false }
  static getDerivedStateFromError() { return { failed:true } }
  render() { return this.state.failed ? null : this.props.children }
}

export default function World() {
  const {theme} = useTheme()
  const [enabled,enable] = useState(false)
  const [ready,show] = useState(false)
  useEffect(()=>{
    // The native fragment jump may precede the canvas and its scroll space.
    if (ready && ["#skills","#arch","#experience","#earlier","#projects","#more-projects","#contact"].includes(location.hash)) {
      document.getElementById(location.hash.slice(1))?.scrollIntoView({behavior:"instant"})
    }
  },[ready])
  useEffect(()=>{
    const motion = matchMedia("(prefers-reduced-motion: reduce)")
    const events = ["pointermove","pointerdown","touchstart","wheel","scroll","keydown","hashchange"]
    function stopListening() {
      for (const event of events) window.removeEventListener(event,start)
    }
    function start() {
      stopListening()
      enable(true)
    }
    function check() {
      stopListening()
      show(false)
      enable(false)
      if (motion.matches || typeof WebGL2RenderingContext === "undefined") return
      if (scrollY || location.hash) start()
      else for (const event of events) window.addEventListener(event,start,{passive:true})
    }
    check()
    motion.addEventListener("change",check)
    return ()=>{
      motion.removeEventListener("change",check)
      stopListening()
    }
  },[])
  if (!enabled || theme === null) return null
  return <Fallback><div className={ready ? "world ready" : "world"}>
    <Scene theme={theme} started={()=>show(true)} failed={()=>enable(false)}/>
  </div></Fallback>
}
