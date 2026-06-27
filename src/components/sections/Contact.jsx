import SectionHeading from '../../ui/SectionHeading'

const contactLinks = [
  {
    label: 'Email',
    value: 'ezethuf@gmail.com',
    href: 'mailto:ezethuf@gmail.com',
    icon: '✉',
  },
  {
    label: 'LinkedIn',
    value: 'linkedin.com/in/ezethu-fokazi',
    href: 'https://www.linkedin.com/in/ezethu-fokazi-1786283b6/',
    icon: 'in',
  },
]

export default function Contact() {
  return (
    <section id="contact" className="px-10 py-8">
      <SectionHeading title="Contact" />
      <p className="text-slate-500 text-xs mb-5">Open to opportunities — reach out directly.</p>
      <div className="flex flex-col gap-3 max-w-sm">
        {contactLinks.map(({ label, value, href, icon }) => (
          <a
            key={label}
            href={href}
            target={href.startsWith('mailto') ? undefined : '_blank'}
            rel={href.startsWith('mailto') ? undefined : 'noopener noreferrer'}
            aria-label={label}
            className="flex items-center gap-3.5 px-4 py-3.5 bg-white border border-slate-200 border-l-[3px] border-l-blue-600 rounded-lg hover:shadow-sm transition-shadow"
          >
            <div className="w-8 h-8 bg-blue-50 rounded-md flex items-center justify-center text-blue-600 text-xs font-bold flex-shrink-0">
              {icon}
            </div>
            <div>
              <p className="text-navy text-xs font-bold">{label}</p>
              <p className="text-blue-600 text-xs">{value}</p>
            </div>
          </a>
        ))}
      </div>
    </section>
  )
}
