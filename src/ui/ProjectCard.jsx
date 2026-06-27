export default function ProjectCard({ name, stack, github }) {
  return (
    <div className="bg-white border border-slate-200 rounded-md p-3.5 border-t-2 border-t-blue-600">
      <h3 className="text-navy text-xs font-bold mb-1">{name}</h3>
      <p className="text-slate-500 text-xs mb-3 leading-relaxed">{stack}</p>
      <a
        href={github}
        target="_blank"
        rel="noopener noreferrer"
        className="text-blue-600 text-xs hover:underline"
      >
        <span aria-hidden="true">↗ </span>GitHub
      </a>
    </div>
  )
}
