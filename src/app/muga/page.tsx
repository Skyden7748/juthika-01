'use client'

import Image from "next/image"
import Link from "next/link"
import { useState, useEffect, useRef } from "react"
import { ArrowLeft } from "lucide-react"
import NavBar from "@/components/layout/NavBar"
import { PRODUCTS, type Product } from "@/lib/products"

// ── Muga-specific products ───────────────────────────────────────────────────
const MUGA_SLUGS = ["muga-mekhela-chador", "muga-bridal-saree", "handloom-silk-fabric"]
const mugaProducts = PRODUCTS.filter((p) => MUGA_SLUGS.includes(p.slug))

// ── Sliding product card ─────────────────────────────────────────────────────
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
export default function MugaPage() {
  return (
    <div className="min-h-screen bg-[#EDE8DF] flex flex-col">
      <NavBar />

      {/* ── Hero ──────────────────────────────────────────────────────────── */}
      <section className="px-4 sm:px-8 md:px-12 lg:px-16 xl:px-28 2xl:px-58 pt-2 pb-8 md:pb-12">
        <div className="relative w-full rounded-2xl md:rounded-3xl bg-[#FFF3DE] overflow-hidden min-h-[520px] md:min-h-[620px] flex flex-col md:flex-row md:items-center">

          {/* ── Left — circular illustration ────────────────────────── */}
          <div className="flex items-center justify-center md:justify-start px-10 md:px-16 lg:px-24 pt-14 pb-6 md:py-0 w-full md:w-[48%] flex-shrink-0 anim-fade-up">
            <div className="relative w-[260px] h-[260px] sm:w-[300px] sm:h-[300px] md:w-[340px] md:h-[340px] lg:w-[400px] lg:h-[400px]">
              {/* Dashed outer ring */}
              <div className="absolute inset-0 rounded-full border-[1.5px] border-dashed border-[#C4A260] opacity-60" />
              {/* Thin solid ring inside */}
              <div className="absolute inset-4 rounded-full border border-[#C4A260] opacity-40" />
              {/* Image clipped to circle */}
              <div className="absolute inset-6 rounded-full overflow-hidden bg-[#EDE8DF]">
                <Image
                  src="/images/muga-silk.png"
                  alt="Muga silk — the golden silk of Assam"
                  fill
                  className="object-cover"
                  priority
                />
              </div>
              {/* Label pill */}
              <div className="absolute -bottom-4 left-1/2 -translate-x-1/2 bg-[#7A1B1B] text-white font-[family-name:var(--font-heading)] text-[9px] tracking-[0.3em] uppercase px-4 py-1.5 rounded-full whitespace-nowrap">
                Golden Silk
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
                MUGA by
              </p>
              <h1 className="font-[family-name:var(--font-heading)] text-[#1C1C1C] text-[56px] sm:text-[68px] md:text-[72px] lg:text-[88px] font-semibold uppercase tracking-[0.05em] leading-none -mt-1">
                JUTHIKA
              </h1>
            </div>

            {/* Divider */}
            <div className="w-10 h-0.5 bg-[#7A1B1B] anim-fade-up anim-delay-300" />

            {/* Description */}
            <p className="font-[family-name:var(--font-heading)] text-[#3D3D3D] text-[15px] md:text-[17px] lg:text-[18px] leading-relaxed max-w-[460px] anim-fade-up anim-delay-300">
              Muga is the world&apos;s only naturally golden silk — produced exclusively in
              Assam&apos;s Brahmaputra valley and nowhere else on earth. Its{" "}
              <span className="text-[#7A1B1B] italic">golden sheen deepens with every wear</span>,
              growing more luminous over decades. At Juthika, we carry it as Assam&apos;s
              most treasured textile inheritance.
            </p>

            {/* Stats row */}
            <div className="flex items-center gap-8 md:gap-10 anim-fade-up anim-delay-450">
              {[
                { value: "Only", label: "Natural gold silk" },
                { value: "GI", label: "Protected origin" },
                { value: "Ages", label: "Into beauty" },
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

      {/* ── About Muga strip ──────────────────────────────────────────────── */}
      <section className="px-4 sm:px-8 md:px-12 lg:px-16 xl:px-28 2xl:px-58 pb-8 md:pb-12">
        <div className="w-full rounded-2xl md:rounded-3xl bg-[#1C1C1C] px-8 sm:px-12 md:px-16 py-10 md:py-14 flex flex-col md:flex-row gap-8 md:gap-0 reveal visible">
          {[
            {
              heading: "The Moth",
              body: "Muga silk is produced by Antheraea assamensis — a wild semi-domesticated moth found only in Assam. It feeds on som and sualu leaves, and its cocoons carry a natural golden pigment that no synthetic process can replicate.",
            },
            {
              heading: "The Thread",
              body: "Each Muga cocoon yields a long, strong filament of golden silk. The natural lustre is locked inside the protein structure of the thread itself — which is why Muga's golden sheen never fades, only deepens with time and exposure to light.",
            },
            {
              heading: "The Heirloom",
              body: "A Muga garment is never just worn — it is inherited. In Assam, Muga sarees and Mekhela Chadors are passed from mother to daughter, their colour growing richer and more golden with every generation that wears them.",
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

      {/* ── Discover the MUGA Collection ─────────────────────────────────────── */}
      <section className="px-4 sm:px-8 md:px-12 lg:px-16 xl:px-28 2xl:px-58 pb-20">
        {/* Section header */}
        <div className="mb-8 md:mb-10 reveal visible">
          <p className="font-[family-name:var(--font-heading)] text-[#9A8A78] text-[10px] tracking-[0.35em] uppercase mb-3">
            The MUGA Edit
          </p>
          <h2 className="font-[family-name:var(--font-heading)] text-[#1C1C1C] text-[28px] sm:text-[36px] md:text-[44px] lg:text-[52px] font-light uppercase tracking-[0.08em] leading-tight">
            Discover the{" "}
            <span className="text-[#7A1B1B] font-semibold">MUGA</span> Collection
          </h2>
          <p className="font-[family-name:var(--font-script)] text-[#5A4A38] text-[18px] md:text-[22px] mt-2">
            The rarest golden thread in the world, woven for you.
          </p>
        </div>

        {/* Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 md:gap-6">
          {mugaProducts.map((product, i) => (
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

      {/* ── Texture banner ────────────────────────────────────────────────────── */}
      <section className="px-4 sm:px-8 md:px-12 lg:px-16 xl:px-28 2xl:px-58 pb-8 md:pb-12">
        <div className="relative w-full rounded-2xl md:rounded-3xl overflow-hidden bg-[#FFF3DE] min-h-[280px] md:min-h-[360px] flex flex-col md:flex-row md:items-center reveal visible">
          {/* Background illustration — faint */}
          <div className="absolute inset-0 pointer-events-none select-none opacity-20">
            <Image
              src="/images/section4-illustration.png"
              alt=""
              fill
              className="object-cover object-center"
            />
          </div>

          <div className="relative z-10 flex flex-col gap-5 px-10 py-14 md:py-0 md:pl-16 lg:pl-24 max-w-[600px]">
            <p className="font-[family-name:var(--font-heading)] text-[#9A8A78] text-[9px] tracking-[0.35em] uppercase">
              A silk that outlives seasons
            </p>
            <h2 className="font-[family-name:var(--font-heading)] text-[#1C1C1C] text-[28px] md:text-[36px] lg:text-[44px] font-light leading-[1.15] tracking-tight">
              Muga does not fade —{" "}
              <span className="text-[#7A1B1B] font-medium">it becomes more golden</span> with
              every passing year.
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
