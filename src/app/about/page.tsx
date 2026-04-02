'use client'

import Link from 'next/link'
import { useRef, useEffect } from 'react'
import NavBar from '@/components/layout/NavBar'
import { ArrowRight } from 'lucide-react'

// ── Scroll reveal ─────────────────────────────────────────────────────────────
function useReveal() {
  const ref = useRef<HTMLDivElement>(null)
  useEffect(() => {
    const el = ref.current
    if (!el) return
    const obs = new IntersectionObserver(
      ([e]) => { if (e.isIntersecting) { el.classList.add('visible'); obs.disconnect() } },
      { threshold: 0.08 }
    )
    obs.observe(el)
    return () => obs.disconnect()
  }, [])
  return ref
}

// ── Animated loom SVG ─────────────────────────────────────────────────────────
function WeaveLoomSVG() {
  const WARPS   = [46, 88, 130, 172, 214, 256, 298, 340]
  const WEFTS = [
    { y: 72,  dir: 'L', begin: 0   },
    { y: 105, dir: 'R', begin: 1.2 },
    { y: 138, dir: 'L', begin: 2.4 },
    { y: 171, dir: 'R', begin: 3.6 },
    { y: 204, dir: 'L', begin: 4.8 },
    { y: 237, dir: 'R', begin: 6.0 },
    { y: 270, dir: 'L', begin: 7.2 },
  ]
  const DUR = 8          // seconds per weft thread cycle
  const THREAD_LEN = 350 // approximate path length

  return (
    <svg
      viewBox="0 0 390 310"
      xmlns="http://www.w3.org/2000/svg"
      className="w-full h-full"
      aria-label="Animated loom weaving illustration"
    >
      {/* ── Loom frame ── */}
      <rect x="18" y="18" width="354" height="274" rx="3" fill="none" stroke="#C4A882" strokeWidth="1.5" opacity="0.25" />

      {/* ── Top & bottom beams ── */}
      <rect x="18" y="18"  width="354" height="10" rx="2" fill="#C4A882" opacity="0.2" />
      <rect x="18" y="282" width="354" height="10" rx="2" fill="#C4A882" opacity="0.2" />

      {/* ── Warp threads ── */}
      {WARPS.map((x, i) => (
        <line key={i} x1={x} y1="28" x2={x} y2="282" stroke="#C4A882" strokeWidth="1.3" opacity="0.28" />
      ))}

      {/* ── Weft threads — draw in, hold, fade out, repeat ── */}
      {WEFTS.map(({ y, dir, begin }, i) => {
        const x1 = dir === 'L' ? 18  : 372
        const x2 = dir === 'L' ? 372 : 18
        return (
          <line
            key={i}
            x1={x1} y1={y}
            x2={x2} y2={y}
            stroke="#7A1B1B"
            strokeWidth="1.6"
            strokeDasharray={THREAD_LEN}
          >
            {/* Draw in → hold → reset */}
            <animate
              attributeName="stroke-dashoffset"
              values={`${THREAD_LEN};0;0;${THREAD_LEN}`}
              keyTimes="0;0.28;0.68;0.72"
              dur={`${DUR}s`}
              begin={`${begin}s`}
              repeatCount="indefinite"
              calcMode="spline"
              keySplines="0.4 0 0.6 1;0 0 1 1;0 0 1 1"
            />
            {/* Fade in → hold → fade out */}
            <animate
              attributeName="opacity"
              values="0;0.6;0.6;0;0"
              keyTimes="0;0.06;0.64;0.76;1"
              dur={`${DUR}s`}
              begin={`${begin}s`}
              repeatCount="indefinite"
            />
          </line>
        )
      })}

      {/* ── Shuttle ── */}
      <g transform="translate(18, 170)">
        <ellipse cx="0" cy="0" rx="26" ry="7" fill="#7A1B1B">
          <animateMotion
            dur="2.5s"
            repeatCount="indefinite"
            path="M 0,0 L 354,0 L 0,0"
            calcMode="linear"
          />
          <animate
            attributeName="opacity"
            values="0;0.5;0.5;0"
            keyTimes="0;0.06;0.9;1"
            dur="2.5s"
            repeatCount="indefinite"
          />
        </ellipse>
      </g>

      {/* ── Decorative label ── */}
      <text
        x="194"
        y="306"
        textAnchor="middle"
        fontFamily="Georgia, serif"
        fontSize="7.5"
        fill="#8A7A78"
        letterSpacing="3.5"
        opacity="0.55"
      >
        BRAHMAPUTRA · LOOM
      </text>
    </svg>
  )
}

// ── Silk type card ─────────────────────────────────────────────────────────────
function SilkCard({ name, tagline, description, href, accent }: {
  name: string; tagline: string; description: string; href: string; accent: string
}) {
  return (
    <Link href={href} className="group block bg-[#EDE8DF] hover:bg-[#E5DDD4] rounded-2xl p-6 transition-colors duration-200">
      <div className="flex items-start justify-between mb-3">
        <span
          className="text-[9px] tracking-[0.32em] uppercase font-[family-name:var(--font-body)] px-2.5 py-1 rounded-full border"
          style={{ color: accent, borderColor: `${accent}44`, background: `${accent}12` }}
        >
          {name}
        </span>
        <ArrowRight
          size={16}
          className="opacity-0 group-hover:opacity-100 transition-opacity duration-200"
          style={{ color: accent }}
        />
      </div>
      <p className="font-[family-name:var(--font-heading)] text-[22px] font-light text-[#1C1C1C] leading-snug mb-2">
        {tagline}
      </p>
      <p className="font-[family-name:var(--font-body)] text-[13px] text-[#4A4A4A] leading-relaxed">
        {description}
      </p>
    </Link>
  )
}

// ── Page ──────────────────────────────────────────────────────────────────────
export default function AboutPage() {
  const storyRef  = useReveal()
  const silksRef  = useReveal()
  const ctaRef    = useReveal()

  return (
    <div className="flex flex-col" style={{ background: '#EDE8DF' }}>
      <NavBar />

      {/* ════════════════════════════════════════════
          SECTION 1 — HERO  (≈ 1 full viewport)
      ════════════════════════════════════════════ */}
      <section className="min-h-[92vh] flex flex-col justify-center px-4 sm:px-8 md:px-12 lg:px-16 xl:px-28 2xl:px-58 pt-4 pb-20">
        <div className="max-w-3xl">

          {/* Geography label */}
          <p className="anim-fade-up text-[10px] tracking-[0.38em] uppercase text-[#8A8A8A] mb-5">
            Assam · Brahmaputra Valley
          </p>

          {/* Main heading */}
          <h1 className="anim-fade-up anim-delay-150 font-[family-name:var(--font-heading)] text-[48px] sm:text-[60px] md:text-[70px] lg:text-[84px] xl:text-[96px] leading-[1.02] font-light text-[#1C1C1C] tracking-tight">
            Threads that carry<br />
            a civilization&rsquo;s<br />
            <em className="not-italic text-[#7A1B1B]">soul.</em>
          </h1>

          {/* Script line */}
          <p className="anim-fade-up anim-delay-300 font-[family-name:var(--font-script)] text-[28px] sm:text-[34px] md:text-[40px] text-[#4A4A4A] mt-4 leading-snug">
            Juthika by Momita
          </p>

          {/* Divider */}
          <div className="anim-fade-up anim-delay-450 w-12 h-px bg-[#7A1B1B] opacity-60 my-7" />

          {/* Description */}
          <p className="anim-fade-up anim-delay-500 font-[family-name:var(--font-body)] text-[16px] md:text-[17px] leading-relaxed text-[#4A4A4A] max-w-lg">
            We are a small-batch atelier rooted in the Brahmaputra Valley, where the air
            is thick with morning mist and the looms never sleep. Every piece we make is
            handwoven by master artisans whose families have carried this craft for generations.
          </p>

          {/* Silk type chips */}
          <div className="anim-fade-up anim-delay-500 flex flex-wrap gap-2.5 mt-8">
            {[
              { label: 'Muga Silk', color: '#C4881A' },
              { label: 'Eri Silk',  color: '#7A4A2A' },
              { label: 'Paat Silk', color: '#2A5A7A' },
            ].map(({ label, color }) => (
              <span
                key={label}
                className="text-[10px] tracking-[0.28em] uppercase font-[family-name:var(--font-body)] px-4 py-2 rounded-full border"
                style={{ color, borderColor: `${color}55`, background: `${color}10` }}
              >
                {label}
              </span>
            ))}
          </div>
        </div>

        {/* Scroll nudge */}
        <div className="anim-fadein anim-delay-500 absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 opacity-40 hidden md:flex">
          <span className="text-[9px] tracking-[0.35em] uppercase text-[#4A4A4A] font-[family-name:var(--font-body)]">Scroll</span>
          <div className="w-px h-8 bg-[#4A4A4A]" />
        </div>
      </section>

      {/* ════════════════════════════════════════════
          SECTION 2 — STORY  (≈ 1 full viewport)
      ════════════════════════════════════════════ */}
      <section style={{ background: '#FFF3DE' }} className="px-4 sm:px-8 md:px-12 lg:px-16 xl:px-28 2xl:px-58 py-20 md:py-28 lg:py-36">

        {/* Two-column: text | animation */}
        <div ref={storyRef} className="reveal grid md:grid-cols-2 gap-12 lg:gap-20 items-center mb-20 md:mb-28">

          {/* Left — Story text */}
          <div className="flex flex-col gap-7">
            <div>
              <p className="text-[10px] tracking-[0.35em] uppercase text-[#8A8A8A] mb-3">Who We Are</p>
              <h2 className="font-[family-name:var(--font-heading)] text-[36px] sm:text-[44px] md:text-[40px] lg:text-[52px] font-light text-[#1C1C1C] leading-[1.1]">
                A small atelier with a<br />
                <span className="text-[#7A1B1B] font-medium">centuries-old soul.</span>
              </h2>
            </div>

            <div className="flex flex-col gap-4 font-[family-name:var(--font-body)] text-[15px] text-[#4A4A4A] leading-relaxed">
              <p>
                Juthika was born from Momita&rsquo;s deep love for Assam&rsquo;s textile heritage — a heritage
                that lives in the hands of weavers who have been tending their looms long before
                any of us were born.
              </p>
              <p>
                Our Muga and Eri silks are carefully crafted under Team Juthika&rsquo;s close supervision —
                from the forests of Assam where the silkworms feed, to the final fabric that arrives
                at your door. Nothing is rushed. Nothing is mass-produced.
              </p>
              <p>
                The result is silk that feels like a living thing — because, in a very real sense, it is.
                GI-protected Muga that deepens in colour with age. Eri that drapes with earthy warmth.
                Paat that shimmers with the cool light of the Brahmaputra.
              </p>
            </div>

            <blockquote className="border-l-2 border-[#7A1B1B] pl-5 mt-2">
              <p className="font-[family-name:var(--font-body)] italic text-[15px] text-[#7A1B1B] leading-relaxed">
                &ldquo;We don&rsquo;t just sell fabric. We carry forward a civilization.&rdquo;
              </p>
              <footer className="text-[11px] tracking-[0.2em] uppercase text-[#8A8A8A] mt-2 font-[family-name:var(--font-body)]">
                — Momita, Founder
              </footer>
            </blockquote>
          </div>

          {/* Right — Loom animation */}
          <div className="w-full aspect-[4/3] flex items-center justify-center">
            <WeaveLoomSVG />
          </div>
        </div>

        {/* Three silk cards */}
        <div ref={silksRef} className="reveal grid grid-cols-1 sm:grid-cols-3 gap-4">
          <SilkCard
            href="/muga"
            name="Muga Silk"
            tagline="The Natural Golden Sheen"
            description="GI-protected and utterly unique to Assam. Muga deepens in lustre with every wash — a living, breathing fabric."
            accent="#C4881A"
          />
          <SilkCard
            href="/eri"
            name="Eri Silk"
            tagline="The Peace Silk"
            description="Spun without harming the silkworm, Eri drapes with earthy warmth. Ahimsa in every thread."
            accent="#7A4A2A"
          />
          <SilkCard
            href="/paat"
            name="Paat Silk"
            tagline="Cool as the River's Light"
            description="The fine, luminous mulberry silk of Assam. Light to wear, rich in heritage, and endlessly versatile."
            accent="#2A5A7A"
          />
        </div>
      </section>

      {/* ════════════════════════════════════════════
          SECTION 3 — CTA  (full-width maroon band)
      ════════════════════════════════════════════ */}
      <section
        ref={ctaRef}
        className="reveal px-4 sm:px-8 md:px-12 lg:px-16 xl:px-28 2xl:px-58 py-24 md:py-32 flex flex-col items-center text-center"
        style={{ background: '#7A1B1B' }}
      >
        <p className="text-[10px] tracking-[0.38em] uppercase text-[#C4A882]/70 mb-5 font-[family-name:var(--font-body)]">
          Shop the Collection
        </p>
        <h2 className="font-[family-name:var(--font-heading)] text-[36px] sm:text-[48px] md:text-[60px] lg:text-[70px] font-light text-[#FAF7F2] leading-[1.1] mb-4">
          The Collection Awaits.
        </h2>
        <p className="font-[family-name:var(--font-script)] text-[24px] sm:text-[30px] text-[#C4A882] mb-10 leading-snug">
          Each piece, a conversation.
        </p>
        <Link
          href="/collection"
          className="inline-flex items-center gap-3 bg-[#FAF7F2] hover:bg-white text-[#7A1B1B] font-[family-name:var(--font-heading)] text-base md:text-lg tracking-widest uppercase px-10 py-4 rounded-lg transition-all duration-200 hover:scale-[1.02] active:scale-[0.97]"
        >
          Explore the Collection
          <ArrowRight size={18} />
        </Link>
      </section>
    </div>
  )
}
