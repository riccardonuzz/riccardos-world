import { blocks } from "./blocks"

import { counterX, tiles } from "./SkillTiles"

const lime="#fff1cd",stone="#eed2a1",wood="#93543a",blue="#28688a"
const clay="#db6641",ink="#19343a",water="#a3d9d3",sage="#92b47a"

export function village(){
  const {box:b,finish}=blocks()
  b(9.92,-.67,0,9.56,1.08,7.3,"#d49966",.24)
  b(9.92,-.15,0,9.78,.3,7.42,"#a9c860",.13)
  for(let i=0;i<10;i++){
    const x=5.33+i*.98
    b(x,-.64,3.54,.96,.96,.45,i%2?stone:"#edbc85",.09)
    b(x,-.14,3.6,.98,.25,.5,"#97b64b",.08)
  }
  for(let i=0;i<15;i++){
    const x=4.94+i*.594
    for(const side of [-1,0,1])
      b(x,.048,2+side*.56,.59,.109,.55,side?lime:blue,.032)
    for(const side of [-1,1]) b(x,.109,2+side*.068,.24,.02,.055,lime,.01,0,side*.68)
  }

  function planter(x:number,z:number){
    b(x,.22,z,.62,.44,.55,clay,.08)
    b(x,.42,z,.7,.14,.62,"#ef8759")
    for(let i=-1;i<=1;i++){
      b(x+.2*i,.62,z,.21,.53,.27,i?sage:"#588342",.08,-i*.35)
      b(x+.26*i,.89,z,.17,.18,.18,i?lime:"#ffbf43")
    }
  }

  // One continuous shopfront with two workstations behind the counter.
  const x=counterX
  b(x,1.825,-1.39,7.65,3.65,2.95,lime,.1)
  b(x,.19,-1.39,7.73,.38,3.05,stone)
  b(x,3.65,-1.39,8,.23,3.21,wood)
  for(let j=0;j<4;j++)
    b(x,3.83+j*.18,-1.39,8-j*.37,.23,3.34-j*.55,j%2?clay:"#ef8759",.08)
  b(x,4.55,-1.39,6.89,.16,1.55,clay)
  b(x,1.36,.13,7.12,2.14,.18,wood)
  b(x,1.39,.24,6.94,1.93,.11,"#345356")
  for(const s of [-1,1]){
    const windowX=x+s*2.52
    b(windowX,3.15,.12,1.46,.65,.13,blue)
    for(const k of [-1,1]) b(windowX+k*.32,3.15,.2,.55,.49,.06,water)
    b(x+s*3.59,1.22,1,.21,2.44,.22,wood)
    b(x+s*3.59,.21,1,.37,.42,.39,stone)
    b(x+s*3.36,2.13,1,.17,.8,.18,wood,.03,-s*.75)
  }
  for(let i=0;i<23;i++){
    const c=i%2?lime:blue
    b(x+(i-11)*.331,2.65,.58,.334,.15,1.32,c,.045,0,0,.22)
    b(x+(i-11)*.331,2.42,1.21,.334,.25,.16,c,.07)
  }
  b(x,.54,.65,6.99,.87,.7,blue)
  b(x,.99,.65,7.08,.16,.84,wood)
  for(const tile of tiles) b(tile.x,.56,1.012,tile.width,.61,.12,"#fffaf0",.04)

  function workstation(x:number,accent:string,tall:boolean){
    // A component grid and a booking calendar, built from individual tiles.
    const screen=x-.42
    b(screen,1.2,.6,.12,.32,.12,ink)
    b(screen,1.65,.6,1.45,.91,.16,ink)
    b(screen,1.65,.7,1.3,.77,.05,water)
    for(let row=0;row<3;row++){
      const count=tall?2:5
      for(let i=0;i<count;i++)
        b(screen+((i+.5)/count-.5)*1.21,1.86-row*.212,.739,
          1.21/count-.045,.166,.036,(i+row)%4===0?accent:lime,.015)
    }
    b(screen,1.1,.94,1.01,.07,.29,stone)
    for(let i=0;i<3;i++) b(x+.84,1.16+i*.18,.73,.61,.16,.42,[blue,lime,clay][i],.03,0,i*.16)
    b(x+.85,1.77,.67,.4,.4,.4,stone)
    for(const s of [-1,1]) b(x+.85+s*.12,2,.67,.17,.33,.23,sage,.07,-s*.51)
  }
  workstation(7.84,blue,true)
  workstation(11.87,clay,false)
  for(const x of [5.65,14.01]) planter(x,.79)
  for(const x of [6.25,8.93,11.56,14]){
    b(x,.2,3.24,.75,.45,.58,"#588342",.16)
    for(let i=-1;i<2;i++) b(x+i*.31,.4,3.24,.43,.42+(i?0:.17),.47,sage,.13)
  }
  return finish()
}

