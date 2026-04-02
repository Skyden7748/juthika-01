'use client'

import Image from "next/image"
import Link from "next/link"
import { useState, useEffect, useRef } from "react"
import { ArrowLeft } from "lucide-react"
import NavBar from "@/components/layout/NavBar"
import { PRODUCTS, type Product } from "@/lib/products"

// ── Eri-specific products ────────────────────────────────────────────────────
const ERI_SLUGS = ["eri-silk-shawl", "natural-dye-eri-stole", "eri-heritage-wrap"]
const eriProducts = PRODUCTS.filter((p) => ERI_SLUGS.includes(p.slug))

// ── Sliding product card (same mechanic as collection page) ──────────────────
function ProductCard({ product }: { product: Product }) {
  const [current, setCurrent] = useState(0)
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null)
  const count = product.images.length

  const startRotation = () => {
    intervalRef.current = setInterval(() => {
      setCurrent((prev) => (prev + 1) % count)
    }, 2600)
  }
  const stopRotation = () => {
    if (intervalRef.current) clearInterval(intervalRef.current)
  }

  useEffect(() => {
    startRotation()
    return () => stopRotation()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [count])

  return (
    <div
      className="bg-[#FFF3DE] rounded-2xl overflow-hidden flex flex-col shadow-sm hover:shadow-md transition-shadow duration-300"
      onMouseEnter={stopRotation}
      onMouseLeave={startRotation}
    >
      {/* Slide track */}
      <div className="relative h-60 md:h-72 overflow-hidden bg-[#EDE8DF]">
        <div
          className="flex h-full will-change-transform"
          style={{
            width: `${count * 100}%`,
            transform: `translateX(-${current * (100 / count)}%)`,
            transition: "transform 0.5s cubic-bezier(0.4, 0, 0.2, 1)",
          }}
        >
          {product.images.map((src, i) => (
            <div
              key={src}
              className="relative h-full flex-shrink-0"
              style={{ width: `${100 / count}%` }}
            >
              <Image
                src={src}
                alt={`${product.name} — view ${i + 1}`}
                fill
                className="object-cover"
                sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
              />
            </div>
          ))}
        </div>

        {/* Progress dots */}
        <div className="absolute bottom-3 left-0 right-0 flex justify-center gap-1.5 z-10">
          {product.images.map((_, i) => (
            <button
              key={i}
              onClick={() => setCurrent(i)}
              aria-label={`View image ${i + 1}`}
              className={`rounded-full transition-all duration-300 cursor-pointer ${
                i === current ? "w-4 h-1.5 bg-white" : "w-1.5 h-1.5 bg-white/50 hover:bg-white/80"
              }`}
            />
          ))}
        </div>
      </div>

      {/* Content */}
      <div className="p-5 md:p-6 flex flex-col gap-3 flex-1">
        <div>
          <p className="font-[family-name:var(--font-script)] text-[#7A1B1B] text-[15px] leading-none">
            {product.subtitle}
          </p>
          <h3 className="mt-1.5 font-[family-name:var(--font-heading)] text-[#1C1C1C] text-base md:text-[17px] uppercase tracking-[0.15em] leading-tight">
            {product.name}
          </h3>
        </div>
        <p className="text-[#5A5045] text-sm leading-relaxed flex-1">{product.shortDesc}</p>
        <div className="flex items-center justify-between pt-1">
          <span className="font-[family-name:var(--font-heading)] text-[10px] tracking-[0.2em] uppercase text-[#9A8A78]">
            {product.material.split(",")[0]}
          </span>
          <Link
            href={`/collection/${product.slug}`}
            className="bg-[#7A1B1B] hover:bg-[#5C1212] text-white font-[family-name:var(--font-heading)] text-[10px] tracking-[0.2em] uppercase px-5 py-2 rounded-lg transition-all duration-200 hover:scale-[1.02] active:scale-[0.97]"
          >
            Discover
          </Link>
        </div>
      </div>
    </div>
  )
}

// ── Page ─────────────────────────────────────────────────────────────────────
export default function EriPage() {
  return (
    <div className="min-h-screen bg-[#EDE8DF] flex flex-col">
      <NavBar />

      {/* ── Hero ──────────────────────────────────────────────────────────── */}
      <section className="px-4 sm:px-8 md:px-12 lg:px-16 xl:px-28 2xl:px-58 pt-2 pb-8 md:pb-12">
        <div className="relative w-full rounded-2xl md:rounded-3xl bg-[#FFF3DE] overflow-hidden min-h-[520px] md:min-h-[620px] flex flex-col md:flex-row md:items-center">

          {/* ── Left — circular illustration ────────────────────────── */}
          <div className="flex items-center justify-center md:justify-start px-10 md:px-16 lg:px-24 pt-14 pb-6 md:py-0 w-full md:w-[48%] flex-shrink-0 anim-fade-up">
            {/* Outer decorative ring */}
            <div className="relative w-[260px] h-[260px] sm:w-[300px] sm:h-[300px] md:w-[340px] md:h-[340px] lg:w-[400px] lg:h-[400px]">
              {/* Dashed outer ring */}
              <div className="absolute inset-0 rounded-full border-[1.5px] border-dashed border-[#C4A882] opacity-60" />
              {/* Thin solid ring slightly inside */}
              <div className="absolute inset-4 rounded-full border border-[#C4A882] opacity-40" />
              {/* Image clipped to circle */}
              <div className="absolute inset-6 rounded-full overflow-hidden bg-[#EDE8DF]">
                <Image
                  src="/images/eri-silk.png"
                  alt="Eri silk — Ahimsa silk of Assam"
                  fill
                  className="object-cover"
                  priority
                />
              </div>
              {/* Small label tag */}
              <div className="absolute -bottom-4 left-1/2 -translate-x-1/2 bg-[#7A1B1B] text-white font-[family-name:var(--font-heading)] text-[9px] tracking-[0.3em] uppercase px-4 py-1.5 rounded-full whitespace-nowrap">
                Ahimsa Silk
              </div>
            </div>
          </div>

          {/* ── Right — text ─────────────────────────────────────────── */}
          <div className="flex flex-col gap-5 md:gap-6 px-10 pb-14 pt-8 md:py-0 md:pr-16 lg:pr-24 xl:pr-32 w-full">

            {/* Back link */}
            <Link
              href="/"
              className="flex items-center gap-1.5 text-[#7A1B1B] font-[family-name:var(--font-heading)] text-[10px] tracking-[0.25em] uppercase hover:gap-2.5 transition-all duration-200 w-fit anim-fade-up"
            >
              <ArrowLeft size={11} />
              Home
            </Link>

            {/* Heading block */}
            <div className="anim-fade-up anim-delay-150">
              <p className="font-[family-name:var(--font-heading)] text-[#4A4A4A] text-base md:text-lg lg:text-xl tracking-[0.3em] uppercase font-light">
                ERI by
              </p>
              <h1 className="font-[family-name:var(--font-heading)] text-[#1C1C1C] text-[56px] sm:text-[68px] md:text-[72px] lg:text-[88px] font-semibold uppercase tracking-[0.05em] leading-none -mt-1">
                JUTHIKA
              </h1>
            </div>

            {/* Divider */}
            <div className="w-10 h-0.5 bg-[#7A1B1B] anim-fade-up anim-delay-300" />

            {/* Description */}
            <p className="font-[family-name:var(--font-heading)] text-[#3D3D3D] text-[15px] md:text-[17px] lg:text-[18px] leading-relaxed max-w-[460px] anim-fade-up anim-delay-300">
              Eri silk is a noble textile native to Assam&apos;s Brahmaputra valley — spun without
              harming the silkworm, earning it the name{" "}
              <span className="text-[#7A1B1B] italic">Ahimsa Silk</span>. At Juthika, we
              celebrate Eri for its warm, cottony texture and the generations of artisan wisdom
              woven into each thread.
            </p>

            {/* Stats row */}
            <div className="flex items-center gap-8 md:gap-10 anim-fade-up anim-delay-450">
              {[
                { value: "100%", label: "Natural fibre" },
                { value: "Ahimsa", label: "Peace silk" },
                { value: "GI", label: "Protected origin" },
              ].map(({ value, label }) => (
                <div key={label} className="flex flex-col gap-0.5">
                  <span className="font-[family-name:var(--font-heading)] text-[#1C1C1C] text-lg md:text-xl font-semibold tracking-wide">
                    {value}
                  </span>
                  <span className="font-[family-name:var(--font-heading)] text-[9px] tracking-[0.25em] uppercase text-[#9A8A78]">
                    {label}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Mobile background tint */}
          <div className="md:hidden absolute inset-0 pointer-events-none">
            <div className="absolute inset-0 bg-gradient-to-b from-transparent via-[#FFF3DE]/60 to-[#FFF3DE]" />
          </div>
        </div>
      </section>

      {/* ── About Eri strip ────────────────────────────────────────────────── */}
      <section className="px-4 sm:px-8 md:px-12 lg:px-16 xl:px-28 2xl:px-58 pb-8 md:pb-12">
        <div className="w-full rounded-2xl md:rounded-3xl bg-[#1C1C1C] px-8 sm:px-12 md:px-16 py-10 md:py-14 flex flex-col md:flex-row gap-8 md:gap-0 reveal visible">
          {[
            {
              heading: "The Silkworm",
              body: "Eri silk is produced by the Samia cynthia ricini moth — found exclusively in northeast India. The silkworm feeds on castor leaves and, unlike mulberry silkworms, is never harmed in the extraction process.",
            },
            {
              heading: "The Spin",
              body: "After the moth completes its cycle, the open-ended cocoon is hand-spun into soft, warm yarn — a process unique to Eri. No other silk can be spun this way, making each thread an act of patience.",
            },
            {
              heading: "The Weave",
              body: "Master weavers in Assam's tribal communities weave Eri on traditional wooden looms. The resulting fabric is warm like wool, breathable like cotton, and luminous like silk.",
            },
          ].map(({ heading, body }, i) => (
            <div
              key={heading}
              className={`flex-1 flex flex-col gap-3 ${
                i < 2 ? "md:border-r md:border-white/10 md:pr-10 md:mr-10" : ""
              }`}
            >
              <p className="font-[family-name:var(--font-heading)] text-white/40 text-[9px] tracking-[0.35em] uppercase">
                0{i + 1}
              </p>
              <h3 className="font-[family-name:var(--font-heading)] text-white text-lg md:text-xl font-medium tracking-wide uppercase">
                {heading}
              </h3>
              <p className="text-white/60 text-sm leading-relaxed">{body}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ── Discover the ERI Collection ────────────────────────────────────── */}
      <section className="px-4 sm:px-8 md:px-12 lg:px-16 xl:px-28 2xl:px-58 pb-20">
        {/* Section header */}
        <div className="mb-8 md:mb-10 reveal visible">
          <p className="font-[family-name:var(--font-heading)] text-[#9A8A78] text-[10px] tracking-[0.35em] uppercase mb-3">
            The ERI Edit
          </p>
          <h2 className="font-[family-name:var(--font-heading)] text-[#1C1C1C] text-[28px] sm:text-[36px] md:text-[44px] lg:text-[52px] font-light uppercase tracking-[0.08em] leading-tight">
            Discover the{" "}
            <span className="text-[#7A1B1B] font-semibold">ERI</span> Collection
          </h2>
          <p className="font-[family-name:var(--font-script)] text-[#5A4A38] text-[18px] md:text-[22px] mt-2">
            A graceful exploration of heritage, gloss, and craftsmanship.
          </p>
        </div>

        {/* Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 md:gap-6">
          {eriProducts.map((product, i) => (
            <div
              key={product.slug}
              className="reveal visible"
              style={{ transitionDelay: `${i * 100}ms` }}
            >
              <ProductCard product={product} />
            </div>
          ))}
        </div>

        {/* See all link */}
        <div className="mt-10 flex justify-center">
          <Link
            href="/collection"
            className="font-[family-name:var(--font-heading)] text-[10px] tracking-[0.25em] uppercase text-[#7A1B1B] hover:text-[#5C1212] border-b border-[#7A1B1B]/40 hover:border-[#5C1212] pb-0.5 transition-all duration-200"
          >
            View the Full Collection →
          </Link>
        </div>
      </section>

      {/* ── Full-width texture banner ───────────────────────────────────────── */}
      <section className="px-4 sm:px-8 md:px-12 lg:px-16 xl:px-28 2xl:px-58 pb-8 md:pb-12">
        <div className="relative w-full rounded-2xl md:rounded-3xl overflow-hidden bg-[#FFF3DE] min-h-[280px] md:min-h-[360px] flex flex-col md:flex-row md:items-center reveal visible">
          {/* Background illustration — faint */}
          <div className="absolute inset-0 pointer-events-none select-none opacity-20">
            <Image
              src="/images/section5-illustration.png"
              alt=""
              fill
              className="object-cover object-center"
            />
          </div>

          <div className="relative z-10 flex flex-col gap-5 px-10 py-14 md:py-0 md:pl-16 lg:pl-24 max-w-[600px]">
            <p className="font-[family-name:var(--font-heading)] text-[#9A8A78] text-[9px] tracking-[0.35em] uppercase">
              A living tradition
            </p>
            <h2 className="font-[family-name:var(--font-heading)] text-[#1C1C1C] text-[28px] md:text-[36px] lg:text-[44px] font-light leading-[1.15] tracking-tight">
              Every Eri thread begins in{" "}
              <span className="text-[#7A1B1B] font-medium">Assam&apos;s forests</span> and ends
              in your hands.
            </h2>
            <Link
              href="/collection"
              className="w-fit bg-[#7A1B1B] hover:bg-[#5C1212] text-white font-[family-name:var(--font-heading)] text-[10px] tracking-[0.25em] uppercase px-7 py-3 rounded-lg transition-all duration-200 hover:scale-[1.02] active:scale-[0.97]"
            >
              Explore All Silks
            </Link>
          </div>
        </div>
      </section>

      {/* ── Footer ─────────────────────────────────────────────────────────── */}
      <footer className="px-4 sm:px-8 md:px-12 lg:px-16 xl:px-28 2xl:px-58 py-8 border-t border-[#D0C5B0] flex flex-col sm:flex-row items-center justify-between gap-3">
        <span className="font-[family-name:var(--font-heading)] text-[10px] tracking-[0.25em] uppercase text-[#9A8A78]">
          © 2025 Juthika — Sualkuchi, Assam
        </span>
        <div className="flex items-center gap-6">
          <Link
            href="/collection"
            className="font-[family-name:var(--font-heading)] text-[10px] tracking-[0.2em] uppercase text-[#9A8A78] hover:text-[#7A1B1B] transition-colors duration-200"
          >
            Collection
          </Link>
          <Link
            href="/"
            className="font-[family-name:var(--font-heading)] text-[10px] tracking-[0.2em] uppercase text-[#7A1B1B] hover:text-[#5C1212] transition-colors duration-200"
          >
            Return to Home
          </Link>
        </div>
      </footer>
    </div>
  )
}
