import content from "../../references/portfolio-content.json"

export type Skill = {
  name: string
  description?: string
  featuredOrder?: number
}

type Technology = { name: string }

export type Project = {
  name: string
  description: string
  summary?: string
  link?: string
  showLink?: boolean
  technologies?: Technology[]
  labSlot?: number
  signLabel?: string
}

type Experience = {
  company: string
  role: string
  location?: string
  from: string
  to: string
  projects?: Project[]
  technologies?: Technology[]
  trailSlot?: number
  signLabel?: string
}

// Keep optional fields typed even when no record in the JSON uses them.
export const profile = content.profile
export const skills: readonly Skill[] = content.skills
export const orderedSkills = [...skills].sort((a, b) =>
  (a.featuredOrder ?? Infinity) - (b.featuredOrder ?? Infinity))
export const experiences: readonly Experience[] = content.experiences
const projects: readonly Project[] = content.projects

export const projectsByStation = Array.from({ length: 4 }, (_, index) =>
  projects.find(project => project.labSlot === index + 1))

export const additionalProjects = projects.filter(project => !projectsByStation.includes(project))
