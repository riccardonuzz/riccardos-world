import { BoxGeometry, BufferGeometry, Color, CylinderGeometry, Euler, Float32BufferAttribute, Matrix4, Vector3 } from "three"

// Each corner of a one-segment bevel has the same normal at every box size.
// Share the indexed topology and emit only attributes the material actually uses.
function roundedBoxTemplate() {
  const cube=new BoxGeometry(1,1,1,3,3,3)
  const vertices:{corner:Vector3,normal:Vector3}[]=[]
  const indices:number[]=[]
  const seen=new Map<string,number>()
  for(const index of cube.index!.array){
    const point=new Vector3().fromBufferAttribute(cube.attributes.position,index)
    const corner=new Vector3(Math.sign(point.x),Math.sign(point.y),Math.sign(point.z))
    const normal=point.clone().addScaledVector(corner,-1/6).normalize()
    const key=[point.x,point.y,point.z].map(v=>Math.round(v*6)).join(",")
    let shared=seen.get(key)
    if(shared===undefined){
      shared=vertices.length
      seen.set(key,shared)
      vertices.push({corner,normal})
    }
    indices.push(shared)
  }
  cube.dispose()
  return {vertices,indices}
}

const template=roundedBoxTemplate()
export function blocks() {
  const positions:number[]=[], normals:number[]=[], colors:number[]=[], indices:number[]=[]
  const position=new Vector3(), normal=new Vector3(), color=new Color()
  const rotation=new Matrix4(), angles=new Euler()
  function vertex(x:number,y:number,z:number){
    positions.push(position.x+x,position.y+y,position.z+z)
    normals.push(normal.x,normal.y,normal.z)
    colors.push(color.r,color.g,color.b)
  }
  function box(x:number,y:number,z:number,w:number,h:number,d:number,
               paint:string,r=.045,rz=0,ry=0,rx=0) {
    const radius=Math.min(w/2,h/2,d/2,r)
    const offset=positions.length/3
    for(const index of template.indices) indices.push(index+offset)
    color.set(paint)
    rotation.makeRotationFromEuler(angles.set(rx,ry,rz,"YZX"))
    for(const v of template.vertices){
      position.set(v.corner.x*(w/2-radius),v.corner.y*(h/2-radius),v.corner.z*(d/2-radius))
      position.addScaledVector(v.normal,radius).applyMatrix4(rotation)
      normal.copy(v.normal).applyMatrix4(rotation)
      vertex(x,y,z)
    }
  }
  function cylinder(x:number,y:number,z:number,top:number,bottom:number,height:number,
                    paint:string,rz=0,rx=0){
    const shape=new CylinderGeometry(top,bottom,height,12)
    const offset=positions.length/3
    for(const index of shape.index!.array) indices.push(index+offset)
    color.set(paint)
    rotation.makeRotationFromEuler(angles.set(rx,0,rz,"YZX"))
    for(let i=0;i<shape.attributes.position.count;i++){
      position.fromBufferAttribute(shape.attributes.position,i).applyMatrix4(rotation)
      normal.fromBufferAttribute(shape.attributes.normal,i).applyMatrix4(rotation)
      vertex(x,y,z)
    }
    shape.dispose()
  }
  function finish(){
    const g=new BufferGeometry()
    g.setIndex(indices)
    for(const [name,data] of Object.entries({position:positions,normal:normals,color:colors}))
      g.setAttribute(name,new Float32BufferAttribute(data,3))
    return g
  }
  return {box,cylinder,finish}
}
