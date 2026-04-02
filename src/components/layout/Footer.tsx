import Link from 'next/link'

// ── Animated golden thread that travels across the top border ─────────────────
function ThreadLine() {
  return (
    <svg width="100%" height="3" aria-hidden="true" className="block">
      <line x1="0" y1="1.5" x2="100%" y2="1.5" stroke="#C4A882" strokeWidth="1" strokeDasharray="22% 78%" opacity="0">
        <animate
          attributeName="stroke-dashoffset"
          values="0%;-100%;-100%"
          keyTimes="0;0.78;1"
          dur="5s"
          repeatCount="indefinite"
          calcMode="linear"
        />
        <animate
          attributeName="opacity"
          values="0;0.55;0.55;0"
          keyTimes="0;0.04;0.74;1"
          dur="5s"
          repeatCount="indefinite"
        />
      </line>
    </svg>
  )
}

const NAV_LINKS = [
  { label: 'Home',            href: '/' },
  { label: 'About',           href: '/about' },
  { label: 'Our Journey',     href: '/journey' },
  { label: 'Forest to Fabric',href: '/forest-to-fabric' },
  { label: 'Contact',         href: '/contact' },
]

const COLLECTION_LINKS = [
  { label: 'Muga Silk',  href: '/muga' },
  { label: 'Eri Silk',   href: '/eri' },
  { label: 'Paat Silk',  href: '/paat' },
  { label: 'Shop All',   href: '/collection' },
]

export default function Footer() {
  return (
    <footer style={{ background: '#1A1010' }}>
      {/* Animated thread accent at the very top */}
      <ThreadLine />

      <div className="px-4 sm:px-8 md:px-12 lg:px-16 xl:px-28 2xl:px-58 pt-14 pb-10">

        {/* Three-column grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-[2fr_1fr_1fr] gap-10 lg:gap-16">

          {/* ── Brand column ── */}
          <div className="flex flex-col gap-5">
            {/* Logo */}
            <Link href="/" className="flex items-center gap-3 w-fit group">
              <div className="w-11 h-11 rounded-full border border-[#C4A882]/50 flex items-center justify-center group-hover:border-[#C4A882] transition-colors duration-200">
                <span className="font-[family-name:var(--font-heading)] text-lg font-semibold text-[#FAF7F2]">G</span>
              </div>
              <div className="flex flex-col leading-none gap-1">
                <span className="font-[family-name:var(--font-heading)] text-base font-semibold tracking-[0.15em] uppercase text-[#FAF7F2]">Juthika</span>
                <span className="text-[9px] tracking-[0.25em] uppercase text-[#8A7A78]">by Momita</span>
              </div>
            </Link>

            <p className="font-[family-name:var(--font-body)] text-[13px] leading-relaxed text-[#8A7A78] max-w-[260px]">
              Handwoven silk from the Brahmaputra Valley — celebrating centuries
              of Assamese craft, one thread at a time.
            </p>

            <div className="flex items-center gap-2 mt-1">
              <span className="text-[10px] tracking-[0.25em] uppercase text-[#5A4A48]">Muga</span>
              <span className="text-[#5A4A48]">·</span>
              <span className="text-[10px] tracking-[0.25em] uppercase text-[#5A4A48]">Eri</span>
              <span className="text-[#5A4A48]">·</span>
              <span className="text-[10px] tracking-[0.25em] uppercase text-[#5A4A48]">Paat</span>
            </div>
          </div>

          {/* ── Navigate column ── */}
          <div className="flex flex-col gap-4">
            <p className="text-[9px] tracking-[0.32em] uppercase text-[#5A4A48] mb-1">Navigate</p>
            {NAV_LINKS.map(({ label, href }) => (
              <Link
                key={href}
                href={href}
                className="font-[family-name:var(--font-heading)] text-[15px] font-light text-[#C4BAB0] hover:text-[#FAF7F2] transition-colors duration-150 w-fit"
              >
                {label}
              </Link>
            ))}
          </div>

          {/* ── Collections column ── */}
          <div className="flex flex-col gap-4">
            <p className="text-[9px] tracking-[0.32em] uppercase text-[#5A4A48] mb-1">Collections</p>
            {COLLECTION_LINKS.map(({ label, href }) => (
              <Link
                key={href}
                href={href}
                className="font-[family-name:var(--font-heading)] text-[15px] font-light text-[#C4BAB0] hover:text-[#FAF7F2] transition-colors duration-150 w-fit"
              >
                {label}
              </Link>
            ))}
          </div>
        </div>

        {/* ── Bottom bar ── */}
        <div className="mt-12 pt-6 border-t border-[#2E1E1E] flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="font-[family-name:var(--font-body)] text-[11px] text-[#5A4A48] tracking-widest">
            © 2024 JUTHIKA BY MOMITA — ALL RIGHTS RESERVED
          </p>
          <p className="font-[family-name:var(--font-body)] text-[11px] text-[#5A4A48] tracking-widest">
            HANDWOVEN IN ASSAM · INDIA
          </p>
        </div>
      </div>
    </footer>
  )
}
