export default function Hero() {
  return (
    <section id="hero" className="bg-navy px-10 py-12 border-b-[3px] border-blue-600">
      <p className="text-blue-300 text-xs tracking-[2px] uppercase mb-2">Hello, I'm</p>
      <h1 className="text-white text-4xl font-black leading-tight mb-3">Ezethu Fokazi</h1>
      <span className="inline-block bg-white/10 text-blue-600 text-sm font-semibold px-3 py-1 rounded-full mb-4">
        QA Engineer | Software Tester
      </span>
      <p className="text-slate-300 text-sm max-w-md leading-relaxed mb-6">
        Specialising in manual, API and automation testing — 8 portfolio projects,
        450+ test cases, hosted on AWS.
      </p>
      <div className="flex gap-3">
        <a
          href="#projects"
          className="bg-blue-600 text-white text-xs font-semibold px-4 py-2 rounded-md hover:bg-blue-700 transition-colors"
        >
          View Projects
        </a>
        <a
          href="/EzethuFokazi_CV.pdf"
          download
          className="border border-blue-300 text-blue-300 text-xs px-4 py-2 rounded-md hover:bg-white/10 transition-colors"
        >
          Download CV
        </a>
      </div>
    </section>
  )
}
