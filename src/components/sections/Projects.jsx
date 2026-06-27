import SectionHeading from '../../ui/SectionHeading'
import ProjectCard from '../../ui/ProjectCard'
import { projects } from '../../data/content'

export default function Projects() {
  return (
    <section id="projects" className="px-10 py-8 border-b border-slate-200">
      <SectionHeading title="Projects" />
      <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
        {projects.map((project) => (
          <ProjectCard key={project.github} {...project} />
        ))}
      </div>
    </section>
  )
}
