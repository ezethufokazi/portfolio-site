const navLinks = [
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'projects', label: 'Projects' },
  { id: 'certifications', label: 'Certifications' },
  { id: 'contact', label: 'Contact' },
]

export default function Sidebar({ activeSection }) {
  return (
    <aside className="w-[180px] bg-navy flex flex-col px-4 py-7 gap-0 sticky top-0 h-screen flex-shrink-0">
      {/* Logo */}
      <div className="text-white text-xl font-black tracking-[3px] mb-8">EF</div>

      {/* Nav */}
      <nav className="flex flex-col gap-1 flex-1">
        {navLinks.map(({ id, label }) => (
          <a
            key={id}
            href={`#${id}`}
            className={`text-blue-300 text-xs px-2.5 py-2 rounded-md transition-colors hover:bg-white/10 ${
              activeSection === id ? 'bg-white/10 font-semibold text-white' : ''
            }`}
          >
            {label}
          </a>
        ))}
      </nav>

      {/* Social icons */}
      <div className="flex gap-2.5 pt-5 border-t border-navy-light">
        <a
          href="https://github.com/ezethufokazi"
          target="_blank"
          rel="noopener noreferrer"
          className="w-6 h-6 bg-blue-600 rounded flex items-center justify-center text-white text-[8px] font-bold hover:bg-blue-500"
          aria-label="GitHub"
        >
          GH
        </a>
        <a
          href="https://www.linkedin.com/in/ezethu-fokazi-1786283b6/"
          target="_blank"
          rel="noopener noreferrer"
          className="w-6 h-6 bg-blue-600 rounded flex items-center justify-center text-white text-[8px] font-bold hover:bg-blue-500"
          aria-label="LinkedIn"
        >
          LI
        </a>
      </div>
    </aside>
  )
}
