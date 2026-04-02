'use client'

import Image from "next/image";
import Link from "next/link";
import { useState, useEffect, useRef } from "react";
import { Sparkles, TrendingUp, ShieldCheck, Scissors, Landmark } from "lucide-react";
import NavBar from "@/components/layout/NavBar";

function RevealOnScroll({ children }: { children: React.ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) { el.classList.add("visible"); obs.disconnect(); } },
      { threshold: 0.07 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);
  return <div ref={ref} className="reveal w-full">{children}</div>;
}

export default function HomePage() {
  // ── Section 6 slider ──────────────────────────────────────────
  const SILK_FEATURES = [
    { title: "100% Natural Golden Sheen", sub: "No chemical dye", featured: true,  Icon: Sparkles },
    { title: "Gets Better with Time",     sub: "Colour deepens, fabric softens",    featured: false, Icon: TrendingUp },
    { title: "GI-Protected Authenticity", sub: "True Assam Muga",                  featured: false, Icon: ShieldCheck },
    { title: "Handwoven by Master Artisans", sub: "Every thread tells a story",    featured: false, Icon: Scissors },
    { title: "Centuries of Tradition",   sub: "Rooted in Assamese heritage",        featured: false, Icon: Landmark },
  ];
  const [CARD_STEP, setCardStep] = useState(276); // responsive: 260+16 mobile, 286 desktop

  useEffect(() => {
    const update = () => setCardStep(window.innerWidth >= 768 ? 286 : 276);
    update();
    window.addEventListener("resize", update);
    return () => window.removeEventListener("resize", update);
  }, []);
  const [sliderIndex, setSliderIndex] = useState(0);
  const sliderRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const id = setInterval(() => {
      setSliderIndex(prev => prev + 1);
    }, 3000);
    return () => clearInterval(id);
  }, []);

  useEffect(() => {
    if (sliderIndex === SILK_FEATURES.length) {
      // After transition completes, snap back silently
      const t = setTimeout(() => {
        if (sliderRef.current) {
          sliderRef.current.style.transition = "none";
          sliderRef.current.style.transform = "translateX(0px)";
        }
        setSliderIndex(0);
        setTimeout(() => {
          if (sliderRef.current) {
            sliderRef.current.style.transition = "transform 500ms ease-in-out";
          }
        }, 50);
      }, 500);
      return () => clearTimeout(t);
    }
  }, [sliderIndex, SILK_FEATURES.length]);

  return (
    <div className="min-h-screen bg-[#EDE8DF] flex flex-col">

      <NavBar />

      {/* ── Hero ─────────────────────────────────────────────── */}
      <main className="flex-1 px-4 sm:px-8 md:px-12 lg:px-16 xl:px-28 2xl:px-58 pb-6 md:pb-10">
        <div className="relative w-full rounded-2xl md:rounded-3xl overflow-hidden bg-[#FFF3DE] flex flex-col md:flex-row md:items-center min-h-[480px] md:h-[calc(100vh-120px)]">

          {/* Mobile backdrop image (behind text) */}
          <div className="md:hidden absolute inset-0 pointer-events-none select-none">
            <Image
              src="/images/hero-illustration.png"
              alt=""
              fill
              className="object-cover object-[center_45%] opacity-40"
              priority
            />
            {/* Top faded, bottom more visible */}
            <div className="absolute inset-0 bg-gradient-to-b from-[#FFF3DE]/80 via-[#FFF3DE]/40 to-[#FFF3DE]/0" />
          </div>

          {/* Left — Text content */}
          <div className="relative z-10 flex flex-col gap-4 md:gap-6 px-12 pt-20 pb-10 md:pt-0 md:pb-0 md:pl-16 lg:pl-28 xl:pl-40 w-full md:max-w-[50%] items-start">
            <h1 className="font-[family-name:var(--font-heading)] text-[44px] sm:text-[54px] md:text-[60px] lg:text-[72px] leading-[1.05] font-light tracking-tight text-[#1C1C1C] uppercase anim-fade-up anim-delay-150">
              The Weaving
              <br />
              Legacy of
              <br />
              <span className="text-[#7A1B1B] font-medium">Assam</span>
            </h1>

            <p className="font-[family-name:var(--font-script)] text-[26px] sm:text-[30px] md:text-[34px] lg:text-[38px] text-[#1C1C1C] leading-snug anim-fade-up anim-delay-300">
              Woven for the World.
            </p>

            <Link href="/collection" className="mt-1 w-fit mx-0 bg-[#7A1B1B] hover:bg-[#5C1212] text-white font-[family-name:var(--font-heading)] text-base md:text-lg tracking-widest uppercase px-8 md:px-10 py-3 md:py-4 rounded-lg transition-all duration-200 hover:scale-[1.02] active:scale-[0.97] anim-fade-up anim-delay-450">
              Unfold
            </Link>
          </div>

          {/* Desktop — absolute right illustration */}
          <div className="hidden md:block absolute right-[15%] top-0 h-full w-[33%] pointer-events-none select-none anim-fadein anim-delay-300">
            <Image
              src="/images/hero-illustration.png"
              alt="Woman in traditional Assam silk saree"
              fill
              className="object-contain object-bottom"
              priority
            />
          </div>

        </div>
      </main>

      {/* ── Section 2 — Handloom works ───────────────────────── */}
      <RevealOnScroll>
      <section className="px-4 sm:px-8 md:px-12 lg:px-16 xl:px-28 2xl:px-58 pb-6 md:pb-10">
        <div className="relative w-full rounded-2xl md:rounded-3xl overflow-hidden bg-[#FFF3DE] flex flex-col md:flex-row md:items-center min-h-[480px] md:h-[calc(100vh-120px)]">

          {/* Left — Illustration (desktop) */}
          <div className="hidden md:block absolute left-10 lg:left-26 top-0 h-full w-[35%] pointer-events-none select-none">
            <Image
              src="/images/2nd-page-img.jpg"
              alt="Handloom illustration"
              fill
              className="object-cover object-[center_20%]"
            />
            {/* Fade left */}
            <div className="absolute inset-y-0 left-0 w-[30%] bg-gradient-to-r from-[#FFF3DE] to-transparent" />
            {/* Fade right */}
            <div className="absolute inset-y-0 right-0 w-[30%] bg-gradient-to-l from-[#FFF3DE] to-transparent" />
          </div>

          {/* Mobile backdrop */}
          <div className="md:hidden absolute inset-0 pointer-events-none select-none">
            <Image
              src="/images/2nd-page-img.jpg"
              alt=""
              fill
              className="object-cover object-[center_20%] opacity-30"
            />
            <div className="absolute inset-0 bg-gradient-to-b from-transparent via-[#FFF3DE]/90 to-[#FFF3DE]" />
          </div>

          {/* Right — Text content */}
          <div className="relative z-10 flex flex-col gap-5 md:gap-7 px-10 pt-16 pb-12 md:pt-0 md:pb-0 items-center md:items-start md:ml-[42%] lg:ml-[49%] md:pl-10 lg:pl-14 md:pr-16 lg:pr-24 w-full md:w-[62%] lg:w-[55%]">

            {/* Heading */}
            <div>
              <p className="font-[family-name:var(--font-heading)] text-[28px] sm:text-[34px] md:text-[38px] lg:text-[46px] font-light text-[#1C1C1C] leading-snug">
                Handloom works by
              </p>
              <h2 className="font-[family-name:var(--font-heading)] text-[44px] sm:text-[54px] md:text-[60px] lg:text-[72px] font-semibold text-[#7A1B1B] leading-none tracking-wide uppercase">
                JUTHIKA
              </h2>
            </div>

            {/* Subheading */}
            <p className="font-[family-name:var(--font-heading)] text-[20px] sm:text-[22px] md:text-[24px] lg:text-[28px] text-[#4A4A4A] font-medium leading-relaxed">
              with time, patience,<br />care and grace
            </p>

            {/* Silk type thumbnails */}
            <div className="flex items-center gap-5 md:gap-6 mt-2 mx-auto md:mx-0">
              {/* Eri silk */}
              <Link href="/eri" className="flex flex-col items-center gap-2 group">
                <div className="w-20 h-20 md:w-24 md:h-24 lg:w-28 lg:h-28 rounded-full overflow-hidden bg-[#FFF3DE] group-hover:scale-105 transition-transform duration-200">
                  <Image
                    src="/images/eri-silk.png"
                    alt="Eri silk"
                    width={112}
                    height={112}
                    className="w-full h-full object-cover"
                  />
                </div>
                <span className="font-[family-name:var(--font-heading)] text-base md:text-lg text-[#7A1B1B] tracking-wider underline underline-offset-4">Eri</span>
              </Link>

              {/* Muga silk */}
              <Link href="/muga" className="flex flex-col items-center gap-2 group">
                <div className="w-20 h-20 md:w-24 md:h-24 lg:w-28 lg:h-28 rounded-full overflow-hidden bg-[#FFF3DE] group-hover:scale-105 transition-transform duration-200">
                  <Image
                    src="/images/muga-silk.png"
                    alt="Muga silk"
                    width={112}
                    height={112}
                    className="w-full h-full object-cover"
                  />
                </div>
                <span className="font-[family-name:var(--font-heading)] text-base md:text-lg text-[#7A1B1B] tracking-wider underline underline-offset-4">Muga</span>
              </Link>

              {/* Paat silk */}
              <Link href="/paat" className="flex flex-col items-center gap-2 group">
                <div className="w-20 h-20 md:w-24 md:h-24 lg:w-28 lg:h-28 rounded-full overflow-hidden bg-[#FFF3DE] group-hover:scale-105 transition-transform duration-200">
                  <Image
                    src="/images/paat-silk.png"
                    alt="Paat silk"
                    width={112}
                    height={112}
                    className="w-full h-full object-cover opacity-75"
                  />
                </div>
                <span className="font-[family-name:var(--font-heading)] text-base md:text-lg text-[#7A1B1B] tracking-wider underline underline-offset-4">Paat</span>
              </Link>
            </div>

          </div>
        </div>
      </section>
      </RevealOnScroll>

      {/* ── Section 3 — Brahmaputra valley ───────────────────── */}
      <RevealOnScroll>
      <section className="px-4 sm:px-8 md:px-12 lg:px-16 xl:px-28 2xl:px-58 pb-6 md:pb-10">
        <div className="relative w-full rounded-2xl md:rounded-3xl overflow-hidden bg-[#FFF3DE] flex flex-col md:flex-row md:items-center min-h-[480px] md:h-[calc(100vh-120px)]">

          {/* Mobile backdrop — map middle-right */}
          <div className="md:hidden absolute inset-0 pointer-events-none select-none">
            <div className="absolute top-[15%] right-0 w-[65%] h-[55%]">
              <Image
                src="/images/assam-map.png"
                alt=""
                fill
                className="object-contain object-right"
              />
              <div className="absolute inset-0 bg-gradient-to-r from-[#FFF3DE] via-[#FFF3DE]/50 to-transparent" />
            </div>
            <div className="absolute inset-0 bg-gradient-to-t from-[#FFF3DE] via-[#FFF3DE]/40 to-transparent" />
          </div>

          {/* Left — Text content */}
          <div className="relative z-10 flex flex-col gap-6 md:gap-8 px-10 pt-16 pb-12 md:pt-0 md:pb-0 md:pl-16 lg:pl-28 xl:pl-40 w-full md:max-w-[52%]">
            <h2 className="font-[family-name:var(--font-heading)] text-[40px] sm:text-[48px] md:text-[52px] lg:text-[62px] font-light text-[#1C1C1C] leading-[1.1] tracking-tight">
              Born only in the fertile{" "}
              <span className="text-[#7A1B1B]">Brahmaputra</span>
              {" "}valley
            </h2>
            <p className="font-[family-name:var(--font-heading)] text-[17px] md:text-[20px] lg:text-[22px] text-[#1C1C1C] font-normal leading-relaxed max-w-[480px]">
              Eri and Muga silk are rare silks native to Assam&apos;s Brahmaputra valley.{" "}
              <span className="text-[#7A1B1B]">Juthika preserves this heritage</span>{" "}
              by crafting them using traditional methods.
            </p>
            <Link href="/journey" className="w-fit bg-[#7A1B1B] hover:bg-[#5C1212] text-white font-[family-name:var(--font-heading)] text-xs md:text-lg tracking-widest uppercase px-8 py-3 md:px-10 md:py-4 rounded-lg transition-all duration-200 hover:scale-[1.02] active:scale-[0.97]">
              Follow the Journey
            </Link>
          </div>

          {/* Right — Assam map illustration (desktop) */}
          <div className="hidden md:flex absolute right-0 top-0 h-full w-[50%] items-center justify-center pointer-events-none select-none pr-16 lg:pr-24">
            <div className="relative w-[380px] h-[300px] lg:w-[460px] lg:h-[360px]">
              <Image src="/images/assam-map.png" alt="Assam map — Brahmaputra valley" fill className="object-contain"/>
            </div>
          </div>

        </div>
      </section>
      </RevealOnScroll>

      {/* ── Section 4 — The Natural Gold Standard ──────────── */}
      <RevealOnScroll>
      <section className="px-4 sm:px-8 md:px-12 lg:px-16 xl:px-28 2xl:px-58 pb-6 md:pb-10">
        <div className="relative w-full rounded-2xl md:rounded-3xl overflow-hidden bg-[#FFF3DE] flex flex-col md:flex-row min-h-[520px] md:h-[calc(100vh-120px)]">

          {/* Left — Fixed image */}
          <div className="relative w-full h-52 md:h-full md:w-[38%] flex-shrink-0">
            <Image src="/images/section6-image.webp" alt="Juthika silk saree" fill className="object-cover"/>
          </div>

          {/* Right — Text + Slider */}
          <div className="flex flex-col justify-between flex-1 py-10 md:py-16 px-8 md:pl-12 lg:pl-16 overflow-hidden">
            <div className="flex flex-col gap-2 md:gap-3">
              <h2 className="font-[family-name:var(--font-heading)] text-[32px] sm:text-[38px] md:text-[46px] lg:text-[56px] font-light text-[#1C1C1C] leading-[1.1] tracking-tight">
                The Natural{" "}
                <span className="text-[#7A1B1B] font-semibold">Gold</span>
                <br />Standard.
              </h2>
              <p className="font-[family-name:var(--font-heading)] text-[14px] md:text-[18px] lg:text-[20px] text-[#4A4A4A] font-normal">
                What makes JUTHIKA&apos;s Silk exceptional
              </p>
            </div>
            <div className="overflow-hidden pb-1 mt-[13px]">
              <div
                ref={sliderRef}
                style={{ transform: `translateX(-${sliderIndex * CARD_STEP}px)`, transition: "transform 500ms ease-in-out" }}
                className="flex gap-4"
              >
                {[...SILK_FEATURES, ...SILK_FEATURES].map((card, i) => (
                  <div
                    key={i}
                    className={`flex-shrink-0 w-[260px] md:w-[270px] h-[200px] md:h-[310px] rounded-xl p-6 flex flex-col justify-between ${
                      card.featured ? "bg-[#7A1B1B]" : "bg-[#EDE8DF]"
                    }`}
                  >
                    <p className={`font-[family-name:var(--font-heading)] text-[14px] md:text-[15px] font-medium leading-snug ${card.featured ? "text-white" : "text-[#1C1C1C]"}`}>
                      {card.title}
                    </p>
                    <div className="flex justify-center">
                      <card.Icon size={50} strokeWidth={1.4} className={card.featured ? "text-white/80" : "text-[#7A1B1B]"}/>
                    </div>
                    <p className={`font-[family-name:var(--font-heading)] text-[12px] md:text-[13px] lg:text-[15px] ${card.featured ? "text-white/70" : "text-[#4A4A4A]"}`}>
                      {card.sub}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>
      </RevealOnScroll>

      {/* ── Section 5 — From Forest to Fabric ───────────────── */}
      <RevealOnScroll>
      <section className="px-4 sm:px-8 md:px-12 lg:px-16 xl:px-28 2xl:px-58 pb-6 md:pb-10">
        <div className="relative w-full rounded-2xl md:rounded-3xl overflow-hidden bg-[#FFF3DE] flex flex-col md:flex-row md:items-center min-h-[580px] md:min-h-[800px] lg:min-h-[900px] md:h-auto md:py-28 lg:py-36">

          {/* Mobile backdrop */}
          <div className="md:hidden absolute inset-0 pointer-events-none select-none">
            <Image src="/images/section4-illustration.png" alt="" fill className="object-contain object-center opacity-30"/>
          </div>

          {/* Left — Illustration (desktop) */}
          <div className="hidden md:flex absolute left-0 top-0 h-full w-[50%] items-center justify-center pointer-events-none select-none pl-16 lg:pl-24">
            <div className="relative w-[460px] h-[460px] lg:w-[560px] lg:h-[560px]">
              <Image src="/images/section4-illustration.png" alt="Silkworm illustration" fill className="object-contain"/>
            </div>
          </div>

          {/* Right — Text content */}
          <div className="relative z-10 flex flex-col gap-6 md:gap-8 px-10 pt-16 pb-12 md:pt-0 md:pb-0 md:ml-[50%] md:pr-16 lg:pr-28 xl:pr-40 w-full md:max-w-[50%]">
            <h2 className="font-[family-name:var(--font-heading)] text-[40px] sm:text-[48px] md:text-[52px] lg:text-[62px] font-light text-[#1C1C1C] leading-[1.1] tracking-tight">
              From Forest<br />to Fabric
              <br />
              <span className="font-light">The </span>
              <span className="text-[#7A1B1B] font-semibold">JUTHIKA</span>
              <span className="font-light"> Way</span>
            </h2>
            <div className="flex flex-col gap-4 max-w-[480px]">
              <p className="font-[family-name:var(--font-heading)] text-[17px] md:text-[19px] lg:text-[21px] text-[#7A1B1B] font-normal leading-relaxed">
                Our Muga and Eri silks are carefully crafted under Team Juthika&apos;s close supervision — from the forests of Assam to the final fabric.
              </p>
              <p className="font-[family-name:var(--font-heading)] text-[17px] md:text-[19px] lg:text-[21px] text-[#7A1B1B] font-normal leading-relaxed">
                Every step, from nurturing the silkworms to spinning the finished yarn, honours centuries of Assamese weaving tradition.
              </p>
            </div>
            <Link href="/forest-to-fabric" className="w-fit bg-[#7A1B1B] hover:bg-[#5C1212] text-white font-[family-name:var(--font-heading)] text-xs md:text-lg tracking-widest uppercase px-8 py-3 md:px-10 md:py-4 rounded-lg transition-all duration-200 cursor-pointer hover:scale-[1.02] active:scale-[0.97] inline-block">
              Learn More
            </Link>
          </div>

        </div>
      </section>
      </RevealOnScroll>

      {/* ── Section 6 — Silk That Builds a Nation ────────────── */}
      <RevealOnScroll>
      <section className="px-4 sm:px-8 md:px-12 lg:px-16 xl:px-28 2xl:px-58 pb-6 md:pb-10">
        <div className="relative w-full rounded-2xl md:rounded-3xl overflow-hidden bg-[#FFF3DE] flex flex-col md:flex-row md:items-center min-h-[580px] md:min-h-[800px] lg:min-h-[900px] md:h-auto md:py-28 lg:py-36">

          {/* Mobile backdrop */}
          <div className="md:hidden absolute inset-0 pointer-events-none select-none">
            <Image src="/images/section5-illustration.png" alt="" fill className="object-contain object-center opacity-20"/>
          </div>

          {/* Left — Text content */}
          <div className="relative z-10 flex flex-col gap-6 md:gap-8 px-10 pt-16 pb-12 md:pt-0 md:pb-0 md:pl-16 lg:pl-28 xl:pl-40 w-full md:max-w-[52%]">
            <h2 className="font-[family-name:var(--font-heading)] text-[40px] sm:text-[48px] md:text-[52px] lg:text-[62px] font-light text-[#1C1C1C] leading-[1.1] tracking-tight">
              Silk That{" "}
              <span className="text-[#7A1B1B] font-semibold">Builds</span>
              {" "}a<br />Nation
            </h2>
            <div className="flex flex-col gap-4 max-w-[480px]">
              <p className="font-[family-name:var(--font-heading)] text-[17px] md:text-[19px] lg:text-[21px] text-[#7A1B1B] font-normal leading-relaxed">
                At Juthika, silk is more than a textile — it is a movement of cultural preservation and artisan empowerment.
              </p>
              <p className="font-[family-name:var(--font-heading)] text-[17px] md:text-[19px] lg:text-[21px] text-[#7A1B1B] font-normal leading-relaxed">
                Every Muga and Eri creation supports India&apos;s traditional ecosystem, sustains weaver livelihoods, and keeps centuries-old knowledge alive.
              </p>
            </div>
            <Link href="/making" className="w-fit bg-[#7A1B1B] hover:bg-[#5C1212] text-white font-[family-name:var(--font-heading)] text-xs md:text-lg tracking-widest uppercase px-8 py-3 md:px-10 md:py-4 rounded-lg transition-all duration-200 cursor-pointer hover:scale-[1.02] active:scale-[0.97]">
              Witness the Making
            </Link>
          </div>

          {/* Right — Illustration (desktop) */}
          <div className="hidden md:flex absolute right-0 top-0 h-full w-[50%] items-center justify-center pointer-events-none select-none pr-16 lg:pr-24">
            <div className="relative w-[460px] h-[460px] lg:w-[560px] lg:h-[560px]">
              <Image src="/images/section5-illustration.png" alt="Weaver at loom illustration" fill className="object-contain"/>
            </div>
          </div>

c        </div>
      </section>
      </RevealOnScroll>

      {/* ── Section 7 — Designed for the Modern Connoisseur ─ */}
      <RevealOnScroll>
      <section className="px-4 sm:px-8 md:px-12 lg:px-16 xl:px-28 2xl:px-58 pb-6 md:pb-10">
        <div className="w-full rounded-2xl md:rounded-3xl bg-[#FFF3DE] flex flex-col md:flex-row gap-8 md:gap-0 min-h-[640px] md:h-[calc(100vh-120px)] p-8 sm:p-10 md:p-12 lg:p-16">

          {/* Left — Text */}
          <div className="flex flex-col justify-center gap-5 md:gap-7 w-full md:w-[42%] flex-shrink-0 md:pr-10 lg:pr-16">

            <h2 className="font-[family-name:var(--font-heading)] text-[32px] sm:text-[38px] md:text-[44px] lg:text-[54px] font-light text-[#1C1C1C] leading-[1.1] tracking-tight">
              <span className="text-[#7A1B1B] font-semibold">Designed</span> for the<br />Modern Connoisseur
            </h2>

            <p className="font-[family-name:var(--font-heading)] text-[15px] md:text-[17px] lg:text-[19px] text-[#1C1C1C] leading-relaxed max-w-[420px]">
              <span className="text-[#7A1B1B] font-semibold">JUTHIKA blends heritage</span>{" "}
              with contemporary design sensibilities. Our Silk textiles evolve into:
            </p>

            <p className="font-[family-name:var(--font-heading)] text-[15px] md:text-[17px] lg:text-[19px] text-[#4A4A4A] leading-relaxed max-w-[420px]">
              Every creation reflects{" "}
              <span className="text-[#7A1B1B] font-medium italic">quiet luxury</span>
              —rooted in tradition, refined for modern lifestyles
            </p>

          </div>

          {/* Right — Bento Grid */}
          <div className="flex-1 grid grid-cols-2 md:grid-rows-3 gap-3 md:gap-4 md:h-full">

            {/* Mekhela Chadors — tall left (row-span-2 on desktop) */}
            <div className="min-h-[130px] md:min-h-0 md:row-span-2 rounded-2xl bg-[#D8D3CA] hover:bg-[#C9C3B9] p-4 md:p-5 flex flex-col justify-end transition-colors duration-200">
              <span className="font-[family-name:var(--font-heading)] text-[14px] md:text-[16px] lg:text-[18px] text-[#1C1C1C] font-medium">
                Mekhela Chadors
              </span>
            </div>

            {/* Timeless Sarees */}
            <div className="min-h-[130px] md:min-h-0 rounded-2xl bg-[#D8D3CA] hover:bg-[#C9C3B9] p-4 md:p-5 flex flex-col justify-end transition-colors duration-200">
              <span className="font-[family-name:var(--font-heading)] text-[14px] md:text-[16px] lg:text-[18px] text-[#1C1C1C] font-medium">
                Timeless Sarees
              </span>
            </div>

            {/* Ready-to-Wear Garments */}
            <div className="min-h-[130px] md:min-h-0 rounded-2xl bg-[#D8D3CA] hover:bg-[#C9C3B9] p-4 md:p-5 flex flex-col justify-end transition-colors duration-200">
              <span className="font-[family-name:var(--font-heading)] text-[14px] md:text-[16px] lg:text-[18px] text-[#1C1C1C] font-medium">
                Ready-to-Wear Garments
              </span>
            </div>

            {/* Heirloom Festive Ensembles — wide bottom (col-span-2 on desktop) */}
            <div className="min-h-[130px] md:min-h-0 md:col-span-2 rounded-2xl bg-[#D8D3CA] hover:bg-[#C9C3B9] p-4 md:p-5 flex flex-col justify-end transition-colors duration-200">
              <span className="font-[family-name:var(--font-heading)] text-[14px] md:text-[16px] lg:text-[18px] text-[#1C1C1C] font-medium">
                Heirloom Festive Ensembles
              </span>
            </div>

          </div>

        </div>
      </section>
      </RevealOnScroll>

      {/* ── Section 8 — JUTHIKA's Promise (last section) ───── */}
      <RevealOnScroll>
      <section className="px-4 sm:px-8 md:px-12 lg:px-16 xl:px-28 2xl:px-58 pb-6 md:pb-10">
        <div className="relative w-full rounded-2xl md:rounded-3xl overflow-hidden bg-[#FFF3DE] flex flex-col md:flex-row md:items-center min-h-[480px] md:h-[calc(100vh-120px)] px-8 sm:px-12 md:px-0">

          {/* Left — Bullet points */}
          <div className="relative z-10 flex flex-col justify-center gap-5 md:gap-6 py-12 md:py-0 md:pl-16 lg:pl-28 xl:pl-40 w-full md:w-[45%] flex-shrink-0">
            <ul className="flex flex-col gap-4 md:gap-5">
              {[
                "In-house quality checks at every stage.",
                "Skilled master weavers and designers.",
                "Ethical sourcing and fair artisan practices.",
                "Commitment to preserving Assam's textile identity.",
              ].map((item) => (
                <li key={item} className="flex items-start gap-3 group hover:translate-x-1 transition-transform duration-200 cursor-default">
                  <span className="mt-[6px] w-2 h-2 rounded-full bg-[#7A1B1B] flex-shrink-0 group-hover:scale-125 transition-transform duration-200" />
                  <span className="font-[family-name:var(--font-heading)] text-[15px] md:text-[17px] lg:text-[19px] text-[#1C1C1C] leading-snug">
                    {item}
                  </span>
                </li>
              ))}
            </ul>
          </div>

          {/* Right — Heading + Badge */}
          <div className="relative flex flex-col justify-center gap-4 md:gap-6 pb-12 md:py-0 md:pl-12 lg:pl-16 md:pr-16 lg:pr-28 xl:pr-40 flex-1">

            {/* Heading */}
            <h2 className="font-[family-name:var(--font-heading)] text-[32px] sm:text-[40px] md:text-[46px] lg:text-[56px] font-light text-[#1C1C1C] leading-[1.1] tracking-tight">
              <span className="text-[#7A1B1B] font-semibold">JUTHIKA&apos;s</span>
              <br />Promise of Quality &amp;<br />Authenticity
            </h2>

            {/* Subtext */}
            <p className="font-[family-name:var(--font-script)] text-[22px] md:text-[26px] lg:text-[30px] text-[#4A4A4A] leading-snug">
              We stand by every thread we weave.
            </p>

            {/* Juthika Emblem SVG */}
            <div className="absolute bottom-0 right-0 md:bottom-6 md:right-8 lg:right-16 w-[150px] h-[150px] md:w-[190px] md:h-[190px] lg:w-[230px] lg:h-[230px] opacity-30">
              <svg viewBox="0 0 200 200" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full">

                {/* ── Outer serrated ring ── */}
                <path
                  d={Array.from({ length: 72 }, (_, i) => {
                    const a = (i * Math.PI) / 36 - Math.PI / 2;
                    const r = i % 2 === 0 ? 97 : 90;
                    const x = (100 + r * Math.cos(a)).toFixed(2);
                    const y = (100 + r * Math.sin(a)).toFixed(2);
                    return `${i === 0 ? "M" : "L"}${x},${y}`;
                  }).join(" ") + " Z"}
                  stroke="#7A1B1B" strokeWidth="0.8" fill="#7A1B1B" fillOpacity="0.05" opacity="0.8"
                />

                {/* Main border ring */}
                <circle cx="100" cy="100" r="84" stroke="#7A1B1B" strokeWidth="1.6" opacity="0.85"/>

                {/* Inner decorative ring */}
                <circle cx="100" cy="100" r="72" stroke="#7A1B1B" strokeWidth="0.8" opacity="0.45"/>

                {/* ── Four cardinal diamond accents (between rings) ── */}
                {[0, 90, 180, 270].map((deg, i) => {
                  const a = (deg * Math.PI) / 180 - Math.PI / 2;
                  const cx = (100 + 78 * Math.cos(a)).toFixed(2);
                  const cy = (100 + 78 * Math.sin(a)).toFixed(2);
                  return (
                    <g key={i} transform={`translate(${cx},${cy}) rotate(${deg})`}>
                      <path d="M0,-5 L4,0 L0,5 L-4,0 Z" fill="#7A1B1B" opacity="0.65"/>
                    </g>
                  );
                })}

                {/* ── 3×3 diamond grid (traditional Assam textile motif) ── */}
                {[[-16,-16],[0,-16],[16,-16],[-16,0],[0,0],[16,0],[-16,16],[0,16],[16,16]].map(([dx, dy], i) => {
                  const cx = 100 + dx, cy = 100 + dy;
                  const size = i === 4 ? 10 : 7; // center diamond larger
                  return (
                    <path
                      key={i}
                      d={`M${cx},${cy - size} L${cx + size},${cy} L${cx},${cy + size} L${cx - size},${cy} Z`}
                      stroke="#7A1B1B"
                      strokeWidth={i === 4 ? 1.4 : 0.9}
                      fill="#7A1B1B"
                      fillOpacity={i === 4 ? 0.18 : 0.08}
                      opacity="0.9"
                    />
                  );
                })}

                {/* Thin cross through grid center */}
                <line x1="100" y1="76" x2="100" y2="124" stroke="#7A1B1B" strokeWidth="0.5" opacity="0.25"/>
                <line x1="76"  y1="100" x2="124" y2="100" stroke="#7A1B1B" strokeWidth="0.5" opacity="0.25"/>


              </svg>
            </div>

          </div>
        </div>
      </section>
      </RevealOnScroll>

    </div>
  );
}
