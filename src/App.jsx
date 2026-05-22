import { useRef, useState } from 'react'
import './App.css'
import { Outlet, useNavigate } from 'react-router-dom'

const CHAPTERS = [
  { name: 'Home',       label: 'The Introduction', kanji: '序章' },
  { name: 'Skills',     label: 'Powers & Abilities', kanji: '第一話' },
  { name: 'Projects',   label: 'Battles Fought',     kanji: '第二話' },
  { name: 'Experience', label: 'The Journey',        kanji: '第三話' },
  { name: 'Contact',    label: 'Send Word',          kanji: '最終話' },
]

function App({ selectedIndex, setSelectedIndex }) {
  const navigate = useNavigate()
  const lockRef = useRef(false)
  const [flip, setFlip] = useState(0)

  const items = CHAPTERS.map((c) => c.name)

  function goTo(newIndex, dir) {
    if (newIndex === selectedIndex) return
    setSelectedIndex(newIndex)
    setFlip(dir)
    navigate('/' + items[newIndex])
  }

  function handleWheel(e) {
    if (lockRef.current) return
    lockRef.current = true
    setTimeout(() => (lockRef.current = false), 420)

    if (e.deltaY < 0) {
      goTo(Math.max(selectedIndex - 1, 0), -1)
    } else {
      goTo(Math.min(selectedIndex + 1, items.length - 1), 1)
    }
  }

  return (
    <div className="flex h-full flex-col font-manga text-[#0a0a0a]">

      {/* ===== Masthead ===== */}
      <div className="relative flex items-end justify-between overflow-hidden border-b-[5px] border-[#0a0a0a] bg-[#0a0a0a] px-4 py-2 text-white md:px-8 md:pb-2 md:pt-3">
        <div className="speedlines pointer-events-none absolute inset-0 opacity-30" />
        <div className="relative flex items-baseline gap-2 md:gap-4">
          <span className="font-sfx text-[34px] leading-none tracking-wide sm:text-[46px] md:text-[58px]">
            PRATIK&nbsp;MEHTA
          </span>
          <span className="font-brush text-lg text-[#e23636] md:text-2xl">漫画</span>
        </div>
        <div className="relative hidden flex-col items-end leading-tight sm:flex">
          <span className="font-sfx text-xl tracking-widest text-[#e23636]">
            WEEKLY DEV JUMP
          </span>
          <span className="text-[10px] uppercase tracking-[0.35em] text-white/60">
            Vol.01 · Fullstack Arc
          </span>
        </div>
      </div>

      {/* thin ink rule */}
      <div className="h-[6px] w-full bg-[#0a0a0a]" />
      <div className="h-[3px] w-full bg-[#e23636]" />

      {/* ===== Body: chapter rail + page ===== */}
      <div className="flex h-full flex-col overflow-hidden md:flex-row">

        {/* Chapter rail (manga is read R→L, so chapters sit on the left as a spine) */}
        <div
          className="halftone-soft no-scrollbar flex w-full shrink-0 flex-row items-center gap-2 overflow-x-auto border-b-[5px] border-[#0a0a0a] bg-[#f3f0e7] px-3 py-2 md:w-[210px] md:flex-col md:justify-center md:gap-1 md:overflow-x-visible md:border-b-0 md:border-r-[5px] md:px-4 md:py-0"
          onWheel={handleWheel}
        >
          <p className="hidden rotate-[-2deg] self-start border-2 border-[#0a0a0a] bg-[#e23636] px-2 py-0.5 font-sfx text-sm tracking-widest text-white shadow-[3px_3px_0_#0a0a0a] md:mb-3 md:block">
            CONTENTS 目次
          </p>
          {CHAPTERS.map((c, key) => {
            const active = selectedIndex === key
            return (
              <button
                key={c.name}
                onClick={() => goTo(key, key > selectedIndex ? 1 : -1)}
                className={`group relative flex shrink-0 items-center gap-2 border-2 px-3 py-2 text-left transition-all duration-200 md:w-full ${
                  active
                    ? 'border-[#0a0a0a] bg-[#0a0a0a] text-white shadow-[4px_4px_0_#e23636] md:rotate-[-1.5deg]'
                    : 'border-transparent bg-transparent text-[#0a0a0a] hover:border-[#0a0a0a] hover:bg-white'
                }`}
              >
                <span
                  className={`font-brush text-[11px] ${
                    active ? 'text-[#e23636]' : 'text-[#0a0a0a]/50'
                  }`}
                >
                  {c.kanji}
                </span>
                <span className="flex flex-col leading-tight">
                  <span className="font-sfx text-lg tracking-wide">
                    {c.name}
                  </span>
                  <span
                    className={`hidden text-[9px] uppercase tracking-[0.2em] md:block ${
                      active ? 'text-white/60' : 'text-[#0a0a0a]/50'
                    }`}
                  >
                    {c.label}
                  </span>
                </span>
              </button>
            )
          })}
          <p className="mt-3 hidden text-center font-brush text-[10px] tracking-[0.3em] text-[#0a0a0a]/40 md:block">
            ← scroll to turn page
          </p>
        </div>

        {/* The manga page */}
        <div className="no-scrollbar relative flex grow overflow-y-auto overflow-x-hidden bg-[#efece3] p-3 md:overflow-hidden md:p-5">
          <div
            key={selectedIndex}
            className="animate-ink-pop w-full overflow-visible md:flex md:grow md:flex-row md:overflow-hidden"
            style={{ transformOrigin: flip >= 0 ? 'left center' : 'right center' }}
          >
            <Outlet />
          </div>

          {/* page number / to-be-continued */}
          <div className="pointer-events-none absolute bottom-2 right-6 hidden items-center gap-3 sm:flex">
            <span className="font-brush text-sm text-[#0a0a0a]/50">
              {selectedIndex === CHAPTERS.length - 1 ? '完 END' : '続く →'}
            </span>
            <span className="font-sfx text-2xl text-[#0a0a0a]/70">
              — {String(selectedIndex + 1).padStart(2, '0')} —
            </span>
          </div>
        </div>
      </div>
    </div>
  )
}

export default App
