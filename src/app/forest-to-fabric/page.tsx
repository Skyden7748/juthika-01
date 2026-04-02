'use client'

import Image from "next/image"
import Link from "next/link"
import NavBar from "@/components/layout/NavBar"
import { ArrowLeft } from "lucide-react"

// ── SVG: Animated forest / leaves ────────────────────────────────────────────
function ForestSVG() {
  return (
    <svg viewBox="0 0 400 260" xmlns="http://www.w3.org/2000/svg" className="w-full h-full" aria-hidden="true">
      {/* ground */}
      <ellipse cx="200" cy="240" rx="180" ry="12" fill="#5A4035" opacity="0.07" />
      {/* trunk 1 */}
      <rect x="193" y="160" width="14" height="80" rx="4" fill="#7A5035" opacity="0.35" />
      {/* trunk 2 */}
      <rect x="118" y="178" width="10" height="62" rx="3" fill="#7A5035" opacity="0.25" />
      {/* trunk 3 */}
      <rect x="272" y="185" width="9" height="55" rx="3" fill="#7A5035" opacity="0.22" />
      {/* canopy 1 — large tree */}
      <ellipse cx="200" cy="118" rx="68" ry="60" fill="#5A7A35" opacity="0.18">
        <animate attributeName="ry" values="60;64;60" dur="5s" repeatCount="indefinite" />
      </ellipse>
      <ellipse cx="200" cy="105" rx="52" ry="48" fill="#4A6A28" opacity="0.22">
        <animate attributeName="ry" values="48;52;48" dur="5s" repeatCount="indefinite" />
      </ellipse>
      {/* canopy 2 — left */}
      <ellipse cx="126" cy="140" rx="44" ry="40" fill="#5A7A35" opacity="0.14">
        <animate attributeName="ry" values="40;44;40" dur="6.5s" repeatCount="indefinite" />
      </ellipse>
      {/* canopy 3 — right */}
      <ellipse cx="278" cy="148" rx="38" ry="34" fill="#4A6A28" opacity="0.14">
        <animate attributeName="ry" values="34;38;34" dur="7s" repeatCount="indefinite" />
      </ellipse>
      {/* falling leaf 1 */}
      <ellipse cx="155" cy="50" rx="5" ry="8" fill="#6A8A40" opacity="0" transform="rotate(-20,155,50)">
        <animateMotion path="M0,0 Q 12,30 -5,60 Q 8,90 0,120" dur="8s" repeatCount="indefinite" />
        <animate attributeName="opacity" values="0;0.5;0.5;0" keyTimes="0;0.15;0.8;1" dur="8s" repeatCount="indefinite" />
      </ellipse>
      {/* falling leaf 2 */}
      <ellipse cx="260" cy="30" rx="4" ry="7" fill="#7A9A50" opacity="0" transform="rotate(15,260,30)">
        <animateMotion path="M0,0 Q -10,40 5,80 Q -8,110 0,140" dur="11s" repeatCount="indefinite" />
        <animate attributeName="opacity" values="0;0.45;0.45;0" keyTimes="0;0.12;0.82;1" dur="11s" repeatCount="indefinite" />
      </ellipse>
      {/* falling leaf 3 */}
      <ellipse cx="220" cy="20" rx="4" ry="6" fill="#5A7A35" opacity="0" transform="rotate(5,220,20)">
        <animateMotion path="M0,0 Q 8,25 -4,55 Q 6,85 -2,115" dur="13s" begin="3s" repeatCount="indefinite" />
        <animate attributeName="opacity" values="0;0.4;0.4;0" keyTimes="0;0.1;0.85;1" dur="13s" begin="3s" repeatCount="indefinite" />
      </ellipse>
      <text x="200" y="258" textAnchor="middle" fontFamily="Georgia, serif" fontSize="7.5" fill="#9A8A78" letterSpacing="3.5" opacity="0.55">ASSAM · FORESTS</text>
    </svg>
  )
}

// ── SVG: Silkworm on leaf ─────────────────────────────────────────────────────
function SilkwormSVG() {
  return (
    <svg viewBox="0 0 400 260" xmlns="http://www.w3.org/2000/svg" className="w-full h-full" aria-hidden="true">
      {/* leaf shape */}
      <path d="M200,60 Q270,90 290,160 Q260,200 200,210 Q140,200 110,160 Q130,90 200,60Z" fill="#6A8A40" opacity="0.12">
        <animate attributeName="opacity" values="0.12;0.18;0.12" dur="4s" repeatCount="indefinite" />
      </path>
      {/* leaf vein */}
      <path d="M200,65 Q202,130 200,208" stroke="#5A7A30" strokeWidth="0.8" fill="none" opacity="0.3" />
      <path d="M200,100 Q230,118 258,125" stroke="#5A7A30" strokeWidth="0.6" fill="none" opacity="0.22" />
      <path d="M200,130 Q228,140 250,150" stroke="#5A7A30" strokeWidth="0.6" fill="none" opacity="0.2" />
      <path d="M200,100 Q170,118 142,125" stroke="#5A7A30" strokeWidth="0.6" fill="none" opacity="0.22" />
      {/* silkworm body segments */}
      {[0,1,2,3,4,5].map((i) => (
        <ellipse key={i} cx={155 + i * 16} cy={148} rx="9" ry="7" fill="#C4A882" opacity="0.75">
          <animate attributeName="ry" values="7;8;7" dur={`${2 + i * 0.3}s`} repeatCount="indefinite" />
        </ellipse>
      ))}
      {/* head */}
      <circle cx="152" cy="148" r="10" fill="#B89A60" opacity="0.8">
        <animate attributeName="r" values="10;11;10" dur="2s" repeatCount="indefinite" />
      </circle>
      {/* eyes */}
      <circle cx="148" cy="145" r="2" fill="#5A4035" opacity="0.8" />
      <circle cx="156" cy="145" r="2" fill="#5A4035" opacity="0.8" />
      <text x="200" y="245" textAnchor="middle" fontFamily="Georgia, serif" fontSize="7.5" fill="#9A8A78" letterSpacing="3.5" opacity="0.55">SILKWORM · REARING</text>
    </svg>
  )
}

// ── SVG: Cocoon cluster ───────────────────────────────────────────────────────
function CocoonClusterSVG() {
  const perim = 496
  return (
    <svg viewBox="0 0 400 260" xmlns="http://www.w3.org/2000/svg" className="w-full h-full" aria-hidden="true">
      {/* back cocoons */}
      <ellipse cx="155" cy="142" rx="52" ry="34" stroke="#C4A882" strokeWidth="1.2" fill="#FFF3DE" opacity="0.5" />
      <ellipse cx="245" cy="138" rx="48" ry="32" stroke="#C4A882" strokeWidth="1.2" fill="#FFF3DE" opacity="0.5" />
      {/* main cocoon — draws itself */}
      <ellipse cx="200" cy="130" rx="62" ry="40" fill="#EDE8DF" opacity="0.6" />
      <ellipse cx="200" cy="130" rx="62" ry="40" stroke="#7A5035" strokeWidth="1.6" fill="none"
        strokeDasharray="400" strokeDashoffset="400">
        <animate attributeName="strokeDashoffset" values="400;0;0;400" keyTimes="0;0.4;0.8;1" dur="6s" repeatCount="indefinite" />
      </ellipse>
      {/* inner wrap lines */}
      <ellipse cx="200" cy="130" rx="44" ry="28" stroke="#C4A882" strokeWidth="0.8" fill="none" opacity="0">
        <animate attributeName="opacity" values="0;0;0.35;0.35;0" keyTimes="0;0.35;0.45;0.8;1" dur="6s" repeatCount="indefinite" />
      </ellipse>
      {/* silk thread hanging */}
      <line x1="200" y1="170" x2="200" y2="170" stroke="#C4A882" strokeWidth="1.2" opacity="0">
        <animate attributeName="y2" values="170;170;225;225;170" keyTimes="0;0.55;0.7;0.85;1" dur="6s" repeatCount="indefinite" />
        <animate attributeName="opacity" values="0;0;0.7;0.7;0" keyTimes="0;0.54;0.56;0.84;1" dur="6s" repeatCount="indefinite" />
      </line>
      {/* gold glow */}
      <ellipse cx="200" cy="130" rx="80" ry="56" fill="#C4A882" opacity="0.05">
        <animate attributeName="opacity" values="0.05;0.12;0.05" dur="3s" repeatCount="indefinite" />
      </ellipse>
      <text x="200" y="252" textAnchor="middle" fontFamily="Georgia, serif" fontSize="7.5" fill="#9A8A78" letterSpacing="3.5" opacity="0.55">COCOON · HARVEST</text>
    </svg>
  )
}

// ── SVG: Thread reel / degumming ──────────────────────────────────────────────
function ReelSVG() {
  const spokes = [0, 45, 90, 135, 180, 225, 270, 315]
  return (
    <svg viewBox="0 0 400 260" xmlns="http://www.w3.org/2000/svg" className="w-full h-full" aria-hidden="true">
      {/* steam / water bubbles — degumming visual */}
      {[150, 175, 200, 225, 250].map((x, i) => (
        <circle key={`b${i}`} cx={x} cy={220} r={2.5 + (i % 3)} fill="#A8C8C8" opacity="0">
          <animate attributeName="cy" values="220;185;185" keyTimes="0;0.65;1" dur={`${2.2 + i * 0.5}s`} begin={`${i * 0.4}s`} repeatCount="indefinite" />
          <animate attributeName="opacity" values="0;0.45;0" keyTimes="0;0.5;1" dur={`${2.2 + i * 0.5}s`} begin={`${i * 0.4}s`} repeatCount="indefinite" />
        </circle>
      ))}
      {/* spinning reel — whole group rotates */}
      <g>
        <animateTransform attributeName="transform" type="rotate" from="0 200 118" to="360 200 118" dur="5s" repeatCount="indefinite" />
        {/* outer rim */}
        <circle cx="200" cy="118" r="74" stroke="#C4A882" strokeWidth="2" fill="none" opacity="0.55" />
        {/* inner rim */}
        <circle cx="200" cy="118" r="52" stroke="#B89A60" strokeWidth="1.2" fill="none" opacity="0.35" />
        {/* spokes */}
        {spokes.map((angle) => {
          const rad = (angle * Math.PI) / 180
          return (
            <line key={angle}
              x1={200 + 18 * Math.cos(rad)} y1={118 + 18 * Math.sin(rad)}
              x2={200 + 72 * Math.cos(rad)} y2={118 + 72 * Math.sin(rad)}
              stroke="#C4A882" strokeWidth="1.1" opacity="0.5"
            />
          )
        })}
        {/* hub ring */}
        <circle cx="200" cy="118" r="18" stroke="#7A5035" strokeWidth="1.6" fill="#EDE8DF" opacity="0.75" />
      </g>
      {/* centre pin (static) */}
      <circle cx="200" cy="118" r="7" fill="#7A5035" opacity="0.55" />
      {/* thread pulled off reel — animated dashes flowing right */}
      <path d="M274,118 Q310,90 350,100 Q375,108 390,118" stroke="#C4A882" strokeWidth="2" fill="none" opacity="0.75" strokeDasharray="7 5">
        <animate attributeName="strokeDashoffset" values="0;-48" dur="1.8s" repeatCount="indefinite" />
      </path>
      {/* second thread loop — reinforces motion */}
      <path d="M272,125 Q305,145 340,138 Q368,132 385,125" stroke="#B89A60" strokeWidth="1.2" fill="none" opacity="0.45" strokeDasharray="5 6">
        <animate attributeName="strokeDashoffset" values="0;-44" dur="2.4s" repeatCount="indefinite" />
      </path>
      <text x="200" y="254" textAnchor="middle" fontFamily="Georgia, serif" fontSize="7.5" fill="#9A8A78" letterSpacing="3.5" opacity="0.55">DEGUMMING · REELING</text>
    </svg>
  )
}

// ── SVG: Loom / weave grid ────────────────────────────────────────────────────
function LoomSVG() {
  const warps = Array.from({ length: 11 }, (_, i) => 110 + i * 18)
  const wefts = Array.from({ length: 9 }, (_, i) => 70 + i * 16)
  return (
    <svg viewBox="0 0 400 260" xmlns="http://www.w3.org/2000/svg" className="w-full h-full" aria-hidden="true">
      {/* loom frame */}
      <rect x="100" y="55" width="200" height="155" rx="4" stroke="#7A5035" strokeWidth="1.4" fill="none" opacity="0.2" />
      {/* warp threads — vertical */}
      {warps.map((x, i) => (
        <line key={`w${i}`} x1={x} y1="60" x2={x} y2="205" stroke="#C4A882" strokeWidth="0.8" opacity="0.35" />
      ))}
      {/* weft threads — horizontal, animate drawing in */}
      {wefts.map((y, i) => (
        <line key={`wf${i}`} x1="110" y1={y} x2="110" y2={y} stroke="#7A5035" strokeWidth="1.1" opacity="0.55">
          <animate attributeName="x2" values="110;300;300;110" keyTimes={`0;${0.1 + i * 0.08};${0.7};1`} dur="5s" repeatCount="indefinite" />
        </line>
      ))}
      {/* weave node dots */}
      {warps.filter((_, i) => i % 2 === 0).map((x, wi) =>
        wefts.filter((_, j) => j % 2 === 0).map((y, wj) => (
          <circle key={`n${wi}${wj}`} cx={x} cy={y} r="2" fill="#B89A60" opacity="0.3" />
        ))
      )}
      <text x="200" y="250" textAnchor="middle" fontFamily="Georgia, serif" fontSize="7.5" fill="#9A8A78" letterSpacing="3.5" opacity="0.55">LOOM · WEAVING</text>
    </svg>
  )
}

// ── SVG: Natural dye swirls ───────────────────────────────────────────────────
function DyeSVG() {
  return (
    <svg viewBox="0 0 400 260" xmlns="http://www.w3.org/2000/svg" className="w-full h-full" aria-hidden="true">
      {/* dye vessel */}
      <path d="M145,195 Q140,120 200,110 Q260,120 255,195Z" fill="#7A1B1B" opacity="0.08" />
      <path d="M148,195 Q143,122 200,113 Q257,122 252,195" stroke="#7A5035" strokeWidth="1.2" fill="none" opacity="0.25" />
      {/* swirling colour */}
      {[0,1,2].map((i) => (
        <ellipse key={i} cx="200" cy={155 + i * 8} rx={35 - i * 8} ry={8 - i * 2} fill="none"
          stroke={i === 0 ? "#7A1B1B" : i === 1 ? "#C4A882" : "#B89A60"} strokeWidth="1.2" opacity="0.4">
          <animateTransform attributeName="transform" type="rotate"
            from={`0 200 ${155 + i * 8}`} to={`${i % 2 === 0 ? 360 : -360} 200 ${155 + i * 8}`}
            dur={`${4 + i * 2}s`} repeatCount="indefinite" />
        </ellipse>
      ))}
      {/* dye drops */}
      {[170, 215, 235].map((x, i) => (
        <circle key={i} cx={x} cy={90} r={3 + i} fill={i === 0 ? "#7A1B1B" : "#C4A882"} opacity="0">
          <animate attributeName="cy" values="90;155;155" keyTimes="0;0.5;1" dur={`${3 + i}s`} repeatCount="indefinite" />
          <animate attributeName="opacity" values="0;0.6;0" dur={`${3 + i}s`} repeatCount="indefinite" />
        </circle>
      ))}
      <text x="200" y="248" textAnchor="middle" fontFamily="Georgia, serif" fontSize="7.5" fill="#9A8A78" letterSpacing="3.5" opacity="0.55">NATURAL · DYEING</text>
    </svg>
  )
}

// ── Step data ─────────────────────────────────────────────────────────────────
const steps = [
  {
    number: "01",
    label: "The Forest",
    title: "Rooted in Assam's Ancient Groves",
    body: [
      "The journey begins deep within the forests of Assam, where Som and Soalu trees grow in rich abundance along the Brahmaputra valley. These trees are the exclusive diet of the Muga silkworm — a creature found nowhere else on earth.",
      "Eri silkworms, meanwhile, feed on castor and kesseru leaves cultivated in village groves. Every thread Juthika weaves begins here, in a living ecosystem that has sustained generations of Assamese weavers.",
    ],
    note: "The forests are maintained using centuries-old agroforestry methods — no deforestation, no monoculture.",
    svg: <ForestSVG />,
  },
  {
    number: "02",
    label: "Silkworm Rearing",
    title: "Nurturing Life, Stitch by Stitch",
    body: [
      "Under Team Juthika's careful watch, silkworm eggs are hatched in controlled conditions and transferred onto fresh leaves. Muga silkworms are semi-wild — reared on living trees in the open air, requiring daily monitoring across several weeks.",
      "Eri silkworms are housed indoors, their trays replenished with leaves twice daily. Each larva is a living loom, spinning up to 1,500 metres of continuous filament within its cocoon.",
    ],
    note: "Both Muga and Eri rearing is 100% chemical-free — the health of the silkworm directly determines the lustre of the final silk.",
    svg: <SilkwormSVG />,
  },
  {
    number: "03",
    label: "Cocoon Harvest",
    title: "Gathering the Golden Thread",
    body: [
      "When the silkworm completes its metamorphosis, it encases itself in a cocoon of raw silk. Muga cocoons are prized for their natural golden hue — a colour that deepens with every wash, unique among all silk varieties in the world.",
      "Eri cocoons, in contrast, are open-ended and harvested after the moth emerges, making Eri the world's only truly ahimsa (non-violent) silk. Juthika sources both varieties directly from artisan families we have partnered with since founding.",
    ],
    note: "Muga silk holds a Geographical Indication (GI) tag — it can only be produced in Assam.",
    svg: <CocoonClusterSVG />,
  },
  {
    number: "04",
    label: "Degumming & Reeling",
    title: "Drawing the Living Filament",
    body: [
      "Cocoons are softened in warm water to loosen the sericin (gum) binding the filaments. Skilled hands then locate the thread end — a single unbroken strand — and guide it onto a reeling frame.",
      "Multiple filaments are twisted together to form a single yarn. This process demands patience; a skilled reeler manages dozens of cocoons simultaneously to maintain even tension and consistent thickness across the entire length of yarn.",
    ],
    note: "Eri silk, being a spun rather than reeled silk, is processed differently — the broken filaments are carded and spun like wool, giving the fabric its characteristic soft, matte drape.",
    svg: <ReelSVG />,
  },
  {
    number: "05",
    label: "Natural Dyeing",
    title: "Colour Born from the Earth",
    body: [
      "Juthika uses only natural dyes — derived from bark, roots, berries, and minerals sourced from across India's northeast. The dyeing process is an art in itself: mordants such as alum, iron, and myrobalan are used to fix colour and achieve depth of tone.",
      "Natural dyes produce colours that are never flat — each skein carries subtle variation, evidence that it was made by hand rather than machine. Our colour palette is intentionally drawn from the Assamese landscape: tea brown, turmeric gold, indigo, and lac red.",
    ],
    note: "No synthetic dyes or chemical fixatives are used at any stage — our fabrics are safe for sensitive skin.",
    svg: <DyeSVG />,
  },
  {
    number: "06",
    label: "Weaving",
    title: "The Loom as Legacy",
    body: [
      "The dyed yarn is wound onto bobbins and dressed onto traditional pit looms and frame looms operated by master weavers. Many of our weavers are third or fourth generation craftspeople who have learned the rhythms of the loom from childhood.",
      "Each piece takes between one day and several weeks to complete depending on the complexity of the motif. Assamese textile traditions — mekhela sadors, gamosas, and stoles — carry a symbolic vocabulary of animals, flowers, and geometric forms that our weavers keep alive through every shuttle pass.",
    ],
    note: "Juthika pays weavers above the government-mandated craft rate. Buying Juthika directly supports artisan livelihoods.",
    svg: <LoomSVG />,
  },
]

// ── Main page ─────────────────────────────────────────────────────────────────
export default function ForestToFabricPage() {
  return (
    <div className="min-h-screen bg-[#EDE8DF]">
      <NavBar />

      {/* ── Hero ───────────────────────────────────────────────────────── */}
      <section className="pt-32 pb-10 md:pb-14 px-4 sm:px-8 md:px-12 lg:px-16 xl:px-28 2xl:px-58">
        <div className="flex flex-col md:flex-row md:items-center gap-10 md:gap-12 lg:gap-16">

          {/* Left — text */}
          <div className="flex-1 min-w-0">
            <Link
              href="/"
              className="inline-flex items-center gap-2 text-[#5A5045] hover:text-[#7A1B1B] font-[family-name:var(--font-heading)] text-sm tracking-widest uppercase transition-colors duration-200 mb-10"
            >
              <ArrowLeft size={14} />
              Back
            </Link>

            <p className="font-[family-name:var(--font-heading)] text-[#9A8A78] text-sm md:text-base tracking-[0.3em] uppercase mb-5">
              The Juthika Process
            </p>

            <h1 className="font-[family-name:var(--font-heading)] font-light text-[#1C1C1C] text-[48px] sm:text-[60px] md:text-[68px] lg:text-[84px] leading-[1.0] tracking-tight mb-7">
              From Forest<br />
              <span className="italic text-[#7A1B1B]">to Fabric</span>
            </h1>

            <div className="w-20 h-px bg-[#7A1B1B] mb-7 opacity-40" />

            <p className="font-[family-name:var(--font-heading)] text-[17px] md:text-[19px] lg:text-[22px] text-[#5A5045] leading-relaxed max-w-lg">
              Every Juthika piece carries an unbroken chain of care — from the forests of Assam to the hands of master weavers to yours. This is that story, told in six chapters.
            </p>
          </div>

          {/* Right — illustration */}
          <div className="w-full md:w-[46%] lg:w-[48%] shrink-0 relative rounded-2xl md:rounded-3xl overflow-hidden bg-[#FFF3DE] min-h-[320px] md:min-h-[500px] lg:min-h-[580px]">
            <Image
              src="/images/section4-illustration.png"
              alt="From Forest to Fabric — Juthika silk journey"
              fill
              className="object-contain object-center p-4 md:p-6"
              priority
            />
          </div>

        </div>
      </section>

      {/* ── Pull-quote banner ──────────────────────────────────────────── */}
      <section className="px-4 sm:px-8 md:px-12 lg:px-16 xl:px-28 2xl:px-58 pb-16">
        <div className="bg-[#1C1C1C] rounded-2xl md:rounded-3xl px-8 md:px-16 lg:px-24 py-12 md:py-16">
          <p className="font-[family-name:var(--font-script)] text-[#C4A882] text-3xl md:text-4xl lg:text-5xl leading-relaxed text-center">
            &ldquo;Silk is not made. It is grown, coaxed, and coaxed again.&rdquo;
          </p>
          <p className="mt-6 text-center font-[family-name:var(--font-heading)] text-[#9A8A78] text-sm tracking-[0.25em] uppercase">
            — Assamese weaving proverb
          </p>
        </div>
      </section>

      {/* ── Process steps ─────────────────────────────────────────────── */}
      <section className="px-4 sm:px-8 md:px-12 lg:px-16 xl:px-28 2xl:px-58 pb-6">
        <div className="flex flex-col gap-6 md:gap-8">
          {steps.map((step, idx) => {
            const isEven = idx % 2 === 0
            return (
              <div
                key={step.number}
                className="bg-[#FFF3DE] rounded-2xl md:rounded-3xl overflow-hidden flex flex-col md:flex-row md:items-center min-h-[480px] md:min-h-[560px]"
              >
                {/* SVG illustration — swaps side on even/odd, 35% bigger panel */}
                <div
                  className={`w-full md:w-[54%] shrink-0 relative bg-[#EDE8DF] flex items-center justify-center p-4 md:p-8 min-h-[340px] md:min-h-full ${
                    isEven ? "md:order-first" : "md:order-last"
                  }`}
                >
                  <div className="relative w-full max-w-[540px] aspect-[400/280]">
                    {step.svg}
                  </div>
                </div>

                {/* Text */}
                <div className="flex flex-col gap-5 px-8 md:px-10 lg:px-14 py-10 md:py-12 flex-1">
                  {/* chapter label — top, same pattern as journey page */}
                  <p className="font-[family-name:var(--font-heading)] text-[#5A4035] text-[12px] tracking-[0.35em] uppercase">
                    Chapter {step.number}
                  </p>

                  {/* title */}
                  <h2 className="font-[family-name:var(--font-heading)] font-light text-[#1C1C1C] text-[28px] md:text-[32px] lg:text-[38px] leading-[1.15] tracking-tight uppercase">
                    {step.title}
                  </h2>

                  {/* rule */}
                  <div className="w-8 h-0.5 bg-[#7A1B1B]" />

                  {/* body paragraphs */}
                  <div className="flex flex-col gap-4 max-w-[560px]">
                    {step.body.map((para, pi) => (
                      <p key={pi} className="font-[family-name:var(--font-body)] text-[15px] md:text-[16px] text-[#5A5045] leading-[1.75]">
                        {para}
                      </p>
                    ))}
                  </div>

                  {/* callout note */}
                  <div className="flex gap-3 items-start max-w-[520px] border-l-2 border-[#7A1B1B] border-opacity-40 pl-4 mt-2">
                    <p className="font-[family-name:var(--font-heading)] text-[13px] md:text-[14px] text-[#7A1B1B] leading-relaxed italic">
                      {step.note}
                    </p>
                  </div>
                </div>
              </div>
            )
          })}
        </div>
      </section>

      {/* ── Closing CTA ───────────────────────────────────────────────── */}
      <section className="px-4 sm:px-8 md:px-12 lg:px-16 xl:px-28 2xl:px-58 py-16 md:py-24">
        <div className="bg-[#7A1B1B] rounded-2xl md:rounded-3xl px-8 md:px-16 lg:px-24 py-14 md:py-20 flex flex-col md:flex-row md:items-center md:justify-between gap-10">
          <div className="max-w-xl">
            <p className="font-[family-name:var(--font-heading)] text-[#C4A882] text-sm tracking-[0.3em] uppercase mb-4">
              The Result
            </p>
            <h2 className="font-[family-name:var(--font-heading)] font-light text-white text-[32px] md:text-[42px] lg:text-[52px] leading-[1.15] tracking-tight">
              Silk that carries<br />
              <span className="italic">a living story</span>
            </h2>
            <p className="mt-5 font-[family-name:var(--font-body)] text-[#EDE8DF] text-[15px] md:text-[16px] leading-[1.75] opacity-85">
              When you wear Juthika, you carry the forests of Assam, the hands of artisan families, and six chapters of quiet mastery. No two pieces are identical. That is not a flaw — it is the point.
            </p>
          </div>
          <div className="flex flex-col gap-4 shrink-0">
            <Link
              href="/collection"
              className="inline-block bg-[#EDE8DF] hover:bg-white text-[#7A1B1B] font-[family-name:var(--font-heading)] text-sm tracking-widest uppercase px-10 py-4 rounded-lg transition-all duration-200 hover:scale-[1.02] active:scale-[0.97] text-center"
            >
              Shop the Collection
            </Link>
            <Link
              href="/journey"
              className="inline-block border border-[#C4A882] border-opacity-50 hover:border-opacity-100 text-[#C4A882] hover:text-white font-[family-name:var(--font-heading)] text-sm tracking-widest uppercase px-10 py-4 rounded-lg transition-all duration-200 hover:scale-[1.02] active:scale-[0.97] text-center"
            >
              Our Journey
            </Link>
          </div>
        </div>
      </section>

      {/* ── Footer spacer ─────────────────────────────────────────────── */}
      <div className="h-12" />
    </div>
  )
}
