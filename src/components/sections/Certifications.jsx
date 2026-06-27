import SectionHeading from '../../ui/SectionHeading'
import { certifications } from '../../data/content'

export default function Certifications() {
  return (
    <section id="certifications" className="px-10 py-8 border-b border-slate-200 bg-white">
      <SectionHeading title="Certifications" />
      <div className="flex flex-wrap gap-3">
        {certifications.map((cert) => (
          <div
            key={cert.name}
            className="flex items-center gap-3 border border-slate-200 rounded-md px-4 py-3"
          >
            <div className="w-7 h-7 bg-blue-50 rounded flex items-center justify-center text-blue-600 text-[9px] font-bold flex-shrink-0">
              U
            </div>
            <div>
              <p className="text-navy text-xs font-semibold">{cert.name}</p>
              <p className="text-slate-400 text-[9px]">
                {cert.issuer} · {cert.date}
              </p>
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}
