import { experiences } from "../content/portfolio"
import { ContentDetails, Technologies } from "./ContentDetails"

function month(value: string) {
  const [mm, year] = value.split("/")
  return <time dateTime={year+"-"+mm}>{new Date(+year, +mm-1, 1)
    .toLocaleDateString("en-GB", {month:"short", year:"numeric"})}</time>
}

export default function Experience() {
  return <>
    {["Work experience", "Earlier roles"].map((title, index) => {
      const id = index ? "earlier" : "experience"
      return <div key={id} className="chapter career" id={id} tabIndex={-1}>
        {index===1 && <div id="lab-start" aria-hidden="true"/>}
        <div className="sticky top-0 stage">
          <section aria-labelledby={id+"-title"}>
            <h2 className="font-bold" id={id+"-title"}>{title}</h2>
            <ol>
              {(index ? experiences.slice(3) : experiences.slice(0, 3)).map(job =>
                <li key={job.company+job.from}>
                  <p className="dates">{job.to === "TODAY"
                    ? <>Started {month(job.from)}</>
                    : <>{month(job.from)} – {month(job.to)}</>}</p>
                  <h3>{job.company}</h3>
                  <p>{job.role}</p>
                  {(job.location || !!job.projects?.length || !!job.technologies?.length) &&
                    <ContentDetails label={`Details · ${job.company}`}>
                      {job.location && <p>{job.location}</p>}
                      {job.projects?.map(project => <div key={project.name}>
                        <h4>{project.name}</h4>
                        <p>{project.description}</p>
                      </div>)}
                      <Technologies items={job.technologies}/>
                    </ContentDetails>}
                </li>
              )}
            </ol>
          </section>
          <a className="cue items-center gap-3" href={index ? "#projects" : "#earlier"}>
            <span className="flex items-center justify-center rounded-full border" aria-hidden="true">↓</span>
            {index ? "Projects" : "Earlier roles"}
          </a>
        </div>
      </div>
    })}
  </>
}
