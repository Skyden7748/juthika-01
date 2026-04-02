'use client'

import Image from "next/image"
import Link from "next/link"
import { useState, useEffect, useRef } from "react"
import { ArrowLeft, ArrowRight } from "lucide-react"
import { PRODUCTS, type Product } from "@/lib/products"
import NavBar from "@/components/layout/NavBar"

// ── Sliding image card ───────────────────────────────────────────────────────
function ProductCard({ product, imageHeight = "h-60 sm:h-64 md:h-72" }: { product: Product; imageHeight?: string }) {
  const [current, setCurrent] = useState(0)
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null)
  const count = product.images.length

  const startRotation = () => {
    intervalRef.current = setInterval(() => {
      setCurrent((prev) => (prev + 1) % count)
    }, 2400)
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
      className="bg-[#FFF3DE] rounded-2xl overflow-hidden flex flex-col h-full shadow-sm hover:shadow-md transition-shadow duration-300"
      onMouseEnter={stopRotation}
      onMouseLeave={startRotation}
    >
      {/* Slide track */}
      <div className={`relative ${imageHeight} overflow-hidden bg-[#EDE8DF]`}>
        {/* Sliding strip — each image sits side by side inside a wide track */}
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
              key={`${src}-${i}`}
              className="relative h-full flex-shrink-0"
              style={{ width: `${100 / count}%` }}
            >
              <Image
                src={src}
                alt={`${product.name} — view ${i + 1}`}
                fill
                className="object-cover"
                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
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
                i === current
                  ? "w-4 h-1.5 bg-white"
                  : "w-1.5 h-1.5 bg-white/50 hover:bg-white/80"
              }`}
            />
          ))}
        </div>
      </div>

      {/* Card content */}
      <div className="p-5 md:p-6 flex flex-col gap-3 flex-1">
        <div>
          <p className="font-[family-name:var(--font-script)] text-[#7A1B1B] text-[15px] leading-none">
            {product.subtitle}
          </p>
          <h3 className="mt-1.5 font-[family-name:var(--font-heading)] text-[#1C1C1C] text-base md:text-[17px] uppercase tracking-[0.15em] leading-tight">
            {product.name}
          </h3>
        </div>

        <p className="text-[#5A5045] text-sm leading-relaxed flex-1">
          {product.shortDesc}
        </p>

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

// ── Decorative banner ────────────────────────────────────────────────────────
/** Three silk medallions — ERI · MUGA · PAAT — drawing once and staying visible */
function CollectionBannerSVG() {
  const silks = [
    { cx: 200, label: "ERI" },
    { cx: 400, label: "MUGA" },
    { cx: 600, label: "PAAT" },
  ]
  const op = 138  // 2π × r22
  const ip = 88   // 2π × r14
  return (
    <svg viewBox="0 0 800 78" xmlns="http://www.w3.org/2000/svg" className="w-full" aria-hidden="true">
      {/* Shared thread — fades in first */}
      <line x1="20" y1="36" x2="780" y2="36" stroke="#C4A882" strokeWidth="0.6" opacity="0">
        <animate attributeName="opacity" from="0" to="0.4" begin="0s" dur="0.6s" fill="freeze" />
      </line>
      {silks.map(({ cx, label }, i) => {
        const ob = `${(0.3 + i * 0.5).toFixed(1)}s`   // outer ring begin
        const ib = `${(2.1 + i * 0.5).toFixed(1)}s`   // inner ring begin
        const db = `${(2.9 + i * 0.5).toFixed(1)}s`   // dot begin
        const lb = `${(3.2 + i * 0.5).toFixed(1)}s`   // label begin
        return (
          <g key={cx}>
            {/* Outer ring — gold, draws itself */}
            <circle cx={cx} cy="36" r="22" stroke="#C4A882" strokeWidth="0.7" fill="none"
              strokeDasharray={op} strokeDashoffset={op} opacity="0">
              <animate attributeName="strokeDashoffset" from={op} to={0} begin={ob} dur="1.8s" fill="freeze" />
              <animate attributeName="opacity" from="0" to="0.45" begin={ob} dur="0.2s" fill="freeze" />
            </circle>
            {/* Inner ring — dark red, draws itself */}
            <circle cx={cx} cy="36" r="14" stroke="#7A1B1B" strokeWidth="0.9" fill="none"
              strokeDasharray={ip} strokeDashoffset={ip} opacity="0">
              <animate attributeName="strokeDashoffset" from={ip} to={0} begin={ib} dur="0.8s" fill="freeze" />
              <animate attributeName="opacity" from="0" to="0.8" begin={ib} dur="0.2s" fill="freeze" />
            </circle>
            {/* Centre dot */}
            <circle cx={cx} cy="36" r="2.5" fill="#7A1B1B" opacity="0">
              <animate attributeName="opacity" from="0" to="0.8" begin={db} dur="0.3s" fill="freeze" />
            </circle>
            {/* Silk-type label */}
            <text x={cx} y="70" textAnchor="middle" fontFamily="Georgia, serif" fontSize="7" fill="#9A8A78" letterSpacing="3" opacity="0">
              <animate attributeName="opacity" from="0" to="0.65" begin={lb} dur="0.4s" fill="freeze" />
              {label}
            </text>
          </g>
        )
      })}
    </svg>
  )
}

// ── Bridal Gateway ────────────────────────────────────────────────────────────
function BridalGateway() {
  return (
    <section className="mt-6" style={{ background: '#0D0806' }}>
      <div className="px-4 sm:px-8 md:px-12 lg:px-16 xl:px-28 2xl:px-58
        py-20 md:py-28 flex flex-col items-center text-center gap-5">

        {/* Label with flanking lines */}
        <div className="flex items-center gap-4">
          <div className="h-px w-10 bg-[#C4A882]/25" />
          <p className="text-[9px] tracking-[0.42em] uppercase text-[#C4A882]/45
            font-[family-name:var(--font-body)]">
            A world apart
          </p>
          <div className="h-px w-10 bg-[#C4A882]/25" />
        </div>

        {/* Heading */}
        <h2 className="font-[family-name:var(--font-heading)] font-light text-[#FAF7F2]
          text-[52px] sm:text-[68px] md:text-[80px] lg:text-[96px]
          leading-[0.95] tracking-tight">
          The<br />
          <span className="text-[#C4A882]">Bridal</span><br />
          Edit.
        </h2>

        {/* Script line */}
        <p className="font-[family-name:var(--font-script)] text-[#C4A882]/65
          text-[20px] sm:text-[24px] leading-snug">
          For the most sacred days.
        </p>

        {/* Ornament */}
        <div className="flex items-center gap-3 my-1">
          <div className="h-px w-8 bg-[#C4A882]/25" />
          <div className="w-1 h-1 rounded-full bg-[#C4A882]/40" />
          <div className="h-px w-8 bg-[#C4A882]/25" />
        </div>

        {/* Description */}
        <p className="font-[family-name:var(--font-body)] text-[14px] text-[#FAF7F2]/35
          leading-relaxed max-w-sm">
          Five handwoven pieces — Muga, Eri, and Paat — each made for the bride
          who carries her heritage forward.
        </p>

        {/* CTA */}
        <Link
          href="/bridal"
          className="mt-3 inline-flex items-center gap-3
            bg-[#C4A882] hover:bg-[#D4B892] text-[#0D0806]
            font-[family-name:var(--font-heading)]
            text-[11px] tracking-[0.28em] uppercase
            px-8 py-4 rounded-xl transition-all duration-200
            hover:scale-[1.02] active:scale-[0.97]"
        >
          Enter the Bridal Edit
          <ArrowRight size={14} />
        </Link>
      </div>
    </section>
  )
}

// ── Page ─────────────────────────────────────────────────────────────────────
export default function CollectionPage() {
  return (
    <div className="min-h-screen bg-[#EDE8DF] flex flex-col">
      <NavBar />

      {/* ── Page heading ────────────────────────────────────────── */}
      <section className="px-4 sm:px-8 md:px-12 lg:px-16 xl:px-28 2xl:px-58 pt-12 md:pt-20 pb-14 md:pb-20">
        <div className="flex flex-col items-center text-center gap-4">
          {/* Back link */}
          <Link
            href="/"
            className="flex items-center gap-2 text-[#7A1B1B] font-[family-name:var(--font-heading)] text-[10px] tracking-[0.25em] uppercase hover:gap-3 transition-all duration-200 self-start anim-fade-up"
          >
            <ArrowLeft size={13} />
            Back to Home
          </Link>

          {/* Decorative line */}
          <div className="flex items-center gap-4 w-full max-w-xs mt-4 anim-fade-up">
            <div className="flex-1 h-px bg-[#C4B49A]" />
            <div className="w-1.5 h-1.5 rounded-full bg-[#7A1B1B]" />
            <div className="flex-1 h-px bg-[#C4B49A]" />
          </div>

          <h1 className="font-[family-name:var(--font-heading)] text-[38px] sm:text-[50px] md:text-[62px] lg:text-[72px] text-[#1C1C1C] uppercase tracking-[0.12em] leading-none anim-fade-up anim-delay-150">
            The Collection
          </h1>

          <p className="font-[family-name:var(--font-script)] text-[22px] md:text-[28px] text-[#5A4A38] leading-snug anim-fade-up anim-delay-300">
            Silks woven in Assam&apos;s golden light
          </p>

          <p className="max-w-xl text-[#5A5045] text-sm md:text-[15px] leading-relaxed anim-fade-up anim-delay-450">
            Seven expressions of Assam&apos;s most ancient textile tradition — each piece handwoven,
            naturally sourced, and carried here directly from the looms of Sualkuchi.
          </p>

          {/* Decorative line bottom */}
          <div className="flex items-center gap-4 w-full max-w-xs mt-2 anim-fade-up anim-delay-500">
            <div className="flex-1 h-px bg-[#C4B49A]" />
            <div className="w-1.5 h-1.5 rounded-full bg-[#7A1B1B]" />
            <div className="flex-1 h-px bg-[#C4B49A]" />
          </div>

          {/* Silk thread banner */}
          <div className="w-full mt-6 md:mt-8 anim-fadein anim-delay-500">
            <CollectionBannerSVG />
          </div>
        </div>
      </section>

      {/* ── Product grid — bento layout ─────────────────────────── */}
      <section className="px-4 sm:px-8 md:px-12 lg:px-16 xl:px-28 2xl:px-58 pb-20">
        {/*
          Desktop (3-col) bento layout:
            Row 1 : [0 — wide ×2] [1]
            Row 2 : [2] [3] [4]
            Row 3 : [5] [6 — wide ×2]
        */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 md:gap-6">
          {PRODUCTS.map((product, i) => {
            const colSpan =
              i === 0 ? "lg:col-span-2" :
              i === 6 ? "sm:col-span-2 lg:col-span-2" :
              ""
            const imgH =
              i === 0 || i === 6
                ? "h-80 sm:h-96 lg:h-[30rem]"
                : "h-72 sm:h-80 lg:h-96"
            return (
              <div key={product.slug} className={colSpan}>
                <ProductCard product={product} imageHeight={imgH} />
              </div>
            )
          })}
        </div>
      </section>

      {/* ── Bridal Gateway ──────────────────────────────────────── */}
      <BridalGateway />
    </div>
  )
}
