type Brush = CanvasRenderingContext2D
const cream = "#fff6e5"

export function reactLogo(c:Brush,x:number,y:number,r:number,color="#70e6ff"){
  c.save()
  c.translate(x,y)
  c.strokeStyle=c.fillStyle=color
  c.lineWidth=r*.095
  for(let i=0;i<3;i++){
    c.beginPath()
    c.ellipse(0,0,r,r*.365,i*Math.PI/3,0,Math.PI*2)
    c.stroke()
  }
  c.beginPath()
  c.arc(0,0,r*.17,0,Math.PI*2)
  c.fill()
  c.restore()
}

function text(c:Brush,value:string,x:number,y:number,size:number,width:number,color=cream){
  c.font="bold "+size+"px Trebuchet MS, Arial, sans-serif"
  c.fillStyle=color
  c.textAlign="center"
  c.textBaseline="middle"
  c.fillText(value,x,y,width)
}

export function logo(c:Brush,name:string,x:number,y:number,r:number){
  if(name==="React" || name==="React Native")
    return reactLogo(c,x,y,r,name==="React"?"#008eb8":"#204976")
  c.save()
  c.translate(x,y)
  c.scale(r,r)
  if(name==="Angular"){
    c.fillStyle="#ec284e"
    c.fill(new Path2D("M0 -1 L.95 -.65 .8 .6 0 1 -.8 .6 -.95 -.65Z"))
    c.fillStyle="white"
    c.fill(new Path2D("M0 -.82 L.65 .6 .37 .6 .24 .29 -.24 .29 -.37 .6 -.65 .6Z M0 -.28 L-.15 .065 .15 .065Z"),"evenodd")
  } else if(name==="Next.js"){
    c.fillStyle="#101416"
    c.beginPath()
    c.arc(0,0,1,0,Math.PI*2)
    c.fill()
    c.strokeStyle=cream
    c.lineWidth=.14
    c.stroke(new Path2D("M-.42 .44 V-.44 L.55 .88 M.36 -.44 V.24"))
  } else if(name==="Figma"){
    const colors=["#f24e1e","#ff7262","#a259ff","#1abcfe","#0acf83"]
    colors.forEach((color,i)=>{
      c.fillStyle=color
      c.beginPath()
      c.roundRect(i%2?0:-.67,Math.floor(i/2)*.667-1,.67,.67,
        i===3?.34:i===4?[.34,0,.34,.34]:i%2?[0,.34,.34,0]:[.34,0,0,.34])
      c.fill()
    })
  } else if(name==="HTML5" || name==="CSS3"){
    c.fillStyle=name==="HTML5"?"#e44d26":"#1572b6"
    c.fill(new Path2D("M-.91 -.98 H.91 L.75 .78 0 1 -.75 .78Z"))
    text(c,name==="HTML5"?"5":"3",0,-.02,1.65,1.2)
  } else if(name==="Tailwind"){
    c.fillStyle="#06a8c9"
    c.fill(new Path2D("M-.55 -.12 Q-.32 -.91 .42 -.45 Q.81 -.17 1 -.51 Q.76 .32 .06 -.15 Q-.32 -.43 -.55 -.12 M-1 .52 Q-.78 -.29 -.04 .17 Q.35 .45 .54 .11 Q.3 .94 -.4 .47 Q-.78 .19 -1 .52"))
  } else if(name==="Redux"){
    c.strokeStyle=c.fillStyle="#764abc"
    c.lineWidth=.14
    for(let i=0;i<3;i++){
      c.stroke(new Path2D("M-.18 .25 C-.99 -1.05 .52 -1.49 .48 -.25"))
      c.beginPath()
      c.arc(-.18,.25,.17,0,Math.PI*2)
      c.fill()
      c.rotate(2*Math.PI/3)
    }
  } else if(name==="Rx.js"){
    c.fillStyle="#c21875"
    c.beginPath()
    c.arc(0,0,.98,0,Math.PI*2)
    c.fill()
    text(c,"Rx",0,.04,1.1,1.56)
  } else {
    const js=name==="JavaScript" || name==="ES6+"
    c.fillStyle=js?"#f7d62e":name==="Bootstrap"?"#7742cc":"#3178c6"
    c.beginPath()
    c.roundRect(-.96,-.96,1.92,1.92,name==="Bootstrap"?.32:.08)
    c.fill()
    const tag=js?(name==="ES6+"?"ES6+":"JS"):name==="Bootstrap"?"B":name==="TypeScript"?"TS":name.slice(0,3)
    text(c,tag,0,tag.length===2?.29:.04,tag==="B"?1.63:1.2,1.74,js?"#222":cream)
  }
  c.restore()
}

