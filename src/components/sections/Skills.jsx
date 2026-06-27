import SectionHeading from '../../ui/SectionHeading'
import SkillTag from '../../ui/SkillTag'
import { skillGroups } from '../../data/content'

export default function Skills() {
  return (
    <section id="skills" className="px-10 py-8 border-b border-slate-200 bg-white">
      <SectionHeading title="Skills" />
      <div className="flex flex-col gap-4">
        {skillGroups.map(({ label, variant, skills }) => (
          <div key={label}>
            <p className="text-slate-400 text-[9px] uppercase tracking-widest mb-2">{label}</p>
            <div className="flex flex-wrap gap-1.5">
              {skills.map((skill) => (
                <SkillTag key={skill} label={skill} variant={variant} />
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}
