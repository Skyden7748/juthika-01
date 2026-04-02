'use client'

import Image from "next/image"
import Link from "next/link"
import NavBar from "@/components/layout/NavBar"
import { ArrowLeft, ArrowRight } from "lucide-react"

// ── SVG Illustrations ────────────────────────────────────────────────────────

/** Chapter 01 — Brahmaputra: layered flowing sine waves */
function RiverSVG() {
  const w1 = "M 0,130 Q 25,150 50,130 Q 75,110 100,130 Q 125,150 150,130 Q 175,110 200,130 Q 225,150 250,130 Q 275,110 300,130 Q 325,150 350,130 Q 375,110 400,130 Q 425,150 450,130 Q 475,110 500,130 Q 525,150 550,130 Q 575,110 600,130 Q 625,150 650,130 Q 675,110 700,130 Q 725,150 750,130 Q 775,110 800,130"
  const w2 = "M 0,155 Q 20,167 40,155 Q 60,143 80,155 Q 100,167 120,155 Q 140,143 160,155 Q 180,167 200,155 Q 220,143 240,155 Q 260,167 280,155 Q 300,143 320,155 Q 340,167 360,155 Q 380,143 400,155 Q 420,167 440,155 Q 460,143 480,155 Q 500,167 520,155 Q 540,143 560,155 Q 580,167 600,155 Q 620,143 640,155 Q 660,167 680,155 Q 700,143 720,155 Q 740,167 760,155 Q 780,143 800,155"
  const w3 = "M 0,105 Q 25,90 50,105 Q 75,120 100,105 Q 125,90 150,105 Q 175,120 200,105 Q 225,90 250,105 Q 275,120 300,105 Q 325,90 350,105 Q 375,120 400,105 Q 425,90 450,105 Q 475,120 500,105 Q 525,90 550,105 Q 575,120 600,105 Q 625,90 650,105 Q 675,120 700,105 Q 725,90 750,105 Q 775,120 800,105"
  const w4 = "M 0,178 Q 50,186 100,178 Q 150,170 200,178 Q 250,186 300,178 Q 350,170 400,178 Q 450,186 500,178 Q 550,170 600,178 Q 650,186 700,178 Q 750,170 800,178"
  return (
    <svg viewBox="0 0 400 260" xmlns="http://www.w3.org/2000/svg" className="w-full h-full" aria-hidden="true">
      <defs>
        <clipPath id="rc">
          <rect width="400" height="260" />
        </clipPath>
      </defs>
      <g clipPath="url(#rc)">
        <g opacity="0.18">
          <path d={w4} stroke="#5A4035" strokeWidth="1" fill="none" />
          <animateTransform attributeName="transform" type="translate" from="0,0" to="-400,0" dur="14s" repeatCount="indefinite" />
        </g>
        <g opacity="0.28">
          <path d={w3} stroke="#7A6B5A" strokeWidth="1.2" fill="none" />
          <animateTransform attributeName="transform" type="translate" from="0,0" to="-400,0" dur="10s" repeatCount="indefinite" />
        </g>
        <g opacity="0.38">
          <path d={w2} stroke="#7A5035" strokeWidth="1.4" fill="none" />
          <animateTransform attributeName="transform" type="translate" from="0,0" to="-400,0" dur="8s" repeatCount="indefinite" />
        </g>
        <g opacity="0.6">
          <path d={w1} stroke="#5A4035" strokeWidth="2" fill="none" />
          <animateTransform attributeName="transform" type="translate" from="0,0" to="-400,0" dur="6s" repeatCount="indefinite" />
        </g>
      </g>
      <text x="200" y="242" textAnchor="middle" fontFamily="Georgia, serif" fontSize="8" fill="#9A8A78" letterSpacing="3.5" opacity="0.55">BRAHMAPUTRA · LUIT</text>
    </svg>
  )
}

/** Chapter 04 — Silkworm: cocoon drawing itself, inner wraps, thread descending */
function CocoonSVG() {
  const perim = 496  // perimeter of rx=94 ry=60 ellipse
  return (
    <svg viewBox="0 0 400 260" xmlns="http://www.w3.org/2000/svg" className="w-full h-full" aria-hidden="true">
      {/* background glow */}
      <ellipse cx="200" cy="118" rx="113" ry="84" fill="#C4A882" opacity="0.07" />
      {/* thread-wrap echoes */}
      <ellipse cx="200" cy="118" rx="80" ry="52" stroke="#C4A882" strokeWidth="0.7" fill="none" opacity="0">
        <animate attributeName="opacity" values="0;0;0.22;0.22;0" keyTimes="0;0.30;0.42;0.85;1" dur="8s" repeatCount="indefinite" />
      </ellipse>
      <ellipse cx="200" cy="118" rx="60" ry="37" stroke="#C4A882" strokeWidth="0.7" fill="none" opacity="0">
        <animate attributeName="opacity" values="0;0;0.20;0.20;0" keyTimes="0;0.38;0.48;0.85;1" dur="8s" repeatCount="indefinite" />
      </ellipse>
      <ellipse cx="200" cy="118" rx="38" ry="23" stroke="#C4A882" strokeWidth="0.6" fill="none" opacity="0">
        <animate attributeName="opacity" values="0;0;0.18;0.18;0" keyTimes="0;0.44;0.52;0.85;1" dur="8s" repeatCount="indefinite" />
      </ellipse>
      {/* angled wraps */}
      <ellipse cx="200" cy="118" rx="91" ry="55" stroke="#B89A60" strokeWidth="0.6" fill="none" opacity="0" transform="rotate(10,200,118)">
        <animate attributeName="opacity" values="0;0;0.18;0.18;0" keyTimes="0;0.28;0.36;0.85;1" dur="8s" repeatCount="indefinite" />
      </ellipse>
      <ellipse cx="200" cy="118" rx="91" ry="55" stroke="#B89A60" strokeWidth="0.6" fill="none" opacity="0" transform="rotate(-10,200,118)">
        <animate attributeName="opacity" values="0;0;0.15;0.15;0" keyTimes="0;0.31;0.39;0.85;1" dur="8s" repeatCount="indefinite" />
      </ellipse>
      {/* main cocoon outline — draws itself */}
      <ellipse cx="200" cy="118" rx="94" ry="60" stroke="#5A4035" strokeWidth="1.8" fill="none"
        strokeDasharray={perim} strokeDashoffset={perim}>
        <animate attributeName="strokeDashoffset" values={`${perim};0;0;${perim}`} keyTimes="0;0.32;0.82;1" dur="8s" repeatCount="indefinite" />
      </ellipse>
      {/* silk thread descending from base */}
      <line x1="200" y1="178" x2="200" y2="178" stroke="#C4A882" strokeWidth="0.9" opacity="0">
        <animate attributeName="y2" values="178;178;240;240;178" keyTimes="0;0.55;0.72;0.90;1" dur="8s" repeatCount="indefinite" />
        <animate attributeName="opacity" values="0;0;0.6;0.6;0" keyTimes="0;0.54;0.56;0.88;1" dur="8s" repeatCount="indefinite" />
      </line>
      {/* breathing pulse */}
      <ellipse cx="200" cy="118" rx="94" ry="60" stroke="#C4A882" strokeWidth="0.5" fill="none" opacity="0">
        <animate attributeName="opacity" values="0;0;0.3;0.1;0.3;0.1;0" keyTimes="0;0.38;0.50;0.60;0.70;0.80;1" dur="8s" repeatCount="indefinite" />
      </ellipse>
      <text x="200" y="256" textAnchor="middle" fontFamily="Georgia, serif" fontSize="8" fill="#9A8A78" letterSpacing="3.5" opacity="0.55">COCOON · 1,500 M THREAD</text>
    </svg>
  )
}

/** Chapter 05 — Artisan: loom warp/weft grid + Assamese diamond motif */
function LoomSVG() {
  const warps = [90, 120, 150, 180, 210, 240, 270, 300, 330]
  const wefts = [65, 90, 115, 140, 165, 190, 215]
  const dD = "M 210,62 L 330,132 L 210,202 L 90,132 Z"
  const dP = 556
  const iD = "M 210,92 L 300,132 L 210,172 L 120,132 Z"
  const iP = 394
  const corners: [number, number][] = [[210, 62], [330, 132], [210, 202], [90, 132]]
  return (
    <svg viewBox="0 0 420 280" xmlns="http://www.w3.org/2000/svg" className="w-full h-full" aria-hidden="true">
      {warps.map((x, i) => (
        <line key={i} x1={x} y1="55" x2={x} y2="225" stroke="#C4A882" strokeWidth="0.7" opacity="0">
          <animate attributeName="opacity" values="0;0.35;0.35;0" keyTimes="0;0.12;0.82;1" dur="10s" repeatCount="indefinite" />
        </line>
      ))}
      {wefts.map((y, i) => (
        <line key={i} x1="90" y1={y} x2="90" y2={y} stroke="#7A6B5A" strokeWidth="0.9" opacity="0">
          <animate attributeName="x2" values="90;330;330;90" keyTimes="0;0.4;0.85;1" dur={`${9 + i * 0.3}s`} repeatCount="indefinite" />
          <animate attributeName="opacity" values="0;0.45;0.45;0" keyTimes="0;0.05;0.85;1" dur={`${9 + i * 0.3}s`} repeatCount="indefinite" />
        </line>
      ))}
      <path d={dD} stroke="#7A1B1B" strokeWidth="1.5" fill="none" strokeDasharray={dP} strokeDashoffset={dP}>
        <animate attributeName="strokeDashoffset" values={`${dP};${dP};0;0;${dP}`} keyTimes="0;0.46;0.65;0.82;1" dur="10s" repeatCount="indefinite" />
      </path>
      <path d={iD} stroke="#C4A882" strokeWidth="0.8" fill="none" strokeDasharray={iP} strokeDashoffset={iP}>
        <animate attributeName="strokeDashoffset" values={`${iP};${iP};0;0;${iP}`} keyTimes="0;0.55;0.70;0.82;1" dur="10s" repeatCount="indefinite" />
      </path>
      {corners.map(([cx, cy], i) => (
        <circle key={i} cx={cx} cy={cy} r="3" fill="#7A1B1B" opacity="0">
          <animate attributeName="opacity" values="0;0;0.75;0.75;0" keyTimes="0;0.63;0.67;0.82;1" dur="10s" repeatCount="indefinite" />
        </circle>
      ))}
      <circle cx="210" cy="132" r="2.5" fill="#7A1B1B" opacity="0">
        <animate attributeName="opacity" values="0;0;0.6;0.6;0" keyTimes="0;0.70;0.73;0.82;1" dur="10s" repeatCount="indefinite" />
      </circle>
      <text x="210" y="258" textAnchor="middle" fontFamily="Georgia, serif" fontSize="8" fill="#9A8A78" letterSpacing="3.5" opacity="0.55">SUALKUCHI · THE LOOM</text>
    </svg>
  )
}

// ── Page ─────────────────────────────────────────────────────────────────────
export default function JourneyPage() {
  return (
    <div className="min-h-screen bg-[#EDE8DF] flex flex-col">
      <NavBar />

      {/* ── Hero ──────────────────────────────────────────────────────────── */}
      <section className="px-4 sm:px-8 md:px-12 lg:px-16 xl:px-28 2xl:px-58 pt-2 pb-8 md:pb-12">
        <div className="relative w-full rounded-2xl md:rounded-3xl bg-[#FFF3DE] overflow-hidden min-h-[520px] md:min-h-[640px] flex flex-col md:flex-row md:items-center">

          {/* Left — text */}
          <div className="relative z-10 flex flex-col gap-6 px-10 pt-16 pb-10 md:pt-0 md:pb-0 md:pl-16 lg:pl-24 xl:pl-32 w-full md:max-w-[52%]">
            <Link
              href="/"
              className="flex items-center gap-1.5 text-[#7A1B1B] font-[family-name:var(--font-heading)] text-[10px] tracking-[0.25em] uppercase hover:gap-2.5 transition-all duration-200 w-fit anim-fade-up"
            >
              <ArrowLeft size={11} />
              Home
            </Link>

            <div className="anim-fade-up anim-delay-150">
              <p className="font-[family-name:var(--font-heading)] text-[#5A4035] text-[12px] tracking-[0.35em] uppercase mb-3">
                The origin story
              </p>
              <h1 className="font-[family-name:var(--font-heading)] text-[#1C1C1C] text-[42px] sm:text-[54px] md:text-[60px] lg:text-[72px] font-light leading-[1.05] tracking-tight uppercase">
                Born in the<br />
                <span className="text-[#7A1B1B] font-semibold">Brahmaputra</span>
              </h1>
            </div>

            <p className="font-[family-name:var(--font-heading)] text-[#3D3D3D] text-[15px] md:text-[17px] leading-relaxed max-w-[440px] anim-fade-up anim-delay-300">
              The Brahmaputra valley is not merely a geography — it is a living laboratory
              that has spent millennia perfecting the conditions for the world&apos;s rarest silks.
              Follow the valley from river to reel.
            </p>

            {/* Chapter pills */}
            <div className="flex flex-wrap gap-2 anim-fade-up anim-delay-450">
              {["The River", "The Leaves", "The Climate", "The Silkworm", "The Artisan"].map((c) => (
                <span
                  key={c}
                  className="font-[family-name:var(--font-heading)] text-[9px] tracking-[0.2em] uppercase text-[#7A1B1B] border border-[#7A1B1B]/30 px-3 py-1 rounded-full"
                >
                  {c}
                </span>
              ))}
            </div>
          </div>

          {/* Right — Assam map */}
          <div className="hidden md:flex absolute right-0 top-0 h-full w-[50%] items-center justify-center pointer-events-none select-none pr-16 lg:pr-24 anim-fadein anim-delay-300">
            <div className="relative w-[400px] h-[320px] lg:w-[480px] lg:h-[380px]">
              <Image src="/images/assam-map.png" alt="Assam — Brahmaputra valley" fill className="object-contain" />
            </div>
          </div>

          {/* Mobile map backdrop */}
          <div className="md:hidden absolute inset-0 pointer-events-none select-none">
            <div className="absolute top-[10%] right-0 w-[60%] h-[50%]">
              <Image src="/images/assam-map.png" alt="" fill className="object-contain object-right opacity-20" />
            </div>
          </div>
        </div>
      </section>

      {/* ── 01 — The River ─────────────────────────────────────────────────── */}
      <section className="px-4 sm:px-8 md:px-12 lg:px-16 xl:px-28 2xl:px-58 pb-8 md:pb-12">
        <div className="w-full rounded-2xl md:rounded-3xl bg-[#FFF3DE] overflow-hidden flex flex-col md:flex-row md:items-center min-h-[420px] md:min-h-[500px] reveal visible">

          {/* Left — river animation */}
          <div className="h-56 md:h-auto md:w-[42%] flex-shrink-0 flex items-center justify-center p-6 md:p-10">
            <RiverSVG />
          </div>

          {/* Right — text */}
          <div className="flex flex-col gap-5 px-10 py-10 md:py-0 md:pr-16 lg:pr-24">
            <p className="font-[family-name:var(--font-heading)] text-[#5A4035] text-[12px] tracking-[0.35em] uppercase">
              Chapter 01
            </p>
            <h2 className="font-[family-name:var(--font-heading)] text-[#1C1C1C] text-[28px] md:text-[36px] lg:text-[44px] font-light leading-tight tracking-tight uppercase">
              The <span className="text-[#7A1B1B] font-semibold">River</span>
            </h2>
            <div className="w-8 h-0.5 bg-[#7A1B1B]" />
            <p className="text-[#3D3D3D] text-sm md:text-[15px] leading-[1.9]">
              The Brahmaputra — called <em>Luit</em> in Assamese — is one of the world&apos;s
              great rivers, stretching over 2,900 kilometres from the Tibetan plateau through
              Assam to the Bay of Bengal. Its annual floods deposit extraordinarily rich alluvial
              silt across the valley floor, creating some of the most fertile land on earth.
            </p>
            <p className="text-[#3D3D3D] text-sm md:text-[15px] leading-[1.9]">
              This fertility is not incidental to silk — it is the foundation of it. The
              castor, mulberry, som, and sualu plants that feed Assam&apos;s three silkworms
              thrive precisely because of the minerals the Brahmaputra deposits year after year.
              The river is, in the truest sense, the first weaver.
            </p>
          </div>
        </div>
      </section>

      {/* ── 02 — The Leaves ────────────────────────────────────────────────── */}
      <section className="px-4 sm:px-8 md:px-12 lg:px-16 xl:px-28 2xl:px-58 pb-8 md:pb-12">
        <div className="w-full rounded-2xl md:rounded-3xl bg-[#1C1C1C] px-8 sm:px-12 md:px-16 py-12 md:py-16 reveal visible">
          <div className="mb-10 md:mb-12">
            <p className="font-[family-name:var(--font-heading)] text-white/70 text-[12px] tracking-[0.35em] uppercase mb-3">
              Chapter 02
            </p>
            <h2 className="font-[family-name:var(--font-heading)] text-white text-[28px] md:text-[36px] lg:text-[44px] font-light tracking-tight uppercase">
              The <span className="font-semibold">Leaves</span>
            </h2>
            <p className="text-white/50 text-sm md:text-[15px] leading-relaxed max-w-[600px] mt-4">
              Three silks. Three silkworms. Three distinct food sources — each one growing
              in the same valley, shaped by the same river, nurtured by the same earth.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8">
            {[
              {
                silk: "Eri",
                leaf: "Castor",
                scientific: "Ricinus communis",
                worm: "Samia cynthia ricini",
                body: "The castor plant grows abundantly in Assam's forested foothills and village peripheries. Its large, star-shaped leaves are the sole diet of the Eri silkworm — a moth that, uniquely, is never harmed to extract its silk.",
                accent: "#C4A882",
              },
              {
                silk: "Muga",
                leaf: "Som & Sualu",
                scientific: "Machilus bombycina & Litsea polyantha",
                worm: "Antheraea assamensis",
                body: "The som and sualu trees are semi-wild forest trees found only in Assam. The Muga silkworm feeds on both, drawing minerals from the trees that impart the silk's irreplaceable natural golden pigment — found nowhere else on earth.",
                accent: "#C4A260",
              },
              {
                silk: "Paat",
                leaf: "Mulberry",
                scientific: "Morus alba",
                worm: "Bombyx mori",
                body: "Mulberry is cultivated in vast plantations across Assam's plains. The mulberry silkworm produces a fine, bright filament prized for its mirror-like sheen. The lush humidity of the Brahmaputra valley gives Assam's mulberry silk a softness rare even among mulberry varieties.",
                accent: "#A8B4C4",
              },
            ].map(({ silk, leaf, scientific, worm, body, accent }, i) => (
              <div key={silk} className="flex flex-col gap-4 border border-white/10 rounded-xl p-6">
                <div className="flex items-center justify-between">
                  <span
                    className="font-[family-name:var(--font-heading)] text-xs tracking-[0.25em] uppercase px-3 py-1 rounded-full border"
                    style={{ color: accent, borderColor: `${accent}40` }}
                  >
                    {silk} Silk
                  </span>
                  <span className="font-[family-name:var(--font-heading)] text-white/30 text-[12px] tracking-[0.2em]">
                    0{i + 1}
                  </span>
                </div>
                <div>
                  <h3 className="font-[family-name:var(--font-heading)] text-white text-xl md:text-2xl font-medium uppercase tracking-wide">
                    {leaf}
                  </h3>
                  <p className="font-[family-name:var(--font-heading)] text-white/30 text-[12px] tracking-wide mt-0.5 italic">
                    {scientific}
                  </p>
                </div>
                <p className="text-white/55 text-sm leading-[1.85]">{body}</p>
                <p className="font-[family-name:var(--font-heading)] text-white/25 text-[12px] tracking-[0.2em] uppercase mt-auto pt-3 border-t border-white/10">
                  Silkworm — {worm}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── 03 — The Climate ───────────────────────────────────────────────── */}
      <section className="px-4 sm:px-8 md:px-12 lg:px-16 xl:px-28 2xl:px-58 pb-8 md:pb-12">
        <div className="w-full rounded-2xl md:rounded-3xl bg-[#FFF3DE] px-8 sm:px-12 md:px-16 py-12 md:py-16 reveal visible">
          <div className="flex flex-col md:flex-row gap-12 md:gap-16">

            {/* Left — text */}
            <div className="flex flex-col gap-5 md:w-[48%]">
              <p className="font-[family-name:var(--font-heading)] text-[#5A4035] text-[12px] tracking-[0.35em] uppercase">
                Chapter 03
              </p>
              <h2 className="font-[family-name:var(--font-heading)] text-[#1C1C1C] text-[28px] md:text-[36px] lg:text-[44px] font-light leading-tight tracking-tight uppercase">
                The <span className="text-[#7A1B1B] font-semibold">Climate</span>
              </h2>
              <div className="w-8 h-0.5 bg-[#7A1B1B]" />
              <p className="text-[#3D3D3D] text-sm md:text-[15px] leading-[1.9]">
                Assam sits at the foot of the eastern Himalayas, where warm air from the Bay
                of Bengal rises and releases extraordinary rainfall. The valley receives over
                2,000 millimetres of rain annually — creating a permanently humid, warm
                microclimate that no silk-producing region in the world can replicate.
              </p>
              <p className="text-[#3D3D3D] text-sm md:text-[15px] leading-[1.9]">
                It is this combination — alluvial soil, high humidity, consistent warmth, and
                specific native flora — that explains why Muga silk exists only here. Scientists
                have tried to rear the Muga silkworm outside Assam. It does not survive.
                The valley is not a backdrop to the silk; it is the silk itself.
              </p>
            </div>

            {/* Right — stats */}
            <div className="flex flex-col gap-4 md:w-[52%] md:justify-center">
              {[
                { stat: "2,000 mm+", label: "Annual rainfall", note: "Among the highest of any silk-producing region on earth" },
                { stat: "24 – 32 °C", label: "Year-round temperature", note: "A stable warmth that silkworms and host plants require to thrive" },
                { stat: "80 – 90%", label: "Relative humidity", note: "The moist air that keeps silk filaments fine and unbroken" },
                { stat: "3 seasons", label: "Silk harvests per year", note: "Spring, autumn, and winter crops — each with distinct qualities" },
              ].map(({ stat, label, note }) => (
                <div key={label} className="flex items-start gap-5 bg-[#EDE8DF] rounded-xl p-4 md:p-5">
                  <div className="flex-shrink-0 w-28 md:w-32">
                    <span className="font-[family-name:var(--font-heading)] text-[#7A1B1B] text-xl md:text-2xl font-semibold tracking-tight">
                      {stat}
                    </span>
                  </div>
                  <div className="flex flex-col gap-0.5">
                    <span className="font-[family-name:var(--font-heading)] text-[#1C1C1C] text-[11px] tracking-[0.2em] uppercase">
                      {label}
                    </span>
                    <span className="text-[#5A5045] text-xs leading-relaxed">{note}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── 04 — The Silkworm ──────────────────────────────────────────────── */}
      <section className="px-4 sm:px-8 md:px-12 lg:px-16 xl:px-28 2xl:px-58 pb-8 md:pb-12">
        <div className="w-full rounded-2xl md:rounded-3xl bg-[#FFF3DE] overflow-hidden flex flex-col md:flex-row-reverse md:items-center md:py-16 lg:py-20 reveal visible">

          {/* Right — cocoon animation */}
          <div className="h-56 md:h-auto md:w-[44%] flex-shrink-0 flex items-center justify-center p-4 md:p-8">
            <CocoonSVG />
          </div>

          {/* Left — text */}
          <div className="flex flex-col gap-5 px-10 py-10 md:py-0 md:pl-16 lg:pl-24 md:pr-10">
            <p className="font-[family-name:var(--font-heading)] text-[#5A4035] text-[12px] tracking-[0.35em] uppercase">
              Chapter 04
            </p>
            <h2 className="font-[family-name:var(--font-heading)] text-[#1C1C1C] text-[28px] md:text-[36px] lg:text-[44px] font-light leading-tight tracking-tight uppercase">
              The <span className="text-[#7A1B1B] font-semibold">Silkworm</span>
            </h2>
            <div className="w-8 h-0.5 bg-[#7A1B1B]" />
            <p className="text-[#3D3D3D] text-sm md:text-[15px] leading-[1.9]">
              The silkworm&apos;s life is brief and purposeful. Over approximately 28 days, the
              larva hatches, feeds, moults four times, and finally spins a cocoon of
              continuous silk filament — sometimes as long as 1,500 metres in a single thread.
            </p>
            <p className="text-[#3D3D3D] text-sm md:text-[15px] leading-[1.9]">
              That single thread is the raw material for everything. The cocoon is carefully
              reeled by hand — a process that requires the worm to have spun tightly, which
              in turn depends entirely on the quality of the leaves it ate, the temperature
              it was kept in, and the humidity of the air around it. The valley provides all
              three without intervention.
            </p>

            {/* Journey steps */}
            <div className="flex flex-col gap-2 mt-2">
              {["Egg → Larva (7 days)", "Larva feeds & moults (21 days)", "Cocoon spinning (3 days)", "Reeling & spinning", "Dyeing or leaving natural", "Weaving on the loom"].map((step, i) => (
                <div key={step} className="flex items-center gap-3">
                  <span className="w-5 h-5 rounded-full bg-[#7A1B1B]/10 text-[#7A1B1B] font-[family-name:var(--font-heading)] text-[9px] flex items-center justify-center flex-shrink-0">
                    {i + 1}
                  </span>
                  <span className="text-[#3D3D3D] text-xs md:text-sm">{step}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── 05 — The Artisan ───────────────────────────────────────────────── */}
      <section className="px-4 sm:px-8 md:px-12 lg:px-16 xl:px-28 2xl:px-58 pb-8 md:pb-12">
        <div className="w-full rounded-2xl md:rounded-3xl bg-[#FFF3DE] overflow-hidden flex flex-col md:flex-row md:items-center md:py-16 lg:py-20 reveal visible">

          {/* Left — loom animation */}
          <div className="h-56 md:h-auto md:w-[44%] flex-shrink-0 flex items-center justify-center p-4 md:p-8">
            <LoomSVG />
          </div>

          {/* Right — text */}
          <div className="flex flex-col gap-5 px-10 py-10 md:py-0 md:pr-16 lg:pr-24">
            <p className="font-[family-name:var(--font-heading)] text-[#5A4035] text-[12px] tracking-[0.35em] uppercase">
              Chapter 05
            </p>
            <h2 className="font-[family-name:var(--font-heading)] text-[#1C1C1C] text-[28px] md:text-[36px] lg:text-[44px] font-light leading-tight tracking-tight uppercase">
              The <span className="text-[#7A1B1B] font-semibold">Artisan</span>
            </h2>
            <div className="w-8 h-0.5 bg-[#7A1B1B]" />
            <p className="text-[#3D3D3D] text-sm md:text-[15px] leading-[1.9]">
              The valley provides the raw material. The artisan gives it meaning. In
              Sualkuchi — Assam&apos;s weaving capital, sometimes called the &ldquo;Manchester
              of the East&rdquo; — nearly every household is a loom. Children grow up watching
              their mothers and grandmothers weave; patterns are taught not from books but
              from memory and hands.
            </p>
            <p className="text-[#3D3D3D] text-sm md:text-[15px] leading-[1.9]">
              At Juthika, we work directly with these weavers — not as suppliers, but as
              collaborators. Every piece in our collection is signed, in a sense, by the hands
              that made it. The valley begins the journey. The artisan completes it.
            </p>

            {/* Quote */}
            <blockquote className="border-l-2 border-[#7A1B1B] pl-4 mt-2">
              <p className="font-[family-name:var(--font-script)] text-[#5A4A38] text-lg md:text-xl leading-snug">
                &ldquo;When I weave, I am not working — I am remembering.&rdquo;
              </p>
              <cite className="font-[family-name:var(--font-heading)] text-[#9A8A78] text-[9px] tracking-[0.2em] uppercase not-italic mt-1 block">
                — Master Weaver, Sualkuchi
              </cite>
            </blockquote>
          </div>
        </div>
      </section>

      {/* ── Exit CTA ───────────────────────────────────────────────────────── */}
      <section className="px-4 sm:px-8 md:px-12 lg:px-16 xl:px-28 2xl:px-58 pb-12 md:pb-16">
        <div className="w-full rounded-2xl md:rounded-3xl bg-[#7A1B1B] px-8 sm:px-12 md:px-16 py-14 md:py-20 flex flex-col md:flex-row md:items-center md:justify-between gap-8 reveal visible">

          {/* Text */}
          <div className="flex flex-col gap-4 max-w-[520px]">
            <p className="font-[family-name:var(--font-heading)] text-white/50 text-[9px] tracking-[0.35em] uppercase">
              The journey is complete
            </p>
            <h2 className="font-[family-name:var(--font-heading)] text-white text-[28px] md:text-[36px] lg:text-[44px] font-light leading-tight tracking-tight">
              You&apos;ve followed the valley.<br />
              Now discover what it made.
            </h2>
            <p className="font-[family-name:var(--font-script)] text-white/70 text-lg md:text-xl">
              Every thread you hold carries this entire story within it.
            </p>
          </div>

          {/* CTA buttons */}
          <div className="flex flex-col sm:flex-row md:flex-col gap-3 flex-shrink-0">
            <Link
              href="/collection"
              className="flex items-center justify-center gap-2 bg-white text-[#7A1B1B] hover:bg-[#FFF3DE] font-[family-name:var(--font-heading)] text-[10px] tracking-[0.25em] uppercase px-8 py-4 rounded-xl transition-all duration-200 hover:scale-[1.02] active:scale-[0.97]"
            >
              View the Collection
              <ArrowRight size={13} />
            </Link>
            <Link
              href="/"
              className="flex items-center justify-center gap-2 border border-white/30 text-white hover:border-white/60 font-[family-name:var(--font-heading)] text-[10px] tracking-[0.25em] uppercase px-8 py-4 rounded-xl transition-all duration-200"
            >
              <ArrowLeft size={13} />
              Return Home
            </Link>
          </div>
        </div>
      </section>

      {/* ── Footer ─────────────────────────────────────────────────────────── */}
      <footer className="px-4 sm:px-8 md:px-12 lg:px-16 xl:px-28 2xl:px-58 py-8 border-t border-[#D0C5B0] flex flex-col sm:flex-row items-center justify-between gap-3">
        <span className="font-[family-name:var(--font-heading)] text-[10px] tracking-[0.25em] uppercase text-[#9A8A78]">
          © 2025 Juthika — Sualkuchi, Assam
        </span>
        <Link
          href="/collection"
          className="font-[family-name:var(--font-heading)] text-[10px] tracking-[0.2em] uppercase text-[#7A1B1B] hover:text-[#5C1212] transition-colors duration-200"
        >
          View the Collection →
        </Link>
      </footer>
    </div>
  )
}
