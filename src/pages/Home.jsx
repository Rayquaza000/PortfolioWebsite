import React, { useEffect } from 'react'
import heroImg from '../assets/hero.png'

function Home({ setSelectedIndex }) {
  useEffect(() => {
    setSelectedIndex(0)
  }, [])

  return (
    <div className="grid grow grid-cols-1 gap-5 overflow-hidden md:grid-cols-[1.05fr_0.95fr]">

      {/* LEFT PANEL — the establishing shot */}
      <div className="panel relative flex flex-col justify-between overflow-hidden p-8">
        <div className="speedlines pointer-events-none absolute inset-0 opacity-15" />

        <span className="rotate-[-2deg] self-start border-2 border-[#0a0a0a] bg-[#0a0a0a] px-3 py-1 font-sfx text-base tracking-widest text-white">
          序章 · THE INTRODUCTION
        </span>

        <div className="relative z-10">
          <p className="font-brush text-lg text-[#e23636]">— and so, the story opens —</p>
          <h1 className="font-sfx text-[64px] leading-[0.95] tracking-wide md:text-[78px]">
            HELLO,<br />I AM<br />
            <span className="text-[#e23636]">PRATIK MEHTA.</span>
          </h1>
        </div>

        <p className="relative z-10 max-w-md font-brush text-base leading-relaxed text-[#0a0a0a]/80">
          A fullstack web developer dwelling in Akurdi, Pune — currently
          questing through the MERN realm.
        </p>
      </div>

      {/* RIGHT COLUMN — portrait + dialogue */}
      <div className="grid grid-rows-[1.4fr_1fr] gap-5 overflow-hidden">

        {/* Portrait panel */}
        <div className="panel relative overflow-hidden">
          <div className="halftone absolute inset-0 opacity-[0.08]" />
          <img
            src={heroImg}
            alt="Pratik"
            className="h-full w-full object-cover grayscale contrast-125"
          />
          <span className="sfx absolute right-3 top-3 text-4xl rotate-6">
            DON!!
          </span>
          <div className="absolute bottom-0 left-0 border-r-2 border-t-2 border-[#0a0a0a] bg-white px-3 py-1 font-brush text-xs tracking-widest">
            THE PROTAGONIST
          </div>
        </div>

        {/* Speech bubble panel */}
        <div className="panel relative flex items-center p-5">
          <div className="bubble flex-1 px-6 py-4">
            <p className="font-manga text-[15px] font-bold leading-snug">
              "At present, I fight bugs and ship SaaS products over at{' '}
              <span className="text-[#e23636]">BizzFly</span>. The journey is
              far from over..."
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Home
