export default function Contact() {
  return <div id="contact" className="chapter" tabIndex={-1}>
    <div className="sticky top-0 stage">
      <section aria-labelledby="contact-title">
        <h2 className="font-bold" id="contact-title">Contact</h2>
        <p className="role font-bold">{profile.firstName} {profile.lastName}</p>
        <address className="not-italic">
          <a href={`mailto:${profile.email}`}>{profile.email}</a>
          <div className="flex gap-6">
            {profile.links.map(({label,url}) => <a key={url} href={url}>{label} ↗</a>)}
          </div>
        </address>
      </section>
      <nav aria-label="Return to a section" className="flex flex-wrap gap-x-5 gap-y-2">
        <a href="#studio">↑ Studio</a>
        <a href="#skills">Skills</a>
        <a href="#experience">Experience</a>
        <a href="#earlier">Earlier roles</a>
        <a href="#projects">Projects</a>
      </nav>
    </div>
  </div>
}
import { profile } from "../content/portfolio"

