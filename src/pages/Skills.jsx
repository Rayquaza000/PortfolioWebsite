import React, { useEffect, useState } from 'react'

function Skills({ setSelectedIndex }) {
  useEffect(() => { setSelectedIndex(1) }, [])
  const [activeSkill, setActiveSkill] = useState(null)

  const skills = [
    'Javascript', 'ReactJS', 'NodeJS', 'MongoDB',
    'HTML', 'CSS', 'Tailwindcss', 'Github',
  ]

  return (
    <div className="panel relative flex min-h-full w-full flex-col overflow-hidden p-4 md:p-6">
      <div className="halftone-soft pointer-events-none absolute inset-0 opacity-[0.06]" />

      {/* Chapter header */}
      <div className="relative z-10 flex flex-col items-start gap-2 border-b-[3px] border-[#0a0a0a] pb-3 md:flex-row md:items-center md:justify-between">
        <div className="flex items-baseline gap-3">
          <span className="font-brush text-sm text-[#e23636]">第一話</span>
          <h1 className="font-sfx text-3xl tracking-wide md:text-5xl">POWERS &amp; ABILITIES</h1>
        </div>
        <span className="rotate-2 border-2 border-[#0a0a0a] bg-[#e23636] px-2 py-0.5 font-sfx text-xs tracking-widest text-white shadow-[2px_2px_0_#0a0a0a]">
          ARSENAL UNLOCKED
        </span>
      </div>

      {/* Ability panels grid */}
      <div className="relative z-10 mt-5 grid grow grid-cols-2 gap-3 md:grid-cols-4">
        {skills.map((skill, i) => {
          const active = activeSkill === skill
          return (
            <div
              key={skill}
              onMouseEnter={() => setActiveSkill(skill)}
              onMouseLeave={() => setActiveSkill(null)}
              className={`relative flex min-h-[90px] flex-col items-center justify-center border-[3px] border-[#0a0a0a] transition-all duration-150 ${
                active
                  ? '-translate-y-1 -rotate-2 bg-[#0a0a0a] text-white shadow-[6px_6px_0_#e23636]'
                  : 'bg-white shadow-[4px_4px_0_#0a0a0a] hover:-translate-y-0.5'
              }`}
            >
              {active && (
                <div className="speedlines pointer-events-none absolute inset-0 opacity-25" />
              )}
              <span
                className={`relative font-brush text-xs tracking-[0.2em] ${
                  active ? 'text-[#e23636]' : 'text-[#0a0a0a]/40'
                }`}
              >
                技 {String(i + 1).padStart(2, '0')}
              </span>
              <span className="relative mt-1 font-sfx text-2xl tracking-wide">
                {skill}
              </span>
            </div>
          )
        })}
      </div>

      {/* SFX footer / focused ability */}
      <div className="relative z-10 mt-5 flex flex-col items-start gap-2 border-t-[3px] border-[#0a0a0a] pt-3 sm:flex-row sm:items-center sm:justify-between">
        <p className="font-brush text-sm tracking-[0.25em] text-[#0a0a0a]/60">
          HOVER A PANEL TO POWER UP
        </p>
        <span className="sfx text-2xl md:text-3xl">
          {activeSkill ? activeSkill.toUpperCase() + '!!' : 'READY?'}
        </span>
      </div>
    </div>
  )
}

export default Skills
