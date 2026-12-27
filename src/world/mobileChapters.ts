import { markerPosition, markers } from "./Trail"
import { labStations, stationProgress } from "./Lab"
import { mailboxFront } from "./Overlook"
import { experiences } from "../content/portfolio"

type Stop = { element: HTMLElement; progress: number; anchor: number[]; y: number; left: number }

// Measure the actual HTML headings so expanded details, wrapping and font changes
// move their corresponding stops without changing the order of the journey.
export function bindMobileChapters(){
  const main=document.querySelector("main")!
  const stops: Stop[]=[]
  function add(element:HTMLElement, progress:number, anchor:number[]) {
    stops.push({element,progress,anchor,y:0,left:0})
  }
  main.querySelectorAll<HTMLElement>(".career li .dates").forEach((el,i)=>{
    const slot=experiences[i]?.trailSlot
    const marker=markers.find(m=>m.slot===slot)
    if(marker) add(el,2+marker.index/23,markerPosition(marker.index))
  })
  main.querySelectorAll<HTMLElement>("#projects [data-station]").forEach(entry=>{
    const i=Number(entry.dataset.station)
    const station=labStations[i]
    if(station) add(entry.querySelector("dt")!,3.49+.51*stationProgress[i],[station.x,4.09,station.z+.04])
  })
  add(main.querySelector("#contact a[href^=mailto]")!,5,mailboxFront)
  let start=0,end=0,line=0,desktop=false,active:Stop|undefined
  function select(next:Stop|undefined){
    if(active===next) return
    active?.element.removeAttribute("data-landmark")
    active=next
    active?.element.setAttribute("data-landmark","")
  }
  return {
    measure(stacked:boolean,bridge:number){
      desktop=!stacked
      start=bridge
      end=document.documentElement.scrollHeight-innerHeight
      const landscape=innerWidth>innerHeight
      line=innerHeight*(landscape?.4:.58)
      for(const stop of stops){
        const rect=stop.element.getBoundingClientRect()
        stop.y=scrollY+rect.top+rect.height/2
        stop.left=rect.left
      }
    },
    read(y:number){
      if(desktop || y<start){
        select(undefined)
        delete main.dataset.landmarks
        return null
      }
      main.dataset.landmarks=""
      const cursor=y+line
      const after=stops.findIndex(s=>s.y>cursor)
      const next=after<0 ? undefined : stops[after]
      const prev=after<0 ? stops.at(-1) : stops[after-1]
      const from=prev ? prev.y-line : start
      const to=next ? next.y-line : end
      const t=Math.max(0,Math.min(1,(y-from)/Math.max(1,to-from)))
      select(!prev ? next : !next || t<.5 ? prev : next)
      return (prev?.progress??2)+((next?.progress??5)-(prev?.progress??2))*t
    },
    get active(){return active},
    dispose(){select(undefined);delete main.dataset.landmarks}
  }
}
