import { orderedSkills } from "../content/portfolio"
import SkillLogo from "./SkillLogo"

export default function Skills() {
  return <dl className="skills-catalog">
    {orderedSkills.map(({name, description}) => <div key={name}>
      <dt><SkillLogo name={name}/>{name}</dt>
      {description && <dd>{description}</dd>}
    </div>)}
  </dl>
}
