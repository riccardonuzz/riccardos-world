import { blocks } from "./blocks"
import { labPoint } from "./Lab"

const start = labPoint(1)
const tile = .594
const count = 22
const benchX = 41.38
const seatTop = 1.91

function ease(t:number, from:number, to:number) {
  const u=Math.min(1,Math.max(0,(t-from)/(to-from)))
  return u*u*(3-2*u)
}

export function seated(t:number) {
  return ease(t,.95,1)
}

export function overlookPoint(t: number) {
  const approach = ease(t,.79,.925)
  const sit = seated(t)
  const ground = start.y-.105*ease(t,.82,.86)
  const lift = ease(t,.95,.98)
  return {
    x: start.x + (benchX-start.x)*Math.min(1,t/.85),
    y: ground + (seatTop-.41-ground)*lift + .08*Math.sin(Math.PI*sit),
    z: start.z + (.84-start.z)*approach - .51*sit,
    yaw: Math.PI/2*(1+ease(t,.79,.86))*(1-ease(t,.918,.955)),
  }
}

export const mailboxFront=[38.58,2.59,1.6]

export function overlook() {
  const {box, cylinder, finish} = blocks()
  const cream = "#fff1cd", blue = "#28688a", coral = "#df6642", wood = "#93543a"
  const floor = start.y
  const edge = 44.06
  box(40.65,.02,0,6.84,2.18,7.35,"#d49966",.12)
  box(40.65,floor-.12,0,6.84,.24,7.44,"#a9c860",.09)
  for(let i=0;i<11;i++){
    const x=37.58+i*.615
    for(let j=0;j<5;j++)
      box(x,1-j*.44,3.65,.61,.43,.32,(i+j)%3?cream:"#edbc85")
  }
  for(let i=1;i<=count;i++){
    const x=start.x+tile*i, z=start.z
    box(x,floor+.04,z,tile,.12,1.04,cream)
    box(x,floor+.06,z,tile,.11,.56,blue,.025)
    for(const s of [-1,1]) box(x,floor+.12,z+s*.07,.24,.02,.055,cream,.01,0,s*.68)
  }
  // A low parapet leaves the horizon visible over the last tile.
  for(let i=0;i<8;i++){
    const z=i-3.5
    box(edge,.08,z,.27,2.36,.98,"#edbc85")
    box(edge,1.63,z,.32,.78,.32,cream)
    box(edge,2.06,z,.42,.13,.42,blue)
  }
  box(edge,1.87,0,.17,.13,7.24,wood)
  box(edge,1.54,0,.13,.1,7.24,wood)

  // A bench and a letter box under a coastal pine.
  for(const x of [40.58,42.18]){
    box(x,1.53,.14,.18,.56,.58,blue)
    box(x,2,-.18,.14,1.2,.15,blue)
  }
  for(let i=0;i<3;i++){
    box(benchX,seatTop-.06,.02+i*.19,2.14,.12,.17,wood)
    box(benchX,2.05+i*.2,-.15,2.14,.16,.12,wood)
  }
  box(39.3,2.54,-1.32,.46,2.62,.45,wood,.08,-.13)
  for(let i=0;i<9;i++){
    const a=i*2.4
    box(39.43+Math.cos(a),3.7+i*.11,-1.32+Math.sin(a),1.53,1.14,1.42,
      ["#54814a","#71994d","#93b858"][i%3],.24,0,a)
  }
  box(38.58,1.96,1.23,.19,1.43,.2,wood)
  box(38.58,2.73,1.23,.94,.98,.69,coral,.14)
  box(38.58,2.92,1.59,.66,.095,.04,"#19343a")
  box(mailboxFront[0],mailboxFront[1],mailboxFront[2],.53,.32,.04,cream)
  for(const s of [-1,1]) box(38.58+s*.12,2.64,1.63,.31,.035,.02,blue,.01,s*.54)

  // Striped lighthouse on a rocky islet and a little sailboat.
  const x=47.54,z=-1.92
  for(let i=0;i<7;i++)
    box(x+Math.cos(i)*.88,-.8,z+Math.sin(i)*.84,1.17,.77,1.1,"#bfa686",.14,0,i)
  cylinder(x,-.4,z,1.11,1.43,1,"#d9b786")
  for(let i=0;i<5;i++)
    cylinder(x,.46+i*.72,z,.78-i*.066,.85-i*.066,.72,i%2?coral:cream)
  cylinder(x,3.77,z,.86,.86,.18,blue)
  cylinder(x,4.24,z,.48,.48,.8,"#ffcf55")
  for(const s of [-1,1]) box(x+s*.5,4.23,z,.09,.83,.09,blue)
  cylinder(x,4.85,z,.13,.79,.51,coral)
  box(x,5.23,z,.1,.38,.1,blue)
  for(let i=0;i<3;i++) box(x,1+i*.91,z+.81-i*.084,.23,.36,.1,blue)
  box(47.3,-.88,2,2.1,.42,.84,blue,.19)
  box(47.3,-.65,2,2.1,.13,.85,cream)
  box(47.3,.38,2,.07,2.1,.07,wood)
  for(let i=0;i<8;i++){
    const w=1-i*.115
    box(47.23-w/2,-.39+i*.22,2,w,.23,.08,cream,.015)
    box(47.38+w*.35,-.39+i*.18,2,w*.7,.19,.08,coral,.015)
  }
  return finish()
}
