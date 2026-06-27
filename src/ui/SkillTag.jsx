const variantClasses = {
  testing: 'bg-blue-50 border-blue-200 text-navy',
  language: 'bg-green-50 border-green-200 text-green-900',
  tool: 'bg-purple-50 border-purple-200 text-purple-900',
  knowledge: 'bg-slate-100 border-slate-200 text-slate-700',
}

export default function SkillTag({ label, variant }) {
  return (
    <span className={`border rounded px-2 py-0.5 text-xs ${variantClasses[variant]}`}>
      {label}
    </span>
  )
}
