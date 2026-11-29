
import { useState } from 'react'
import { ChevronDown, ChevronUp } from 'lucide-react'

export default function ExpandableAnswer({
  title = 'Detailed explanation',
  children,
}) {
  const [expanded, setExpanded] = useState(true)

  return (
    <section className="overflow-hidden rounded-xl border border-slate-700 bg-slate-900">
      <button
        type="button"
        onClick={() => setExpanded((previous) => !previous)}
        aria-expanded={expanded}
        className="flex w-full items-center justify-between p-4 text-left"
      >
        <span className="font-semibold text-white">{title}</span>

        {expanded ? (
          <ChevronUp size={18} className="text-slate-400" />
        ) : (
          <ChevronDown size={18} className="text-slate-400" />
        )}
      </button>

      {expanded && (
        <div className="border-t border-slate-700 p-4 text-sm leading-7 text-slate-300">
          {children}
        </div>
      )}
    </section>
  )
}
