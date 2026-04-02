'use client'

import Image from "next/image"
import Link from "next/link"
import NavBar from "@/components/layout/NavBar"
import { ArrowLeft } from "lucide-react"

const STEPS = [
  {
    number: "01",
    title: "The Hands Behind the Gold",
    subtitle: "Sualkuchi · Assam",
    body: `In small weaving communities across Assam, the loom is not a machine — it is an inheritance. Passed from parent to child across generations, the traditional pit loom requires no electricity, no factory, no intermediary. Just hands, thread, and memory.\n\nEvery Juthika piece begins here, in homes where the rhythmic clack of the loom is the sound of a family's livelihood and a civilisation's continuity.`,
    image: "/images/makers1.jpg",
    imageAlt: "Artisan at a traditional pit loom",
    imageRight: true,
  },
  {
    number: "02",
    title: "Generations at the Loom",
    subtitle: "The Craft · The Knowledge",
    body: `Silk weaving in Assam is not taught in schools. It is absorbed — watched, imitated, corrected — over years spent beside elders at the loom. A master weaver carries pattern knowledge that exists in no book: the precise tension of the warp, the rhythm of the shuttle, the way a Gokharu diamond border must curve at each corner.\n\nAt Juthika, we work exclusively with weavers who have inherited this knowledge, not merely learned it.`,
    image: "/images/makers2.jpg",
    imageAlt: "Two generations of weavers working side by side",
    imageRight: false,
  },
  {
    number: "03",
    title: "Thread by Thread",
    subtitle: "The Weave · The Wait",
    body: `A single Muga Mekhela Chador can take three to four weeks to complete. Each morning the weaver sits at the loom, advancing the fabric a few centimetres. There is no rushing this — the warp threads are set by hand, the pattern cards loaded individually, the shuttle thrown with a precision that comes only from decades of practice.\n\nWhat you receive is not a product manufactured to a deadline. It is time, made visible.`,
    image: "/images/makers3.jpg",
    imageAlt: "Close-up of hands weaving silk thread",
    imageRight: true,
  },
]

export default function MakingPage() {
  return (
    <div className="min-h-screen bg-[#EDE8DF] flex flex-col">
      <NavBar />

      {/* ── Breadcrumb ───────────────────────────────────────────── */}
      <div className="px-4 sm:px-8 md:px-12 lg:px-16 xl:px-28 2xl:px-58 pt-5 pb-2 anim-fade-up">
        <Link
          href="/"
          className="inline-flex items-center gap-2 text-[#7A1B1B] font-[family-name:var(--font-heading)] text-[10px] tracking-[0.25em] uppercase hover:gap-3 transition-all duration-200"
        >
          <ArrowLeft size={12} />
          Back to Home
        </Link>
      </div>

      {/* ── Hero ─────────────────────────────────────────────────── */}
      <section className="px-4 sm:px-8 md:px-12 lg:px-16 xl:px-28 2xl:px-58 pt-10 pb-16 md:pt-14 md:pb-20">
        <div className="flex flex-col gap-5 max-w-2xl anim-fade-up">
          <div className="flex items-center gap-3">
            <div className="h-px w-6 bg-[#7A1B1B]/40" />
            <p className="text-[9px] tracking-[0.4em] uppercase text-[#8A8A8A] font-[family-name:var(--font-body)]">
              Juthika by Momita
            </p>
          </div>
          <h1 className="font-[family-name:var(--font-heading)] font-light text-[#1C1C1C]
            text-[42px] sm:text-[54px] md:text-[64px] lg:text-[76px]
            leading-[1.0] tracking-tight">
            Witness<br />
            <span className="text-[#7A1B1B]">the Making</span>
          </h1>
          <p className="font-[family-name:var(--font-script)] text-[#5A4A38] text-[22px] md:text-[26px] leading-snug anim-fade-up anim-delay-150">
            Where craft is living memory.
          </p>
          <div className="w-10 h-px bg-[#7A1B1B] opacity-50" />
          <p className="font-[family-name:var(--font-body)] text-[14px] md:text-[15px] text-[#4A4A4A] leading-relaxed max-w-lg anim-fade-up anim-delay-300">
            Behind every Juthika piece is a weaver, a loom, and a lineage that stretches back centuries.
            This is how silk becomes heirloom.
          </p>
        </div>
      </section>

      {/* ── Divider ──────────────────────────────────────────────── */}
      <div className="px-4 sm:px-8 md:px-12 lg:px-16 xl:px-28 2xl:px-58">
        <div className="flex items-center gap-4">
          <div className="flex-1 h-px bg-[#C4B49A]" />
          <div className="w-1.5 h-1.5 rounded-full bg-[#7A1B1B]" />
          <div className="flex-1 h-px bg-[#C4B49A]" />
        </div>
      </div>

      {/* ── Process Steps ────────────────────────────────────────── */}
      <main className="px-4 sm:px-8 md:px-12 lg:px-16 xl:px-28 2xl:px-58 py-16 md:py-24 flex flex-col gap-20 md:gap-32">
        {STEPS.map((step) => (
          <article
            key={step.number}
            className={`flex flex-col gap-8 md:gap-12 lg:gap-16 ${
              step.imageRight ? "md:flex-row" : "md:flex-row-reverse"
            } items-center`}
          >
            {/* Text */}
            <div className="flex flex-col gap-5 flex-1 max-w-xl">
              <div className="flex items-center gap-3">
                <span className="font-[family-name:var(--font-heading)] text-[11px] tracking-[0.3em] text-[#C4B49A]">
                  {step.number}
                </span>
                <div className="h-px w-8 bg-[#C4B49A]" />
                <span className="font-[family-name:var(--font-body)] text-[9px] tracking-[0.3em] uppercase text-[#9A8A78]">
                  {step.subtitle}
                </span>
              </div>
              <h2 className="font-[family-name:var(--font-heading)] font-light text-[#1C1C1C]
                text-[28px] md:text-[34px] lg:text-[40px] leading-tight tracking-tight">
                {step.title}
              </h2>
              <div className="w-8 h-px bg-[#7A1B1B] opacity-50" />
              {step.body.split('\n\n').map((para, i) => (
                <p key={i} className="font-[family-name:var(--font-body)] text-[14px] md:text-[15px] text-[#4A4A4A] leading-relaxed">
                  {para}
                </p>
              ))}
            </div>

            {/* Image */}
            <div className="w-full md:w-[48%] flex-shrink-0">
              <div className="relative w-full aspect-[4/3] rounded-2xl overflow-hidden bg-[#FFF3DE] shadow-md">
                <Image
                  src={step.image}
                  alt={step.imageAlt}
                  fill
                  className="object-cover"
                  sizes="(max-width: 768px) 100vw, 48vw"
                />
              </div>
            </div>
          </article>
        ))}
      </main>

      {/* ── Closing quote ────────────────────────────────────────── */}
      <section className="px-4 sm:px-8 md:px-12 lg:px-16 xl:px-28 2xl:px-58 py-20 md:py-28"
        style={{ background: '#1C1C1C' }}>
        <div className="max-w-3xl mx-auto flex flex-col items-center text-center gap-6">
          <div className="flex items-center gap-4">
            <div className="h-px w-8 bg-[#C4A882]/30" />
            <div className="w-1 h-1 rounded-full bg-[#C4A882]/40" />
            <div className="h-px w-8 bg-[#C4A882]/30" />
          </div>
          <p className="font-[family-name:var(--font-heading)] font-light italic
            text-[20px] sm:text-[26px] md:text-[32px]
            text-[#FAF7F2]/65 leading-[1.4]">
            &ldquo;The loom does not forget.<br className="hidden md:block" />
            Every thread is a sentence in a story<br className="hidden md:block" />
            that began long before us.&rdquo;
          </p>
          <p className="font-[family-name:var(--font-script)] text-[#C4A882]/60 text-[16px]">
            Juthika by Momita
          </p>
          <div className="flex items-center gap-4 mt-2">
            <div className="h-px w-8 bg-[#C4A882]/30" />
            <div className="w-1 h-1 rounded-full bg-[#C4A882]/40" />
            <div className="h-px w-8 bg-[#C4A882]/30" />
          </div>
          <Link
            href="/collection"
            className="mt-4 inline-flex items-center gap-2 bg-[#7A1B1B] hover:bg-[#5C1212] text-white
              font-[family-name:var(--font-heading)] text-[11px] tracking-[0.28em] uppercase
              px-8 py-4 rounded-xl transition-all duration-200 hover:scale-[1.02] active:scale-[0.97]"
          >
            Explore the Collection
          </Link>
        </div>
      </section>
    </div>
  )
}
