import World from "../world/World"

import Experience from "./Experience"
import Projects from "./Projects"
import Contact from "./Contact"
import Skills from "./Skills"
import { ThemeSelector } from "./Theme"
import type { CSSProperties } from "react"
import { orderedSkills, profile } from "../content/portfolio"

export default function Home() {
  return <main id="studio">
    <div className="chapter">
      <div className="sticky top-0 stage">
        <header className="flex items-center gap-3 font-bold">
          <svg aria-hidden="true" width="38" height="38" viewBox="0 0 40 40">
            <rect x="1" y="1" width="38" height="38" rx="10" fill="#215d82"/>
            <path d="M15 13l-7 7 7 7m10-14 7 7-7 7" fill="none" stroke="#fff6e5" strokeWidth="3" strokeLinejoin="round" strokeLinecap="round"/>
          </svg>
          {profile.siteName}
          <ThemeSelector/>
        </header>
        <section>
          <h1 className="font-bold">{profile.firstName}<br/>{profile.lastName}</h1>
          <p className="role font-bold">{profile.headline}</p>
          <p className="intro">{profile.intro}</p>
        </section>
        <a className="cue items-center gap-3" href="#skills">
          <span className="flex items-center justify-center rounded-full border" aria-hidden="true">↓</span>
          Explore skills
        </a>
      </div>
    <div id="arch" tabIndex={-1}/>
    </div>
    <div className="chapter" id="skills" tabIndex={-1} style={{"--skill-count":orderedSkills.length} as CSSProperties}>
      <div id="trail-start" aria-hidden="true"/>
      <div className="sticky top-0 stage">
        <section aria-labelledby="skills-title">
          <h2 id="skills-title" className="font-bold">Skills</h2>
          <Skills/>
        </section>
        <nav className="flex flex-wrap gap-x-5 gap-y-2">
          <a className="cue items-center gap-3" href="#experience">
            <span className="flex items-center justify-center rounded-full border" aria-hidden="true">↓</span>
            Work experience
          </a>
          <a className="cue items-center gap-3" href="#studio">
            <span className="flex items-center justify-center rounded-full border" aria-hidden="true">↑</span>
            Studio
          </a>
        </nav>
      </div>
    </div>
    <Experience/>
    <Projects/>
    <Contact/>
    <World/>
  </main>
}
