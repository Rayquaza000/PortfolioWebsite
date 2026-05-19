import React, { useEffect, useState } from 'react'

function Projects({ setSelectedIndex }) {
  const [sel, setSel] = useState(0)

  useEffect(() => {
    setSelectedIndex(2)
  }, [])

  const projects = [
    {
      title: 'Youtube Clone',
      description:
        'Responsive video streaming interface with search and category browsing.',
      stack: ['ReactJS', 'NodeJS', 'MongoDB', 'Tailwindcss'],
      number: '01',
      sfx: 'STREAM!!',
    },
    {
      title: 'Demo E-Commerce',
      description:
        'Minimal shopping experience with clean product flows and cart system.',
      stack: ['React', 'Node', 'MongoDB', 'Tailwindcss'],
      number: '02',
      sfx: 'BUY!!',
    },
    {
      title: 'x_spend',
      description:
        'Expense management platform focused on analytics and budgeting.',
      stack: ['React', 'Node', 'MongoDB', 'Tailwindcss'],
      number: '03',
      sfx: 'TALLY!!',
    },
  ]

  const p = projects[sel]

  return (
    <div className="grid grow grid-cols-[1.15fr_0.85fr] gap-5 overflow-hidden">

      {/* Featured battle panel */}
      <div className="panel relative flex flex-col justify-between overflow-hidden p-8">
        <div className="speedlines pointer-events-none absolute inset-0 opacity-15" />

        <div className="relative flex items-center justify-between">
          <span className="rotate-[-2deg] border-2 border-[#0a0a0a] bg-[#0a0a0a] px-3 py-1 font-sfx text-base tracking-widest text-white">
            第二話 · BATTLES FOUGHT
          </span>
          <span className="sfx text-5xl rotate-6">{p.sfx}</span>
        </div>

        <div className="relative">
          <span className="font-sfx text-[120px] leading-none text-[#e23636]">
            {p.number}
          </span>
          <h2 className="-mt-3 font-sfx text-5xl tracking-wide">{p.title}</h2>
          <p className="mt-4 max-w-md font-brush text-base leading-relaxed text-[#0a0a0a]/80">
            {p.description}
          </p>
        </div>

        <div className="relative flex flex-wrap gap-2">
          {p.stack.map((s) => (
            <span
              key={s}
              className="border-2 border-[#0a0a0a] bg-white px-3 py-1 font-sfx text-sm tracking-wide shadow-[2px_2px_0_#0a0a0a]"
            >
              {s}
            </span>
          ))}
        </div>
      </div>

      {/* Battle log / chapter list */}
      <div className="flex flex-col gap-3 overflow-hidden">
        <p className="font-brush text-sm tracking-[0.3em] text-[#0a0a0a]/50">
          — THE BATTLE LOG —
        </p>
        {projects.map((proj, i) => {
          const active = sel === i
          return (
            <button
              key={proj.title}
              onMouseEnter={() => setSel(i)}
              onClick={() => setSel(i)}
              className={`group relative flex grow items-center gap-4 overflow-hidden border-[3px] border-[#0a0a0a] px-5 text-left transition-all duration-200 ${
                active
                  ? '-rotate-1 bg-[#0a0a0a] text-white shadow-[6px_6px_0_#e23636]'
                  : 'bg-white shadow-[4px_4px_0_#0a0a0a] hover:-translate-x-1'
              }`}
            >
              <span
                className={`font-sfx text-5xl ${
                  active ? 'text-[#e23636]' : 'text-[#0a0a0a]/25'
                }`}
              >
                {proj.number}
              </span>
              <span className="flex flex-col">
                <span className="font-sfx text-2xl tracking-wide">
                  {proj.title}
                </span>
                <span
                  className={`text-[10px] uppercase tracking-[0.2em] ${
                    active ? 'text-white/60' : 'text-[#0a0a0a]/50'
                  }`}
                >
                  Arc {proj.number}
                </span>
              </span>
              <span
                className={`ml-auto font-sfx text-3xl transition-transform ${
                  active ? 'translate-x-0 text-[#e23636]' : 'text-[#0a0a0a]/30 group-hover:translate-x-1'
                }`}
              >
                →
              </span>
            </button>
          )
        })}
      </div>
    </div>
  )
}

export default Projects
