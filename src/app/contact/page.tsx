'use client'

import { useState, useRef, useEffect } from 'react'
import NavBar from '@/components/layout/NavBar'
import { Send, MapPin, Mail, ArrowRight } from 'lucide-react'

// ── Decorative SVG: woven thread motif ────────────────────────────────────────
function WovenThreadSVG() {
  return (
    <svg viewBox="0 0 320 200" xmlns="http://www.w3.org/2000/svg" className="w-full h-full" aria-hidden="true">
      {/* Warp threads (vertical) */}
      {[40, 70, 100, 130, 160, 190, 220, 250, 280].map((x, i) => (
        <line key={`warp-${i}`} x1={x} y1="10" x2={x} y2="190" stroke="#C4A882" strokeWidth="0.8" opacity="0.3" />
      ))}
      {/* Weft threads (horizontal, woven effect) */}
      {[30, 50, 70, 90, 110, 130, 150, 170].map((y, i) => (
        <path
          key={`weft-${i}`}
          d={`M 30,${y} ${[40, 70, 100, 130, 160, 190, 220, 250, 280].map((x, j) =>
            `${j % 2 === i % 2 ? `Q ${x - 10},${y - 8} ${x},${y} Q ${x + 10},${y + 8}` : `Q ${x - 10},${y + 8} ${x},${y} Q ${x + 10},${y - 8}`} `
          ).join('')} ${290},${y}`}
          stroke="#7A1B1B"
          strokeWidth="1"
          fill="none"
          opacity={0.08 + i * 0.02}
        />
      ))}
      {/* Highlighted accent thread — draws in, holds, erases, repeats with fade */}
      <path
        d="M 30,100 Q 55,88 70,100 Q 85,112 100,100 Q 115,88 130,100 Q 145,112 160,100 Q 175,88 190,100 Q 205,112 220,100 Q 235,88 250,100 Q 265,112 280,100 L 290,100"
        stroke="#7A1B1B"
        strokeWidth="2"
        fill="none"
      >
        {/* Draw in → hold → erase */}
        <animate
          attributeName="stroke-dasharray"
          values="0 400;400 0;400 0;0 400"
          keyTimes="0;0.35;0.65;1"
          dur="5s"
          repeatCount="indefinite"
          calcMode="spline"
          keySplines="0.4 0 0.6 1;0 0 1 1;0.4 0 0.6 1"
        />
        {/* Fade in at start, fade out at end */}
        <animate
          attributeName="opacity"
          values="0;0.45;0.45;0"
          keyTimes="0;0.12;0.82;1"
          dur="5s"
          repeatCount="indefinite"
        />
      </path>
      {/* Shuttle — travels left to right, fades in and out */}
      <ellipse cx="30" cy="100" rx="18" ry="6" fill="#7A1B1B">
        <animateMotion
          path="M 0,0 L 260,0"
          dur="5s"
          repeatCount="indefinite"
        />
        <animate
          attributeName="opacity"
          values="0;0.18;0.18;0"
          keyTimes="0;0.08;0.88;1"
          dur="5s"
          repeatCount="indefinite"
        />
      </ellipse>
    </svg>
  )
}

// ── Scroll reveal hook ─────────────────────────────────────────────────────────
function useReveal() {
  const ref = useRef<HTMLDivElement>(null)
  useEffect(() => {
    const el = ref.current
    if (!el) return
    const obs = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) { el.classList.add('visible'); obs.disconnect() } },
      { threshold: 0.12 }
    )
    obs.observe(el)
    return () => obs.disconnect()
  }, [])
  return ref
}

const ENQUIRY_TYPES = [
  'General Enquiry',
  'Muga Silk',
  'Eri Silk',
  'Paat Silk',
  'Custom / Bulk Order',
  'Wholesale & Trade',
]

type Status = 'idle' | 'loading' | 'success' | 'error'

export default function ContactPage() {
  const [form, setForm] = useState({ name: '', email: '', enquiryType: ENQUIRY_TYPES[0], message: '' })
  const [status, setStatus] = useState<Status>('idle')
  const [errorMsg, setErrorMsg] = useState('')

  const leftRef = useReveal()
  const formRef = useReveal()

  function handleChange(e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) {
    setForm(prev => ({ ...prev, [e.target.name]: e.target.value }))
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    setStatus('loading')
    setErrorMsg('')

    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      })
      const data = await res.json()
      if (!res.ok) {
        setErrorMsg(data.error || 'Something went wrong.')
        setStatus('error')
      } else {
        setStatus('success')
        setForm({ name: '', email: '', enquiryType: ENQUIRY_TYPES[0], message: '' })
      }
    } catch {
      setErrorMsg('Network error. Please try again.')
      setStatus('error')
    }
  }

  return (
    <div className="min-h-screen flex flex-col" style={{ background: '#EDE8DF' }}>
      <NavBar />

      {/* ── Page Hero ── */}
      <section className="px-4 sm:px-8 md:px-12 lg:px-16 xl:px-28 2xl:px-58 pt-10 pb-8 md:pt-16 md:pb-12">
        <p className="anim-fade-up text-[10px] tracking-[0.35em] uppercase text-[#8A8A8A] mb-3">
          Get in touch
        </p>
        <h1 className="anim-fade-up anim-delay-150 font-[family-name:var(--font-heading)] text-[42px] sm:text-[54px] md:text-[64px] lg:text-[74px] leading-[1.05] font-light text-[#1C1C1C]">
          Let&rsquo;s Begin a<br />
          <em className="not-italic font-[family-name:var(--font-script)] text-[#7A1B1B]">Conversation</em>
        </h1>
        <div className="anim-fade-up anim-delay-300 mt-5 w-16 h-px bg-[#7A1B1B] opacity-60" />
      </section>

      {/* ── Two-column body ── */}
      <section className="flex-1 px-4 sm:px-8 md:px-12 lg:px-16 xl:px-28 2xl:px-58 pb-20 md:pb-28">
        <div className="grid md:grid-cols-[1fr_1.1fr] gap-12 lg:gap-20 items-start">

          {/* Left — Contact Info */}
          <div ref={leftRef} className="reveal space-y-10">
            {/* Woven thread illustration */}
            <div className="w-full h-36 opacity-60">
              <WovenThreadSVG />
            </div>

            <div className="space-y-5">
              <p className="font-[family-name:var(--font-body)] text-[15px] leading-relaxed text-[#4A4A4A]">
                Whether you&rsquo;re drawn to the golden lustre of Muga, the earthy warmth of Eri,
                or the fine drape of Paat — every weave has a story, and every story begins with
                a single thread of inquiry.
              </p>
              <p className="font-[family-name:var(--font-body)] text-[15px] leading-relaxed text-[#4A4A4A]">
                Write to us about custom orders, bulk enquiries, or simply to learn more about the
                handloom heritage of Assam. We&rsquo;ll get back to you within 1–2 business days.
              </p>
            </div>

            {/* Contact details */}
            <div className="space-y-4 pt-2">
              <div className="flex items-start gap-3">
                <div className="mt-0.5 w-8 h-8 rounded-full border border-[#7A1B1B] border-opacity-30 flex items-center justify-center flex-shrink-0">
                  <Mail size={14} className="text-[#7A1B1B]" />
                </div>
                <div>
                  <p className="text-[10px] tracking-[0.25em] uppercase text-[#8A8A8A] mb-0.5">Email</p>
                  <p className="font-[family-name:var(--font-body)] text-[14px] text-[#1C1C1C]">sarada12t@gmail.com</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <div className="mt-0.5 w-8 h-8 rounded-full border border-[#7A1B1B] border-opacity-30 flex items-center justify-center flex-shrink-0">
                  <MapPin size={14} className="text-[#7A1B1B]" />
                </div>
                <div>
                  <p className="text-[10px] tracking-[0.25em] uppercase text-[#8A8A8A] mb-0.5">Origin</p>
                  <p className="font-[family-name:var(--font-body)] text-[14px] text-[#1C1C1C]">Assam, India<br /><span className="text-[#8A8A8A] text-[12px]">Brahmaputra Valley</span></p>
                </div>
              </div>
            </div>

            {/* Decorative quote */}
            <blockquote className="border-l-2 border-[#7A1B1B] pl-5 py-1">
              <p className="font-[family-name:var(--font-body)] italic text-[15px] text-[#4A4A4A] leading-relaxed">
                &ldquo;Every thread woven by hand carries the warmth of the weaver&rsquo;s breath.&rdquo;
              </p>
            </blockquote>
          </div>

          {/* Right — Enquiry Form */}
          <div ref={formRef} className="reveal">
            {status === 'success' ? (
              <div className="bg-[#FAF7F2] border border-[#E0D8CC] rounded-2xl p-10 text-center space-y-5">
                <div className="w-12 h-12 rounded-full border-2 border-[#7A1B1B] flex items-center justify-center mx-auto">
                  <ArrowRight size={20} className="text-[#7A1B1B]" />
                </div>
                <h2 className="font-[family-name:var(--font-heading)] text-3xl font-light text-[#1C1C1C]">
                  Thank you, your message has been sent.
                </h2>
                <p className="font-[family-name:var(--font-body)] text-[14px] text-[#4A4A4A]">
                  We&rsquo;ll weave our way back to you within 1–2 business days.
                </p>
                <button
                  onClick={() => setStatus('idle')}
                  className="mt-2 text-[11px] tracking-[0.25em] uppercase text-[#7A1B1B] hover:opacity-70 transition-opacity"
                >
                  Send another message
                </button>
              </div>
            ) : (
              <form
                onSubmit={handleSubmit}
                noValidate
                className="bg-[#FAF7F2] border border-[#E0D8CC] rounded-2xl p-7 md:p-10 space-y-6 shadow-sm"
              >
                <h2 className="font-[family-name:var(--font-heading)] text-2xl md:text-3xl font-light text-[#1C1C1C] mb-1">
                  Send us an enquiry
                </h2>

                {/* Name + Email */}
                <div className="grid sm:grid-cols-2 gap-5">
                  <label className="flex flex-col gap-1.5">
                    <span className="text-[10px] tracking-[0.22em] uppercase text-[#8A8A8A]">Your Name <span className="text-[#7A1B1B]">*</span></span>
                    <input
                      type="text"
                      name="name"
                      value={form.name}
                      onChange={handleChange}
                      required
                      placeholder="e.g. Priya Sharma"
                      className="w-full bg-white border border-[#E0D8CC] rounded-lg px-4 py-3 text-[14px] font-[family-name:var(--font-body)] text-[#1C1C1C] placeholder:text-[#C4BAB0] focus:outline-none focus:border-[#7A1B1B] focus:ring-2 focus:ring-[#7A1B1B]/20 transition-all"
                    />
                  </label>
                  <label className="flex flex-col gap-1.5">
                    <span className="text-[10px] tracking-[0.22em] uppercase text-[#8A8A8A]">Email Address <span className="text-[#7A1B1B]">*</span></span>
                    <input
                      type="email"
                      name="email"
                      value={form.email}
                      onChange={handleChange}
                      required
                      placeholder="you@example.com"
                      className="w-full bg-white border border-[#E0D8CC] rounded-lg px-4 py-3 text-[14px] font-[family-name:var(--font-body)] text-[#1C1C1C] placeholder:text-[#C4BAB0] focus:outline-none focus:border-[#7A1B1B] focus:ring-2 focus:ring-[#7A1B1B]/20 transition-all"
                    />
                  </label>
                </div>

                {/* Enquiry type */}
                <label className="flex flex-col gap-1.5">
                  <span className="text-[10px] tracking-[0.22em] uppercase text-[#8A8A8A]">Type of Enquiry</span>
                  <div className="relative">
                    <select
                      name="enquiryType"
                      value={form.enquiryType}
                      onChange={handleChange}
                      className="w-full appearance-none bg-white border border-[#E0D8CC] rounded-lg px-4 py-3 pr-10 text-[14px] font-[family-name:var(--font-body)] text-[#1C1C1C] focus:outline-none focus:border-[#7A1B1B] focus:ring-2 focus:ring-[#7A1B1B]/20 transition-all cursor-pointer"
                    >
                      {ENQUIRY_TYPES.map(t => <option key={t} value={t}>{t}</option>)}
                    </select>
                    <div className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2">
                      <svg width="12" height="7" viewBox="0 0 12 7" fill="none">
                        <path d="M1 1l5 5 5-5" stroke="#8A8A8A" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                      </svg>
                    </div>
                  </div>
                </label>

                {/* Message */}
                <label className="flex flex-col gap-1.5">
                  <span className="text-[10px] tracking-[0.22em] uppercase text-[#8A8A8A]">Your Message <span className="text-[#7A1B1B]">*</span></span>
                  <textarea
                    name="message"
                    value={form.message}
                    onChange={handleChange}
                    required
                    rows={5}
                    placeholder="Tell us what you're looking for — fabric type, occasion, quantity, or any questions about our weaves…"
                    className="w-full bg-white border border-[#E0D8CC] rounded-lg px-4 py-3 text-[14px] font-[family-name:var(--font-body)] text-[#1C1C1C] placeholder:text-[#C4BAB0] focus:outline-none focus:border-[#7A1B1B] focus:ring-2 focus:ring-[#7A1B1B]/20 transition-all resize-none"
                  />
                </label>

                {/* Error */}
                {status === 'error' && (
                  <p className="text-[13px] font-[family-name:var(--font-body)] text-red-600 bg-red-50 border border-red-200 rounded-lg px-4 py-2.5">
                    {errorMsg}
                  </p>
                )}

                {/* Submit */}
                <button
                  type="submit"
                  disabled={status === 'loading'}
                  className="w-full flex items-center justify-center gap-2 bg-[#7A1B1B] hover:bg-[#5C1212] disabled:opacity-60 disabled:cursor-not-allowed text-[#FAF7F2] rounded-lg px-6 py-4 text-[11px] tracking-[0.28em] uppercase transition-colors duration-200 font-[family-name:var(--font-body)]"
                >
                  {status === 'loading' ? (
                    <>
                      <span className="w-4 h-4 border-2 border-[#FAF7F2] border-t-transparent rounded-full animate-spin" />
                      Sending…
                    </>
                  ) : (
                    <>
                      <Send size={14} />
                      Send Enquiry
                    </>
                  )}
                </button>

                <p className="text-center text-[11px] text-[#8A8A8A] font-[family-name:var(--font-body)]">
                  We respond within 1–2 business days.
                </p>
              </form>
            )}
          </div>
        </div>
      </section>

    </div>
  )
}
