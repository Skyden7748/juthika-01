'use client'

import Link from "next/link"
import { useState } from "react"
import { Menu, X } from "lucide-react"

const NAV_LINKS = ["Home", "About", "Bridal", "Shop", "Contact"]

const NAV_HREFS: Record<string, string> = {
  Home:    '/',
  About:   '/about',
  Bridal:  '/bridal',
  Shop:    '/collection',
  Contact: '/contact',
}

export default function NavBar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [visible, setVisible] = useState(false)

  function openMenu() {
    setMobileMenuOpen(true)
    requestAnimationFrame(() => requestAnimationFrame(() => setVisible(true)))
  }

  function closeMenu() {
    setVisible(false)
    setTimeout(() => setMobileMenuOpen(false), 350)
  }

  return (
    <header className="w-full px-5 sm:px-8 md:px-12 lg:px-16 xl:px-28 py-3 md:py-5 lg:py-7 flex items-center justify-between sticky top-0 z-50 anim-fade-down bg-[#EDE8DF]/90 backdrop-blur-sm">

      {/* Logo */}
      <Link href="/" className="flex items-center hover:opacity-80 transition-opacity duration-200">
        <div className="flex flex-col leading-none gap-0.5 items-center">
          <span className="font-[family-name:var(--font-heading)] text-lg sm:text-xl md:text-2xl lg:text-3xl font-bold tracking-[0.15em] uppercase text-[#1C1C1C]">
            Juthika
          </span>
          <span className="text-[9px] sm:text-[10px] tracking-[0.25em] uppercase text-[#4A4A4A]">
            by Momita
          </span>
        </div>
      </Link>

      {/* Desktop nav links */}
      <nav className="hidden md:flex items-center gap-5 lg:gap-10">
        {NAV_LINKS.map((item) => (
          <Link
            key={item}
            href={NAV_HREFS[item]}
            className={`font-[family-name:var(--font-heading)] text-base lg:text-xl font-medium tracking-wide ${
              item === 'Bridal'
                ? 'nav-bridal'
                : 'text-[#1C1C1C] hover:text-[#7A1B1B] transition-colors duration-150'
            }`}
          >
            {item}
          </Link>
        ))}
      </nav>

      {/* Mobile hamburger */}
      <button
        className="md:hidden p-1.5 text-[#1C1C1C]"
        onClick={openMenu}
        aria-label="Open menu"
      >
        <Menu size={22} />
      </button>

      {/* Mobile drawer — slides in from right */}
      {mobileMenuOpen && (
        <div
          className="fixed top-0 right-0 h-full w-3/5 max-w-xs z-[100] flex flex-col md:hidden"
          style={{
            backgroundColor: '#ede8df',
            backdropFilter: 'blur(20px)',
            WebkitBackdropFilter: 'blur(20px)',
            borderLeft: '1px solid rgba(28,28,28,0.1)',
            transform: visible ? 'translateX(0)' : 'translateX(100%)',
            transition: 'transform 0.35s cubic-bezier(0.4, 0, 0.2, 1)',
          }}
        >
          {/* Close button */}
          <div className="flex justify-end px-6 py-5">
            <button
              onClick={closeMenu}
              aria-label="Close menu"
              className="p-1.5 text-[#1C1C1C] hover:bg-[#1C1C1C]/10 rounded-md transition-colors"
            >
              <X size={20} />
            </button>
          </div>

          {/* Links */}
          <nav className="flex flex-col px-10 gap-1 bg-[#EDE8DF]">
            {NAV_LINKS.map((item, i) => (
              <Link
                key={item}
                href={NAV_HREFS[item]}
                className={`font-[family-name:var(--font-heading)] text-xl font-medium tracking-wide py-3 border-b border-[#1C1C1C]/08 ${
                  item === 'Bridal'
                    ? 'nav-bridal'
                    : 'text-[#1C1C1C] hover:text-[#7A1B1B] transition-colors'
                }`}
                style={{
                  opacity: visible ? 1 : 0,
                  transform: visible ? 'translateX(0)' : 'translateX(20px)',
                  transition: `opacity 0.3s ease ${80 + i * 55}ms, transform 0.3s ease ${80 + i * 55}ms`,
                }}
                onClick={closeMenu}
              >
                {item}
              </Link>
            ))}
          </nav>
        </div>
      )}
    </header>
    
  )
}
