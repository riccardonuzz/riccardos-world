import { blocks } from "./blocks"

const lime="#fff1cd", stone="#eed2a1", blue="#28688a", wood="#93543a"
const clay=["#db6641","#eb7950","#d95937","#ef8759"]
const leaves=["#739944","#97b84b","#588342","#b1c95d"]
export function studio(){
  const {box:b,finish}=blocks()
  // Limestone terrace and tide pools
  b(-.12,-.67,0,10,1.08,7.3,"#d49966",.26)
  b(-.12,-.15,0,10.1,.3,7.42,"#a9c860",.14)
  for(let i=0;i<10;i++){
    const h=.55+.19*(i%3)
    b(i-4.65,-.22-h/2,3.55,.99,h,.46,i%2?stone:"#edbc85",.1)
    b(i-4.65,-.14,3.59,1,.25,.5,"#97b64b",.08)
  }
  for(let i=0;i<7;i++){
    b(4.84,-.64,i-3,.42,1,.98,i%2?stone:"#edbc85",.09)
    b(4.81,-.14,i-3,.51,.28,1,"#98b74d",.08)
  }
  // Modern split-level house: flat roofs, stacked volumes and large front glazing.
  const glass="#71c9cc", frame="#1d3340", warm="#ffc56d"
  function glazing(x:number,y:number,z:number,w:number,h:number,columns=1){
    b(x,y,z,w,h,.16,frame,.035)
    b(x,y,z+.095,w-.12,h-.12,.055,glass,.018)
    for(let i=1;i<columns;i++) b(x-w/2+i*w/columns,y,z+.13,.055,h-.14,.07,frame,.012)
    b(x,y,z+.13,w-.14,.055,.07,frame,.012)
  }
  // Ground floor and its dark plinth.
  b(-2.2,1.43,-1.55,4.72,2.86,3.16,lime,.09)
  b(-2.2,.19,-1.55,4.82,.38,3.24,stone)
  b(-2.2,.43,.08,4.42,.16,.22,frame,.025)
  // Large two-storey window wall and a glazed entrance.
  glazing(-3.3,1.54,.08,1.72,2.36,2)
  glazing(-1.86,1.54,.08,.86,2.36,1)
  glazing(-.72,1.38,.08,1.05,2.04,2)
  b(-.72,.35,.23,.96,.08,.12,warm,.02)
  b(-.72,.12,.65,1.72,.18,1.26,stone,.045)
  b(-.72,.04,.65,1.4,.08,.92,stone,.035)
  // Offset upper floor, balcony and a second glazed level.
  b(-1.08,3.3,-1.52,2.78,1.82,2.48,lime,.08)
  b(-1.08,2.46,-.22,2.94,.16,.24,frame,.025)
  glazing(-1.08,3.42,-.22,2.26,1.36,3)
  b(-1.08,2.67,.02,2.48,.08,.1,frame,.018)
  for(let i=0;i<7;i++) b(-2.16+i*.36,2.88,-.02,.08,.38,.08,frame,.012)
  b(-1.08,4.27,-1.52,3.02,.2,2.7,frame,.06)
  b(-2.2,2.95,-1.55,4.9,.18,3.3,frame,.06)
  // Solar arrays on both flat roofs.
  function solarPanel(x:number,y:number,z:number,w:number,d:number){
    b(x,y,z,w,.06,d,"#203949",.025)
    b(x,y+.045,z-d/2,w+.06,.025,.045,"#dbe5d8",.01)
    b(x,y+.045,z+d/2,w+.06,.025,.045,"#dbe5d8",.01)
    b(x-w/2,y+.045,z,.045,.025,d,"#dbe5d8",.01)
    b(x+w/2,y+.045,z,.045,.025,d,"#dbe5d8",.01)
    b(x,y+.05,z,w-.08,.018,.035,"#6f9ca0",.006)
    b(x,y+.05,z,w-.08,.018,.035,"#6f9ca0",.006,0,Math.PI/2)
  }
  for(const x of [-1.74,-.56]) solarPanel(x,4.4,-1.52,1.02,1.25)
  for(const x of [-3.88,-2.78]) solarPanel(x,3.08,-1.55,.9,1.22)
  // Slim vertical cladding gives the upper volume a separate modern rhythm.
  for(let i=0;i<8;i++) b(-2.38+i*.34,3.28,-.27,.09,1.54,.08,wood,.018)
  // Ceramic path
  for(let i=0;i<10;i++){
    const x=-1+i*.594,z=2.09+.13*Math.sin(i*.65)
    for(let j=-1;j<=1;j++)
      b(x,.048,z+j*.56,.59,.109,.55,j===0?blue:lime,.032)
    for(const s of [-1,1]) b(x,.109,z+s*.068,.24,.02,.055,lime,.01,0,s*.68)
  }
  // Olive trees, terracotta planters and flower clusters
  function tree(x:number,z:number,k:number){
    b(x,k*.82,z,.36*k,1.75*k,.41*k,wood,.06,-.12)
    for(const s of [-1,1]) b(x+s*.36*k,1.48*k,z,.23*k,1.36*k,.25*k,wood,.05,-s*.63)
    for(let i=0;i<11;i++){
      const a=i*2.4,r=i<8?.81:.34
      b(x+Math.cos(a)*r*k,(2.14+i*.106)*k,z+Math.sin(a)*r*k,
        1.26*k,1.11*k,1.18*k,leaves[(i+2)%4],.26*k,.08*Math.sin(a),a)
    }
  }
  tree(1.48,-.38,1)
  tree(3.43,-2.19,.76)
  tree(-4,2.21,.62)
  function flowers(x:number,y:number,z:number){
    for(let i=0;i<6;i++){
      const a=i*2.4
      b(x+.21*Math.cos(a),y+.15,z+.19*Math.sin(a),.21,.4,.18,leaves[i%3],.07,.59*Math.cos(a),a)
      if(i%2===0)b(x+.24*Math.cos(a),y+.38,z+.2*Math.sin(a),.16,.17,.16,i===2?"#ffab25":"#fff8e0")
    }
  }
  for(const [x,z] of [[-.01,.6],[-2.08,.75],[-4.07,.7],[4.1,.38]]){
    b(x,.28,z,.52,.56,.52,"#c45637",.08)
    b(x,.5,z,.62,.18,.62,"#ec7549")
    flowers(x,.58,z)
  }
  for(const [x,z] of [[-2.6,2.8],[-1.9,3.22],[.66,.69],[2.33,.51],[2.8,3.25],[.8,3.21],[-3.14,1.57],[4,-.61]])
    flowers(x,0,z)
  for(let i=0;i<45;i++)
    b(-4.7+(i*3.71)%9.4,.015,i%2?3.04+(i*.17)% .56:-.05-(i*.48)%3.2,.16,.04,.1,leaves[i%4])
  // Arch over the last tile
  const archAngle=.79
  function arch(y:number,z:number,w:number,h:number,d:number,color:string,pitch=0){
    b(3.72+z*Math.sin(archAngle),y,1.92+z*Math.cos(archAngle),w,h,d,color,.038,0,archAngle,pitch)
  }
  for(const s of [-1,1]){
    const z=s*1.18
    for(let i=0;i<5;i++) arch(.23+i*.45,z,.63,.446,.49,i%2?lime:stone)
    arch(.16,z,.82,.32,.72,stone)
    arch(2.18,z,.83,.21,.65,stone)
  }
  for(let i=0;i<13;i++){
    const a=(i+.5)*Math.PI/13
    arch(2.28+1.18*Math.sin(a),1.18*Math.cos(a),.7,.34,.51,i===6?blue:lime,-a)
  }
  return finish()
}
