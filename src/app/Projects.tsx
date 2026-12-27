import { additionalProjects, projectsByStation, type Project } from "../content/portfolio"
import { ContentDetails, Technologies } from "./ContentDetails"

const selected = projectsByStation.flatMap((project, station) => project ? [{project, station}] : [])

function ProjectEntry({project, station}: { project: Project; station?: number }) {
  const {name, link, showLink, summary, description, technologies} = project
  const collapsible = !!summary && summary !== description && station !== undefined
  return <div className="project-entry" data-station={station}>
    <dt>{link && showLink !== false ? <a href={link}>{name} <span aria-hidden="true">↗</span></a> : name}</dt>
    <dd>
      <p>{collapsible ? summary : description}</p>
      {collapsible ? <ContentDetails label={`About ${name}`}>
        <p>{description}</p>
        <Technologies items={technologies}/>
      </ContentDetails> : <Technologies items={technologies}/>}
    </dd>
  </div>
}

export default function Projects() {
  return <><div className="chapter" id="projects" tabIndex={-1}>
    <div id="overlook-start" aria-hidden="true"/>
    <div className="sticky top-0 stage">
      <section aria-labelledby="projects-title">
        <div className="project-heading">
          <h2 className="font-bold" id="projects-title">Projects</h2>
          <span className="project-count" aria-hidden="true">
            <span data-current>01</span> / {String(selected.length).padStart(2, "0")}
          </span>
        </div>
        <dl aria-live="polite" aria-atomic="true">
          {selected.map(({project,station}) => <ProjectEntry key={station} project={project} station={station}/>)}
          {!selected.length && additionalProjects.map(project => <ProjectEntry key={project.name} project={project}/>)}
        </dl>
        <nav className="project-stops" aria-label="Project stations">
          {selected.map(({project:{name},station})=><button type="button" key={station}
            aria-label={name} title={name}/>)}
        </nav>
      </section>
      <a className="cue items-center gap-3" href={selected.length && additionalProjects.length ? "#more-projects" : "#contact"}>
        <span className="flex items-center justify-center rounded-full border" aria-hidden="true">↓</span>
        {selected.length && additionalProjects.length ? "More projects" : "Contact"}
      </a>
    </div>
  </div>
  {!!selected.length && !!additionalProjects.length && <section id="more-projects" className="stage" tabIndex={-1}>
    <h2 className="font-bold">More projects</h2>
    <dl>{additionalProjects.map(project => <ProjectEntry key={project.name} project={project}/>)}</dl>
    <a className="cue items-center gap-3 mt-6" href="#contact">Contact ↓</a>
  </section>}
  </>
}
