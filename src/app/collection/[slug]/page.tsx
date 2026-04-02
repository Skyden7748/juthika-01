'use client'

import Image from "next/image"
import Link from "next/link"
import { useState, useRef, useCallback, useEffect } from "react"
import { ArrowLeft, Leaf, MapPin, AlertCircle, X, ZoomIn, ZoomOut } from "lucide-react"
import { useParams } from "next/navigation"
import { PRODUCTS } from "@/lib/products"
import NavBar from "@/components/layout/NavBar"
import EnquireModal from "@/components/ui/EnquireModal"
import CustomizeModal from "@/components/ui/CustomizeModal"

// ── Zoom Lightbox ─────────────────────────────────────────────────────────────
function ZoomLightbox({ src, alt, onClose }: { src: string; alt: string; onClose: () => void }) {
  const [scale, setScale]   = useState(1)
  const [pos, setPos]       = useState({ x: 0, y: 0 })
  const [dragging, setDragging] = useState(false)
  const dragStart = useRef<{ mx: number; my: number; px: number; py: number } | null>(null)

  // ESC to close
  useEffect(() => {
    document.body.style.overflow = 'hidden'
    const handler = (e: KeyboardEvent) => { if (e.key === 'Escape') onClose() }
    window.addEventListener('keydown', handler)
    return () => { window.removeEventListener('keydown', handler); document.body.style.overflow = '' }
  }, [onClose])

  // Scroll wheel zoom
  const handleWheel = useCallback((e: React.WheelEvent) => {
    e.preventDefault()
    setScale(s => Math.min(4, Math.max(1, s - e.deltaY * 0.001)))
  }, [])

  // Click to toggle zoom
  const handleClick = useCallback(() => {
    if (dragging) return
    setScale(s => s > 1 ? 1 : 2.2)
    if (scale > 1) setPos({ x: 0, y: 0 })
  }, [dragging, scale])

  // Drag to pan
  const onMouseDown = (e: React.MouseEvent) => {
    if (scale <= 1) return
    dragStart.current = { mx: e.clientX, my: e.clientY, px: pos.x, py: pos.y }
    setDragging(false)
  }
  const onMouseMove = (e: React.MouseEvent) => {
    if (!dragStart.current) return
    const dx = e.clientX - dragStart.current.mx
    const dy = e.clientY - dragStart.current.my
    if (Math.abs(dx) > 3 || Math.abs(dy) > 3) setDragging(true)
    setPos({ x: dragStart.current.px + dx, y: dragStart.current.py + dy })
  }
  const onMouseUp = () => { dragStart.current = null }

  return (
    <div
      className="fixed inset-0 z-50 bg-black/90 flex items-center justify-center"
      onClick={(e) => { if (e.target === e.currentTarget) onClose() }}
    >
      {/* Controls */}
      <div className="absolute top-4 right-4 flex items-center gap-2 z-10">
        <button
          onClick={() => { setScale(s => Math.min(4, s + 0.6)) }}
          className="w-9 h-9 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center text-white transition-colors"
          aria-label="Zoom in"
        ><ZoomIn size={16} /></button>
        <button
          onClick={() => { setScale(s => Math.max(1, s - 0.6)); if (scale <= 1.6) setPos({ x: 0, y: 0 }) }}
          className="w-9 h-9 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center text-white transition-colors"
          aria-label="Zoom out"
        ><ZoomOut size={16} /></button>
        <button
          onClick={onClose}
          className="w-9 h-9 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center text-white transition-colors"
          aria-label="Close"
        ><X size={16} /></button>
      </div>

      {/* Hint */}
      {scale === 1 && (
        <p className="absolute bottom-5 left-1/2 -translate-x-1/2 text-white/40 text-[11px] tracking-widest uppercase font-sans pointer-events-none">
          Click or scroll to zoom
        </p>
      )}

      {/* Image */}
      <div
        className="relative w-[90vw] h-[85vh] overflow-hidden"
        style={{ cursor: scale > 1 ? 'grab' : 'zoom-in' }}
        onWheel={handleWheel}
        onClick={handleClick}
        onMouseDown={onMouseDown}
        onMouseMove={onMouseMove}
        onMouseUp={onMouseUp}
        onMouseLeave={onMouseUp}
      >
        <Image
          src={src}
          alt={alt}
          fill
          className="object-contain select-none transition-transform duration-200 ease-out"
          style={{ transform: `scale(${scale}) translate(${pos.x / scale}px, ${pos.y / scale}px)` }}
          sizes="90vw"
          draggable={false}
        />
      </div>
    </div>
  )
}

// ── Page ─────────────────────────────────────────────────────────────────────
export default function ProductPage() {
  const { slug } = useParams<{ slug: string }>()
  const product = PRODUCTS.find((p) => p.slug === slug)

  const [activeImg, setActiveImg] = useState(0)
  const [enquireOpen, setEnquireOpen] = useState(false)
  const [customizeOpen, setCustomizeOpen] = useState(false)
  const [zoomOpen, setZoomOpen] = useState(false)

  if (!product) {
    return (
      <div className="min-h-screen bg-[#EDE8DF] flex flex-col">
        <NavBar />
        <div className="flex-1 flex flex-col items-center justify-center gap-4 text-center px-4">
          <p className="font-[family-name:var(--font-heading)] text-2xl uppercase tracking-widest text-[#1C1C1C]">
            Product not found
          </p>
          <Link
            href="/collection"
            className="font-[family-name:var(--font-heading)] text-xs tracking-[0.2em] uppercase text-[#7A1B1B] hover:text-[#5C1212] transition-colors"
          >
            ← Back to Collection
          </Link>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-[#EDE8DF] flex flex-col">
      <NavBar />

      {/* ── Breadcrumb ─────────────────────────────────────────── */}
      <div className="px-4 sm:px-8 md:px-12 lg:px-16 xl:px-28 2xl:px-58 pt-4 pb-2 anim-fade-up">
        <Link
          href="/collection"
          className="inline-flex items-center gap-2 text-[#7A1B1B] font-[family-name:var(--font-heading)] text-[10px] tracking-[0.25em] uppercase hover:gap-3 transition-all duration-200"
        >
          <ArrowLeft size={12} />
          The Collection
        </Link>
      </div>

      {/* ── Main content ───────────────────────────────────────── */}
      <main className="px-4 sm:px-8 md:px-12 lg:px-16 xl:px-28 2xl:px-58 py-8 md:py-12 flex-1">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16 xl:gap-20">

          {/* Left — Image gallery */}
          <div className="flex flex-col gap-4 anim-fade-up">
            {/* Main image */}
            <div
              className="relative w-full aspect-[4/3] md:aspect-[3/2] lg:aspect-square rounded-2xl overflow-hidden bg-[#FFF3DE] cursor-zoom-in group"
              onClick={() => setZoomOpen(true)}
            >
              {product.images.map((src, i) => (
                <Image
                  key={src}
                  src={src}
                  alt={`${product.name} — image ${i + 1}`}
                  fill
                  className={`object-cover transition-opacity duration-500 ${
                    i === activeImg ? "opacity-100" : "opacity-0"
                  }`}
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  priority={i === 0}
                />
              ))}
              {/* Zoom hint */}
              <div className="absolute bottom-3 right-3 flex items-center gap-1.5 bg-black/40 backdrop-blur-sm text-white/80 text-[10px] tracking-widest uppercase px-2.5 py-1.5 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-200 pointer-events-none">
                <ZoomIn size={11} />
                Zoom
              </div>
            </div>

            {/* Thumbnails */}
            <div className="flex gap-3">
              {product.images.map((src, i) => (
                <button
                  key={src}
                  onClick={() => setActiveImg(i)}
                  aria-label={`View image ${i + 1}`}
                  className={`relative flex-1 aspect-square rounded-xl overflow-hidden cursor-pointer transition-all duration-200 ${
                    i === activeImg
                      ? "ring-2 ring-[#7A1B1B] ring-offset-2 ring-offset-[#EDE8DF]"
                      : "opacity-60 hover:opacity-90"
                  }`}
                >
                  <Image
                    src={src}
                    alt={`Thumbnail ${i + 1}`}
                    fill
                    className="object-cover"
                    sizes="120px"
                  />
                </button>
              ))}
            </div>
          </div>

          {/* Right — Product info */}
          <div className="flex flex-col gap-7 anim-fade-up anim-delay-150">
            {/* Name + subtitle */}
            <div className="flex flex-col gap-2">
              <p className="font-[family-name:var(--font-script)] text-[#7A1B1B] text-xl md:text-2xl leading-none">
                {product.subtitle}
              </p>
              <h1 className="font-[family-name:var(--font-heading)] text-[#1C1C1C] text-3xl md:text-4xl lg:text-[42px] uppercase tracking-[0.1em] leading-tight">
                {product.name}
              </h1>
              <div className="w-12 h-0.5 bg-[#7A1B1B] mt-1" />
            </div>

            {/* Short description */}
            <p className="text-[#3D3D3D] text-base md:text-lg leading-relaxed">
              {product.shortDesc}
            </p>

            {/* Long description */}
            <div className="bg-[#FFF3DE] rounded-2xl p-5 md:p-6">
              <p className="font-[family-name:var(--font-heading)] text-[10px] tracking-[0.25em] uppercase text-[#9A8A78] mb-3">
                The Story
              </p>
              <p className="text-[#3D3D3D] text-sm md:text-[15px] leading-[1.85]">
                {product.longDesc}
              </p>
            </div>

            {/* Details grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div className="flex items-start gap-3 bg-[#FFF3DE] rounded-xl p-4">
                <Leaf size={15} className="text-[#7A1B1B] mt-0.5 flex-shrink-0" />
                <div>
                  <p className="font-[family-name:var(--font-heading)] text-[9px] tracking-[0.2em] uppercase text-[#9A8A78] mb-1">
                    Material
                  </p>
                  <p className="text-[#1C1C1C] text-sm font-medium leading-snug">
                    {product.material}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3 bg-[#FFF3DE] rounded-xl p-4">
                <MapPin size={15} className="text-[#7A1B1B] mt-0.5 flex-shrink-0" />
                <div>
                  <p className="font-[family-name:var(--font-heading)] text-[9px] tracking-[0.2em] uppercase text-[#9A8A78] mb-1">
                    Origin
                  </p>
                  <p className="text-[#1C1C1C] text-sm font-medium leading-snug">
                    {product.origin}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3 bg-[#FFF3DE] rounded-xl p-4 sm:col-span-2">
                <AlertCircle size={15} className="text-[#7A1B1B] mt-0.5 flex-shrink-0" />
                <div>
                  <p className="font-[family-name:var(--font-heading)] text-[9px] tracking-[0.2em] uppercase text-[#9A8A78] mb-1">
                    Care Instructions
                  </p>
                  <p className="text-[#3D3D3D] text-sm leading-relaxed">
                    {product.careNote}
                  </p>
                </div>
              </div>
            </div>

            {/* CTA */}
            <div className="flex flex-col sm:flex-row gap-3 pt-1">
              <button
                onClick={() => setEnquireOpen(true)}
                className="flex-1 bg-[#7A1B1B] hover:bg-[#5C1212] text-white font-[family-name:var(--font-heading)] text-xs tracking-[0.2em] uppercase px-8 py-4 rounded-xl transition-all duration-200 hover:scale-[1.01] active:scale-[0.98] cursor-pointer"
              >
                Enquire About This Piece
              </button>
              <button
                onClick={() => setCustomizeOpen(true)}
                className="flex-1 border border-[#7A1B1B] hover:bg-[#7A1B1B] text-[#7A1B1B] hover:text-white font-[family-name:var(--font-heading)] text-xs tracking-[0.2em] uppercase px-8 py-4 rounded-xl transition-all duration-200 hover:scale-[1.01] active:scale-[0.98] cursor-pointer"
              >
                Customise This Piece
              </button>
            </div>
            <Link
              href="/collection"
              className="text-center border border-[#C4B49A] hover:border-[#7A1B1B] text-[#5A4A38] hover:text-[#7A1B1B] font-[family-name:var(--font-heading)] text-xs tracking-[0.2em] uppercase px-6 py-3 rounded-xl transition-all duration-200"
            >
              View Collection
            </Link>

            {/* Authenticity note */}
            <p className="font-[family-name:var(--font-script)] text-[#9A8A78] text-sm text-center border-t border-[#D0C5B0] pt-5">
              Each piece is handwoven and carries a certificate of authenticity from JUTHIKA.
            </p>
          </div>
        </div>

        {/* ── Other products ─────────────────────────────────── */}
        <div className="mt-20 md:mt-24">
          <div className="flex items-center gap-4 mb-8">
            <div className="flex-1 h-px bg-[#C4B49A]" />
            <p className="font-[family-name:var(--font-heading)] text-[10px] tracking-[0.3em] uppercase text-[#9A8A78] whitespace-nowrap">
              More from the collection
            </p>
            <div className="flex-1 h-px bg-[#C4B49A]" />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {PRODUCTS.filter((p) => p.slug !== slug)
              .slice(0, 3)
              .map((p) => (
                <Link
                  key={p.slug}
                  href={`/collection/${p.slug}`}
                  className="group bg-[#FFF3DE] rounded-2xl overflow-hidden flex flex-col hover:shadow-md transition-shadow duration-300"
                >
                  <div className="relative h-48 overflow-hidden">
                    <Image
                      src={p.images[0]}
                      alt={p.name}
                      fill
                      className="object-cover group-hover:scale-[1.03] transition-transform duration-500"
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    />
                  </div>
                  <div className="p-4 flex flex-col gap-1">
                    <p className="font-[family-name:var(--font-script)] text-[#7A1B1B] text-sm">
                      {p.subtitle}
                    </p>
                    <p className="font-[family-name:var(--font-heading)] text-[#1C1C1C] text-sm uppercase tracking-[0.15em]">
                      {p.name}
                    </p>
                  </div>
                </Link>
              ))}
          </div>
        </div>
      </main>

      {zoomOpen && (
        <ZoomLightbox
          src={product.images[activeImg]}
          alt={`${product.name} — image ${activeImg + 1}`}
          onClose={() => setZoomOpen(false)}
        />
      )}

      <EnquireModal
        open={enquireOpen}
        onClose={() => setEnquireOpen(false)}
        productName={product.name}
      />
      <CustomizeModal
        open={customizeOpen}
        onClose={() => setCustomizeOpen(false)}
        productName={product.name}
      />
    </div>
  )
}
