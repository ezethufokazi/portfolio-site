import Sidebar from './components/Sidebar'
import useActiveSection from './hooks/useActiveSection'

const SECTION_IDS = ['hero', 'about', 'skills', 'projects', 'certifications', 'contact']

export default function App() {
  const activeSection = useActiveSection(SECTION_IDS)

  return (
    <div className="flex min-h-screen bg-slate-50 font-sans">
      <Sidebar activeSection={activeSection} />
      <main className="flex-1 overflow-y-auto">
        {/* Sections rendered here in subsequent tasks */}
      </main>
    </div>
  )
}
