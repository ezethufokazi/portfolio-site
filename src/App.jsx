import Sidebar from './components/Sidebar'
import MobileNav from './components/MobileNav'
import useActiveSection from './hooks/useActiveSection'
import Hero from './components/sections/Hero'
import About from './components/sections/About'
import Skills from './components/sections/Skills'
import Projects from './components/sections/Projects'
import Certifications from './components/sections/Certifications'
import Contact from './components/sections/Contact'

const SECTION_IDS = ['hero', 'about', 'skills', 'projects', 'certifications', 'contact']

export default function App() {
  const activeSection = useActiveSection(SECTION_IDS)
  return (
    <div className="flex min-h-screen bg-slate-50 font-sans">
      {/* Desktop sidebar — hidden on mobile */}
      <div className="hidden md:flex">
        <Sidebar activeSection={activeSection} />
      </div>

      <div className="flex-1 flex flex-col">
        {/* Mobile nav — hidden on desktop */}
        <MobileNav activeSection={activeSection} />

        <main className="flex-1">
          <Hero />
          <About />
          <Skills />
          <Projects />
          <Certifications />
          <Contact />
        </main>
      </div>
    </div>
  )
}
