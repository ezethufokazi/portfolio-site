import { useState } from 'react'

const navLinks = [
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'projects', label: 'Projects' },
  { id: 'certifications', label: 'Certifications' },
  { id: 'contact', label: 'Contact' },
]

export default function MobileNav({ activeSection }) {
  const [open, setOpen] = useState(false)

  return (
    <div className="md:hidden">
      <div className="flex items-center justify-between bg-navy px-5 py-4">
        <span className="text-white text-lg font-black tracking-widest">EF</span>
        <button
          onClick={() => setOpen(!open)}
          aria-label="open menu"
          className="text-white text-xl leading-none"
        >
          {open ? '✕' : '☰'}
        </button>
      </div>
      {open && (
        <nav className="bg-navy border-t border-navy-light flex flex-col">
          {navLinks.map(({ id, label }) => (
            <a
              key={id}
              href={`#${id}`}
              onClick={() => setOpen(false)}
              className={`text-blue-300 text-sm px-5 py-3 border-b border-navy-light hover:bg-white/10 ${
                activeSection === id ? 'bg-white/10 font-semibold text-white' : ''
              }`}
            >
              {label}
            </a>
          ))}
        </nav>
      )}
    </div>
  )
}
