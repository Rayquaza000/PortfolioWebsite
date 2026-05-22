import React, { useEffect, useState } from 'react'

function Contact({ setSelectedIndex }) {
  useEffect(() => {
    setSelectedIndex(4)
  }, [])

  const RECIPIENT = 'mehtapratik2001@gmail.com'

  const [name, setName] = useState('')
  const [subject, setSubject] = useState('')
  const [message, setMessage] = useState('')
  const [sent, setSent] = useState(false)

  const handleSubmit = (e) => {
    e.preventDefault()
    const body = `From: ${name}\n\n${message}`
    const mailto = `mailto:${RECIPIENT}?subject=${encodeURIComponent(
      subject
    )}&body=${encodeURIComponent(body)}`
    window.location.href = mailto
    setSent(true)
  }

  const Field = ({ tag, ...props }) => (
    <div className="mb-2 flex items-baseline gap-3 border-b-[3px] border-[#0a0a0a] py-2">
      <span className="w-14 font-sfx text-base tracking-widest text-[#0a0a0a]">
        {tag}
      </span>
      {props.children}
    </div>
  )

  return (
    <div className="grid min-h-full w-full grid-cols-1 gap-4 md:grid-cols-[0.8fr_1.2fr] md:gap-5 md:overflow-hidden">

      {/* Left — narrator bubble */}
      <div className="panel relative flex flex-col justify-between gap-6 overflow-hidden p-5 md:gap-0 md:p-7">
        <div className="speedlines pointer-events-none absolute inset-0 opacity-15" />
        <span className="rotate-[-2deg] self-start border-2 border-[#0a0a0a] bg-[#0a0a0a] px-3 py-1 font-sfx text-sm tracking-widest text-white md:text-base">
          最終話 · SEND WORD
        </span>

        <div className="bubble relative z-10 px-6 py-5">
          <p className="font-manga text-[15px] font-bold leading-snug">
            "Got a quest for me, or just want to say hi? Pen your message in
            the panel and seal it. The next chapter could be{' '}
            <span className="text-[#e23636]">ours</span>."
          </p>
        </div>

        <span className="sfx self-end text-3xl rotate-[-6deg] md:text-5xl">
          {sent ? 'SENT!!' : 'WRITE!!'}
        </span>
      </div>

      {/* Right — the message panel */}
      <form
        onSubmit={handleSubmit}
        className="panel relative flex flex-col overflow-hidden p-5 md:p-8"
      >
        <div className="halftone-soft pointer-events-none absolute inset-0 opacity-[0.05]" />

        <div className="relative flex items-center justify-between border-b-[3px] border-[#0a0a0a] pb-3">
          <h1 className="font-sfx text-3xl tracking-wide md:text-5xl">CONTACT</h1>
          <div className="flex h-14 w-12 rotate-3 flex-col items-center justify-center border-[3px] border-[#0a0a0a] bg-white text-center">
            <span className="font-brush text-[9px] tracking-widest">PUNE</span>
            <span className="font-sfx text-lg text-[#e23636]">✺</span>
            <span className="font-brush text-[8px]">2026</span>
          </div>
        </div>

        <div className="relative mt-5 flex grow flex-col">
          <Field tag="TO">
            <span className="text-sm font-bold text-[#0a0a0a]">{RECIPIENT}</span>
          </Field>

          <Field tag="FROM">
            <input
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="your name"
              className="flex-1 bg-transparent font-manga text-sm font-bold text-[#0a0a0a] placeholder-[#0a0a0a]/35 outline-none"
            />
          </Field>

          <Field tag="RE">
            <input
              required
              value={subject}
              onChange={(e) => setSubject(e.target.value)}
              placeholder="subject"
              className="flex-1 bg-transparent font-manga text-sm font-bold text-[#0a0a0a] placeholder-[#0a0a0a]/35 outline-none"
            />
          </Field>

          <textarea
            required
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            placeholder="Dear Pratik,"
            className="mt-3 min-h-[160px] w-full grow resize-none border-[3px] border-[#0a0a0a] bg-white p-4 font-manga text-[15px] font-medium leading-relaxed text-[#0a0a0a] placeholder-[#0a0a0a]/35 shadow-[inset_3px_3px_0_rgba(0,0,0,0.06)] outline-none"
          />

          <div className="mt-5 flex items-end justify-between">
            <div>
              <div className="h-[3px] w-44 bg-[#0a0a0a]" />
              <span className="mt-1 block font-brush text-xs tracking-[0.2em] text-[#0a0a0a]/60">
                {name || 'signature'}
              </span>
            </div>

            <button
              type="submit"
              className="border-[3px] border-[#0a0a0a] bg-[#e23636] px-7 py-3 font-sfx text-lg tracking-widest text-white shadow-[5px_5px_0_#0a0a0a] transition-all duration-150 hover:translate-x-0.5 hover:translate-y-0.5 hover:shadow-[2px_2px_0_#0a0a0a]"
            >
              {sent ? 'SENT ✓' : 'SEAL & SEND'}
            </button>
          </div>

          {sent && (
            <p className="mt-3 font-brush text-xs tracking-[0.2em] text-[#0a0a0a]/60">
              Your mail client should be opening — hit send there to deliver.
            </p>
          )}
        </div>
      </form>
    </div>
  )
}

export default Contact
