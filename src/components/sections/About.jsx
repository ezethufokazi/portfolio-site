import SectionHeading from '../../ui/SectionHeading'

export default function About() {
  return (
    <section id="about" className="px-10 py-8 border-b border-slate-200">
      <SectionHeading title="About Me" />
      <p className="text-slate-600 text-xs leading-relaxed max-w-lg">
        QA Engineer with a solid foundation in manual, API and automation testing, backed by a
        hands-on portfolio of 8 real-world projects on GitHub. BA in Socio-Informatics,
        Stellenbosch University. Based in Cape Town — open to remote opportunities.
      </p>
    </section>
  )
}
