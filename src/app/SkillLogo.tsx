// Frames in the atlas are keyed by skill so the catalogue can be reordered.
const frames = ["Angular","React","Next.js","JavaScript","ES6+","TypeScript","Rx.js",
  "Redux","HTML5","CSS3","Tailwind","Bootstrap","React Native","Figma"]

export default function SkillLogo({name}:{name:string}) {
  const index=frames.indexOf(name)
  if(index<0) return <span className="skill-logo" aria-hidden="true">{name.slice(0,2)}</span>
  return <span className="skill-logo" aria-hidden="true" style={{
    backgroundImage:'url("/skill-icons.webp")',
    backgroundSize:frames.length*100+"% 100%",
    backgroundPosition:index/(frames.length-1)*100+"% center",
  }}/>
}
