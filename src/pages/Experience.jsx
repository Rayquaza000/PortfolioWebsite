import React, { useEffect, useState } from 'react'

function Experience({ setSelectedIndex }) {
  const [activeIndex, setActiveIndex] = useState(0)

  useEffect(() => {
    setSelectedIndex(3)
  }, [])

  const experiences = [
    {
      role: 'Internship',
      company: 'Bizzfly.com',
      period: 'May 2026 — Present',
      status: 'CURRENT ARC',
      description:
        'Contributing to product development and gaining hands-on experience building real-world features.',
      stack: ['React', 'Node', 'MongoDB', 'Tailwindcss'],
      sfx: 'GROW!!',
    },
  ]

  return (
    <div className="panel relative flex min-h-full w-full flex-col overflow-hidden p-5 md:p-8">
      <div className="halftone-soft pointer-events-none absolute inset-0 opacity-[0.06]" />

      {/* Chapter header */}
      <div className="relative z-10 flex flex-col items-start gap-2 border-b-[3px] border-[#0a0a0a] pb-3 md:flex-row md:items-center md:justify-between">
        <div className="flex items-baseline gap-3">
          <span className="font-brush text-sm text-[#e23636]">第三話</span>
          <h1 className="font-sfx text-3xl tracking-wide md:text-5xl">THE JOURNEY</h1>
        </div>
        <span className="rotate-2 border-2 border-[#0a0a0a] bg-[#0a0a0a] px-2 py-0.5 font-sfx text-xs tracking-widest text-white">
          ORIGIN STORY
        </span>
      </div>

      {/* Timeline spine */}
      <div className="relative z-10 mt-8 grow pl-12">
        <div className="absolute bottom-6 left-[7px] top-2 w-[3px] bg-[#0a0a0a]" />

        <div className="flex flex-col gap-10">
          {experiences.map((exp, index) => {
            const active = activeIndex === index
            return (
              <div
                key={index}
                onMouseEnter={() => setActiveIndex(index)}
                className="group relative"
              >
                {/* Node */}
                <div
                  className={`absolute -left-12 top-1 h-[17px] w-[17px] rounded-full border-[3px] border-[#0a0a0a] transition-all duration-200 ${
                    active ? 'scale-125 bg-[#e23636]' : 'bg-white'
                  }`}
                />

                <div
                  className={`relative border-[3px] border-[#0a0a0a] p-6 transition-all duration-200 ${
                    active
                      ? '-rotate-1 bg-white shadow-[7px_7px_0_#e23636]'
                      : 'bg-white shadow-[4px_4px_0_#0a0a0a]'
                  }`}
                >
                  {active && (
                    <span className="sfx absolute -right-3 -top-7 text-4xl rotate-6">
                      {exp.sfx}
                    </span>
                  )}

                  <div className="flex items-center gap-3">
                    <span className="font-brush text-sm tracking-[0.15em] text-[#0a0a0a]/60">
                      {exp.period}
                    </span>
                    <span className="flex items-center gap-1.5 border-2 border-[#0a0a0a] bg-[#e23636] px-2 py-0.5 font-sfx text-[11px] tracking-widest text-white">
                      {exp.status}
                    </span>
                  </div>

                  <h2 className="mt-3 font-sfx text-2xl tracking-wide md:text-4xl">
                    {exp.company}
                  </h2>
                  <p className="font-brush text-sm uppercase tracking-[0.2em] text-[#0a0a0a]/60">
                    {exp.role}
                  </p>

                  <p className="mt-4 max-w-xl font-brush text-base leading-relaxed text-[#0a0a0a]/80">
                    {exp.description}
                  </p>

                  <div className="mt-5 flex flex-wrap gap-2">
                    {exp.stack.map((item) => (
                      <span
                        key={item}
                        className="border-2 border-[#0a0a0a] bg-white px-3 py-1 font-sfx text-sm tracking-wide shadow-[2px_2px_0_#0a0a0a]"
                      >
                        {item}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            )
          })}

          {/* Origin marker */}
          <div className="relative">
            <div className="absolute -left-12 top-1 h-[17px] w-[17px] rounded-full border-[3px] border-dashed border-[#0a0a0a] bg-[#efece3]" />
            <p className="font-brush text-base tracking-[0.3em] text-[#0a0a0a]/40">
              — THE STORY BEGINS HERE —
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Experience
