'use client'

import Image from 'next/image'
import Link from 'next/link'
import { useRef, useEffect } from 'react'
import NavBar from '@/components/layout/NavBar'
import { PRODUCTS, BRIDAL_SLUGS } from '@/lib/products'
import type { Product } from '@/lib/products'
import { ArrowRight } from 'lucide-react'

// ── Scroll reveal ──────────────────────────────────────────────────────────────
function useReveal(threshold = 0.07) {
  const ref = useRef<HTMLDivElement>(null)
  useEffect(() => {
    const el = ref.current
    if (!el) return
    const obs = new IntersectionObserver(
      ([e]) => { if (e.isIntersecting) { el.classList.add('visible'); obs.disconnect() } },
      { threshold }
    )
    obs.observe(el)
    return () => obs.disconnect()
  }, [threshold])
  return ref
}

// ── Rotating mandala SVG (quote section bg) ───────────────────────────────────
const rc = (n: number) => Math.round(n * 1e6) / 1e6

function BridalMandalaSVG() {
  const frames = [
    { r: 170, dur: 38, cw: true  },
    { r: 130, dur: 28, cw: false },
    { r: 92,  dur: 21, cw: true  },
    { r: 58,  dur: 15, cw: false },
    { r: 30,  dur: 10, cw: true  },
  ]
  return (
    <svg viewBox="0 0 400 400" xmlns="http://www.w3.org/2000/svg" className="w-full h-full" aria-hidden="true">
      {Array.from({ length: 24 }).map((_, i) => {
        const angle = (i * 15 * Math.PI) / 180
        return (
          <line key={i}
            x1={rc(200 + 180 * Math.cos(angle))} y1={rc(200 + 180 * Math.sin(angle))}
            x2={rc(200 + 188 * Math.cos(angle))} y2={rc(200 + 188 * Math.sin(angle))}
            stroke="#C4A882" strokeWidth="0.5" opacity="0.2"
          />
        )
      })}
      {frames.map(({ r, dur, cw }, i) => {
        const half = r * 0.707
        return (
          <rect key={i} x={200 - half} y={200 - half} width={half * 2} height={half * 2}
            fill="none" stroke="#C4A882" strokeWidth={i === 0 ? 0.4 : 0.5} opacity={0.1 + i * 0.04}>
            <animateTransform attributeName="transform" type="rotate"
              from="45 200 200" to={cw ? '405 200 200' : '-315 200 200'}
              dur={`${dur}s`} repeatCount="indefinite" />
          </rect>
        )
      })}
      {Array.from({ length: 8 }).map((_, i) => {
        const angle = (i * 45 * Math.PI) / 180
        return (
          <line key={i}
            x1={rc(200 + 20 * Math.cos(angle))} y1={rc(200 + 20 * Math.sin(angle))}
            x2={rc(200 + 165 * Math.cos(angle))} y2={rc(200 + 165 * Math.sin(angle))}
            stroke="#C4A882" strokeWidth="0.3" opacity="0.1"
          />
        )
      })}
      <circle cx="200" cy="200" r="18" fill="none" stroke="#C4A882" strokeWidth="0.5" opacity="0.35" />
      <circle cx="200" cy="200" r="8"  fill="none" stroke="#C4A882" strokeWidth="0.6" opacity="0.4"  />
      <circle cx="200" cy="200" r="3"  fill="#C4A882" opacity="0.55" />
    </svg>
  )
}

// ── Featured bridal card (full-width hero card) ────────────────────────────────
function FeaturedBridalCard({ product }: { product: Product }) {
  return (
    <Link href={`/collection/${product.slug}`}
      className="group relative flex w-full overflow-hidden rounded-2xl"
      style={{ minHeight: 'clamp(380px, 55vw, 620px)' }}>
      <Image src={product.images[0]} alt={product.name} fill priority
        className="object-cover object-center group-hover:scale-[1.03] transition-transform duration-700 ease-out"
        sizes="100vw" />
      <div className="absolute inset-0 bg-gradient-to-r from-[#0D0806]/85 via-[#0D0806]/40 to-transparent
        group-hover:from-[#0D0806]/90 transition-all duration-500" />
      <div className="absolute inset-0 rounded-2xl ring-0 ring-[#C4A882]/0
        group-hover:ring-1 group-hover:ring-[#C4A882]/40 transition-all duration-300" />
      <div className="relative z-10 flex flex-col justify-end p-8 md:p-12 lg:p-16 max-w-xl">
        <p className="text-[10px] tracking-[0.38em] uppercase text-[#C4A882]/70 font-[family-name:var(--font-body)] mb-2">
          Featured Piece
        </p>
        <p className="font-[family-name:var(--font-script)] text-[#C4A882] text-xl md:text-2xl leading-none mb-2">
          {product.subtitle}
        </p>
        <h2 className="font-[family-name:var(--font-heading)] text-white
          text-[32px] md:text-[44px] lg:text-[52px] uppercase tracking-[0.1em] leading-[1.05]">
          {product.name}
        </h2>
        <p className="mt-3 font-[family-name:var(--font-body)] text-white/55 text-[14px] leading-relaxed max-w-sm
          opacity-0 group-hover:opacity-100 translate-y-2 group-hover:translate-y-0 transition-all duration-400">
          {product.shortDesc}
        </p>
        <div className="flex items-center gap-3 mt-5">
          <div className="h-px bg-[#C4A882] w-0 group-hover:w-8 transition-all duration-500" />
          <span className="text-[10px] tracking-[0.32em] uppercase text-[#C4A882]/70
            group-hover:text-[#C4A882] transition-colors duration-300 font-[family-name:var(--font-body)]">
            Discover the piece
          </span>
        </div>
      </div>
    </Link>
  )
}

// ── Standard bridal card (portrait) ──────────────────────────────────────────
function BridalCard({ product }: { product: Product }) {
  return (
    <Link href={`/collection/${product.slug}`}
      className="group relative flex flex-col overflow-hidden rounded-2xl aspect-[3/4]">
      <Image src={product.images[0]} alt={product.name} fill
        className="object-cover group-hover:scale-[1.05] transition-transform duration-700 ease-out"
        sizes="(max-width: 768px) 100vw, 50vw" />
      <div className="absolute inset-0 bg-gradient-to-t from-[#0D0806]/90 via-[#0D0806]/30 to-transparent
        group-hover:from-[#0D0806]/95 transition-all duration-500" />
      <div className="absolute top-5 left-5 w-1.5 h-1.5 rounded-full bg-[#C4A882]
        opacity-0 group-hover:opacity-60 transition-opacity duration-300" />
      <div className="absolute inset-0 rounded-2xl ring-0 ring-[#C4A882]/0
        group-hover:ring-1 group-hover:ring-[#C4A882]/45 transition-all duration-300" />
      <div className="absolute bottom-0 left-0 right-0 p-6 flex flex-col gap-1.5
        group-hover:-translate-y-1 transition-transform duration-300">
        <p className="font-[family-name:var(--font-script)] text-[#C4A882] text-base leading-none">
          {product.subtitle}
        </p>
        <h3 className="font-[family-name:var(--font-heading)] text-white
          text-[20px] md:text-[22px] uppercase tracking-[0.12em] leading-tight">
          {product.name}
        </h3>
        <div className="overflow-hidden max-h-0 group-hover:max-h-12 transition-all duration-400 ease-out">
          <div className="w-0 group-hover:w-full h-px bg-[#C4A882]/40 mt-3 mb-2 transition-all duration-500" />
          <div className="flex items-center gap-2">
            <span className="text-[10px] tracking-[0.28em] uppercase text-[#C4A882]/70 font-[family-name:var(--font-body)]">
              Enquire
            </span>
            <ArrowRight size={11} className="text-[#C4A882]/70" />
          </div>
        </div>
      </div>
    </Link>
  )
}

// ── Page ──────────────────────────────────────────────────────────────────────
export default function BridalPage() {
  const bridalProducts = PRODUCTS.filter((p) =>
    (BRIDAL_SLUGS as readonly string[]).includes(p.slug)
  )
  const [featured, ...rest] = bridalProducts
  const gridProducts = rest.slice(0, 4)

  const quoteRef = useReveal()
  const gridRef  = useReveal()
  const ctaRef   = useReveal()

  return (
    <div className="flex flex-col bg-[#EDE8DF]">
      <NavBar />

      {/* ══════════════════════════════════════════════════
          SECTION 1 — LIGHT HERO  (image right, like home page)
      ══════════════════════════════════════════════════ */}
      <main className="px-4 sm:px-8 md:px-12 lg:px-16 xl:px-28 2xl:px-58 pb-6 md:pb-10">
        <div className="relative w-full rounded-2xl md:rounded-3xl overflow-hidden bg-[#FFF3DE]
          flex flex-col md:flex-row md:items-center min-h-[500px] md:h-[calc(100vh-120px)]">

          {/* Mobile — backdrop image */}
          <div className="md:hidden absolute inset-0 pointer-events-none select-none">
            <Image src="/images/bridal.png" alt="" fill priority
              className="object-cover object-[center_30%] opacity-35" />
            <div className="absolute inset-0 bg-gradient-to-b from-[#FFF3DE]/85 via-[#FFF3DE]/50 to-[#FFF3DE]/10" />
          </div>

          {/* Left — text content */}
          <div className="relative z-10 flex flex-col gap-4 md:gap-5
            px-10 pt-20 pb-12 md:pt-0 md:pb-0 md:pl-16 lg:pl-28 xl:pl-40
            w-full md:max-w-[52%] items-start">

            {/* Label */}
            <div className="flex items-center gap-3 anim-fade-up">
              <div className="h-px w-6 bg-[#7A1B1B]/40" />
              <p className="text-[9px] tracking-[0.4em] uppercase text-[#8A8A8A] font-[family-name:var(--font-body)]">
                Juthika by Momita
              </p>
            </div>

            {/* Heading */}
            <h1 className="font-[family-name:var(--font-heading)] font-light text-[#1C1C1C]
              text-[46px] sm:text-[56px] md:text-[60px] lg:text-[72px] xl:text-[86px]
              leading-[1.0] tracking-tight anim-fade-up anim-delay-150">
              The<br />
              <span className="text-[#7A1B1B] font-medium">Bridal</span><br />
              Edit.
            </h1>

            {/* Script */}
            <p className="font-[family-name:var(--font-script)] text-[#4A4A4A]
              text-[24px] sm:text-[28px] md:text-[30px] lg:text-[36px]
              leading-snug anim-fade-up anim-delay-300">
              For the most sacred days.
            </p>

            {/* Maroon rule */}
            <div className="w-10 h-px bg-[#7A1B1B] opacity-50 anim-fade-up anim-delay-450" />

            {/* Description */}
            <p className="font-[family-name:var(--font-body)] text-[14px] md:text-[15px] text-[#4A4A4A]
              leading-relaxed max-w-sm anim-fade-up anim-delay-500">
              Five handwoven silk pieces — Muga, Eri, and Paat — made by master weavers
              in Sualkuchi for the Assamese bride who carries her heritage forward.
            </p>

            {/* CTA */}
            <Link href="#bridal-collection"
              className="mt-1 inline-flex items-center gap-2
                bg-[#7A1B1B] hover:bg-[#5C1212] text-white
                font-[family-name:var(--font-heading)] text-base md:text-lg
                tracking-widest uppercase px-8 md:px-10 py-3 md:py-4 rounded-lg
                transition-all duration-200 hover:scale-[1.02] active:scale-[0.97]
                anim-fade-up anim-delay-500">
              Explore the Edit
              <ArrowRight size={16} />
            </Link>
          </div>

          {/* Desktop — absolute right illustration */}
          <div className="hidden md:block absolute right-[10%] top-[5%] h-full w-[47%]
            pointer-events-none select-none anim-fadein anim-delay-300">
            <Image src="/images/bridal.png"
              alt="Bride in traditional Assam silk"
              fill priority
              className="object-cover object-[center_20%] brightness-[0.82]" />
            {/* Left-edge fade to blend with text */}
            <div className="absolute inset-0 bg-gradient-to-r from-[#FFF3DE] via-[#FFF3DE]/15 to-transparent w-[35%]" />
          </div>
        </div>
      </main>

      {/* ══════════════════════════════════════════════════
          SECTION 2 — DARK QUOTE  (mandala in background)
      ══════════════════════════════════════════════════ */}
      <div ref={quoteRef} className="reveal relative overflow-hidden
        px-4 sm:px-8 md:px-12 lg:px-16 xl:px-28 2xl:px-58 py-20 md:py-28"
        style={{ background: '#0D0806' }}>

        {/* Mandala behind quote */}
        <div className="absolute right-[-5%] top-1/2 -translate-y-1/2 w-[min(80vw,520px)] aspect-square
          pointer-events-none select-none opacity-20">
          <BridalMandalaSVG />
        </div>

        <div className="relative z-10 max-w-3xl">
          <div className="flex items-center gap-3 mb-8">
            <div className="h-px w-6 bg-[#C4A882]/40" />
            <p className="text-[9px] tracking-[0.4em] uppercase text-[#C4A882]/40 font-[family-name:var(--font-body)]">
              Heritage
            </p>
          </div>
          <p className="font-[family-name:var(--font-heading)] font-light italic
            text-[22px] sm:text-[28px] md:text-[34px] lg:text-[40px]
            text-[#FAF7F2]/65 leading-[1.35]">
            &ldquo;In Assam, a bride does not simply wear silk —<br className="hidden md:block" />
            she wears her lineage, woven by hands that loved her<br className="hidden md:block" />
            before she was born.&rdquo;
          </p>
          <div className="flex items-center gap-3 mt-7">
            <div className="h-px w-6 bg-[#C4A882]/40" />
            <span className="text-[10px] tracking-[0.3em] uppercase text-[#C4A882]/40 font-[family-name:var(--font-body)]">
              Juthika · Sualkuchi, Assam
            </span>
          </div>
        </div>
      </div>

      {/* ══════════════════════════════════════════════════
          SECTION 3 — DARK CARDS  (the editorial grid)
      ══════════════════════════════════════════════════ */}
      <section id="bridal-collection" ref={gridRef}
        className="reveal px-4 sm:px-8 md:px-12 lg:px-16 xl:px-28 2xl:px-58 pb-16 md:pb-24 flex flex-col gap-4 md:gap-5"
        style={{ background: '#0D0806' }}>

        {/* Section label */}
        <div className="flex items-center gap-4 py-10 md:py-14">
          <div className="flex-1 h-px bg-[#C4A882]/15" />
          <p className="text-[9px] tracking-[0.42em] uppercase text-[#C4A882]/40 font-[family-name:var(--font-body)] whitespace-nowrap">
            The Bridal Collection
          </p>
          <div className="flex-1 h-px bg-[#C4A882]/15" />
        </div>

        {featured && <FeaturedBridalCard product={featured} />}

        {gridProducts.length > 0 && (
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 md:gap-5">
            {gridProducts.map((p) => (
              <BridalCard key={p.slug} product={p} />
            ))}
          </div>
        )}
      </section>

      {/* ══════════════════════════════════════════════════
          SECTION 4 — MAROON CTA  (custom bridal)
      ══════════════════════════════════════════════════ */}
      <section ref={ctaRef}
        className="reveal px-4 sm:px-8 md:px-12 lg:px-16 xl:px-28 2xl:px-58
          py-20 md:py-28 flex flex-col md:flex-row items-center justify-between gap-10"
        style={{ background: '#7A1B1B' }}>

        <div className="flex flex-col gap-4 max-w-lg">
          <p className="text-[10px] tracking-[0.38em] uppercase text-white/50 font-[family-name:var(--font-body)]">
            Custom Bridal
          </p>
          <h2 className="font-[family-name:var(--font-heading)] font-light text-[#FAF7F2]
            text-[32px] md:text-[42px] lg:text-[50px] leading-[1.1]">
            Every bride is singular.<br />
            <em className="not-italic font-[family-name:var(--font-script)] text-[#FAF7F2]/80
              text-[28px] md:text-[36px] lg:text-[44px]">
              So is every weave.
            </em>
          </h2>
          <p className="font-[family-name:var(--font-body)] text-[14px] text-white/55 leading-relaxed">
            Custom Muga and Eri bridal sets can be commissioned with personalized border motifs,
            colour arrangements, and dimensions. Lead time: 8–12 weeks.
          </p>
        </div>

        <div className="flex flex-col sm:flex-row gap-3 flex-shrink-0">
          <Link href="/contact"
            className="inline-flex items-center gap-2 bg-[#FAF7F2] hover:bg-white text-[#7A1B1B]
              font-[family-name:var(--font-heading)] text-[11px] tracking-[0.28em] uppercase
              px-8 py-4 rounded-xl transition-all duration-200 hover:scale-[1.02] active:scale-[0.97]">
            Enquire Now
            <ArrowRight size={14} />
          </Link>
          <Link href="/collection"
            className="inline-flex items-center justify-center border border-white/30 hover:border-white/60
              text-white/70 hover:text-white font-[family-name:var(--font-heading)]
              text-[11px] tracking-[0.28em] uppercase px-8 py-4 rounded-xl transition-all duration-200">
            Full Collection
          </Link>
        </div>
      </section>
    </div>
  )
}
