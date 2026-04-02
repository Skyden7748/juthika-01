'use client'

import { useEffect, useRef, useState } from 'react'
import { X, Send, CheckCircle } from 'lucide-react'

interface Props {
  open: boolean
  onClose: () => void
  productName?: string
}

type Status = 'idle' | 'sending' | 'success' | 'error'

export default function EnquireModal({ open, onClose, productName }: Props) {
  const closeRef = useRef<HTMLButtonElement>(null)
  const [name, setName]       = useState('')
  const [email, setEmail]     = useState('')
  const [phone, setPhone]     = useState('')
  const [message, setMessage] = useState('')
  const [status, setStatus]   = useState<Status>('idle')
  const [errorMsg, setErrorMsg] = useState('')

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
    return () => { document.body.style.overflow = '' }
  }, [open])

  useEffect(() => {
    if (open) closeRef.current?.focus()
    const handler = (e: KeyboardEvent) => { if (e.key === 'Escape') onClose() }
    document.addEventListener('keydown', handler)
    return () => document.removeEventListener('keydown', handler)
  }, [open, onClose])

  // Reset form when closed
  useEffect(() => {
    if (!open) {
      setTimeout(() => {
        setName(''); setEmail(''); setPhone(''); setMessage('')
        setStatus('idle'); setErrorMsg('')
      }, 300)
    }
  }, [open])

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    setStatus('sending')
    setErrorMsg('')

    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name, email, phone,
          message,
          productName: productName ?? 'N/A',
          enquiryType: `Product Enquiry — ${productName ?? 'General'}`,
        }),
      })
      const data = await res.json()
      if (!res.ok) { setStatus('error'); setErrorMsg(data.error ?? 'Something went wrong.'); return }
      setStatus('success')
    } catch {
      setStatus('error')
      setErrorMsg('Network error. Please try again.')
    }
  }

  return (
    <div
      aria-modal="true"
      role="dialog"
      aria-label="Enquire about this piece"
      className={`fixed inset-0 z-50 flex items-end sm:items-center justify-center p-0 sm:p-6
        transition-all duration-300 ease-out
        ${open ? 'pointer-events-auto' : 'pointer-events-none'}`}
    >
      {/* Backdrop */}
      <div
        className={`absolute inset-0 bg-[#1C1C1C]/65 backdrop-blur-sm transition-opacity duration-300
          ${open ? 'opacity-100' : 'opacity-0'}`}
        onClick={onClose}
      />

      {/* Modal card */}
      <div
        className={`relative w-full sm:max-w-lg bg-[#FAF7F2] sm:rounded-3xl rounded-t-3xl
          shadow-2xl overflow-hidden
          transition-all duration-300 ease-out
          ${open ? 'opacity-100 translate-y-0 scale-100' : 'opacity-0 translate-y-6 sm:translate-y-0 sm:scale-95'}`}
      >
        {/* Mobile drag handle */}
        <div className="absolute top-3 left-1/2 -translate-x-1/2 w-10 h-1 rounded-full bg-[#D0C5B0] sm:hidden" />

        {/* Top bar */}
        <div className="px-7 pt-8 pb-5 flex items-start justify-between">
          <div className="flex flex-col gap-1">
            <p className="text-[10px] tracking-[0.32em] uppercase text-[#8A8A8A] font-[family-name:var(--font-body)]">
              {productName ? `Enquire — ${productName}` : 'Get in touch'}
            </p>
            <h2 className="font-[family-name:var(--font-heading)] text-[26px] sm:text-[30px] font-light text-[#1C1C1C] leading-tight">
              Tell us what you love
            </h2>
            <p className="font-[family-name:var(--font-script)] text-[17px] text-[#7A1B1B] mt-0.5">
              Juthika by Momita
            </p>
          </div>

          <button
            ref={closeRef}
            onClick={onClose}
            aria-label="Close"
            className="mt-1 w-9 h-9 rounded-full border border-[#E0D8CC] flex items-center justify-center text-[#8A8A8A] hover:text-[#1C1C1C] hover:border-[#1C1C1C] transition-all duration-150 flex-shrink-0"
          >
            <X size={16} />
          </button>
        </div>

        <div className="mx-7 h-px bg-[#7A1B1B] opacity-20" />

        {/* Success state */}
        {status === 'success' ? (
          <div className="flex flex-col items-center gap-4 px-7 py-12 text-center">
            <CheckCircle size={44} className="text-[#7A1B1B]" strokeWidth={1.2} />
            <p className="font-[family-name:var(--font-heading)] text-xl text-[#1C1C1C] font-light">
              Enquiry sent!
            </p>
            <p className="font-[family-name:var(--font-body)] text-[13px] text-[#8A8A8A] leading-relaxed">
              Thank you, {name.split(' ')[0]}. We'll get back to you within 1–2 business days.
            </p>
            <button
              onClick={onClose}
              className="mt-2 px-6 py-2.5 rounded-full bg-[#7A1B1B] text-white text-[13px] tracking-widest uppercase font-[family-name:var(--font-body)] hover:bg-[#5C1212] transition-colors"
            >
              Close
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="px-7 pt-5 pb-7 flex flex-col gap-4">

            {/* Product — read only */}
            {productName && (
              <div className="flex flex-col gap-1">
                <label className="text-[10px] tracking-[0.22em] uppercase text-[#8A8A8A] font-[family-name:var(--font-body)]">
                  Product
                </label>
                <div className="px-4 py-2.5 rounded-xl bg-[#EDE8DF] text-[#4A4A4A] text-[14px] font-[family-name:var(--font-body)]">
                  {productName}
                </div>
              </div>
            )}

            {/* Name */}
            <div className="flex flex-col gap-1">
              <label className="text-[10px] tracking-[0.22em] uppercase text-[#8A8A8A] font-[family-name:var(--font-body)]">
                Your Name <span className="text-[#7A1B1B]">*</span>
              </label>
              <input
                type="text"
                required
                value={name}
                onChange={e => setName(e.target.value)}
                placeholder="Full name"
                className="px-4 py-2.5 rounded-xl border border-[#E0D8CC] bg-white text-[#1C1C1C] text-[14px] font-[family-name:var(--font-body)] placeholder:text-[#C0B8AC] focus:outline-none focus:border-[#7A1B1B] transition-colors"
              />
            </div>

            {/* Email */}
            <div className="flex flex-col gap-1">
              <label className="text-[10px] tracking-[0.22em] uppercase text-[#8A8A8A] font-[family-name:var(--font-body)]">
                Email <span className="text-[#7A1B1B]">*</span>
              </label>
              <input
                type="email"
                required
                value={email}
                onChange={e => setEmail(e.target.value)}
                placeholder="your@email.com"
                className="px-4 py-2.5 rounded-xl border border-[#E0D8CC] bg-white text-[#1C1C1C] text-[14px] font-[family-name:var(--font-body)] placeholder:text-[#C0B8AC] focus:outline-none focus:border-[#7A1B1B] transition-colors"
              />
            </div>

            {/* Phone */}
            <div className="flex flex-col gap-1">
              <label className="text-[10px] tracking-[0.22em] uppercase text-[#8A8A8A] font-[family-name:var(--font-body)]">
                Phone <span className="text-[#C0B8AC] normal-case tracking-normal">(optional)</span>
              </label>
              <input
                type="tel"
                value={phone}
                onChange={e => setPhone(e.target.value)}
                placeholder="+91 00000 00000"
                className="px-4 py-2.5 rounded-xl border border-[#E0D8CC] bg-white text-[#1C1C1C] text-[14px] font-[family-name:var(--font-body)] placeholder:text-[#C0B8AC] focus:outline-none focus:border-[#7A1B1B] transition-colors"
              />
            </div>

            {/* Message */}
            <div className="flex flex-col gap-1">
              <label className="text-[10px] tracking-[0.22em] uppercase text-[#8A8A8A] font-[family-name:var(--font-body)]">
                What draws you to this piece? <span className="text-[#7A1B1B]">*</span>
              </label>
              <textarea
                required
                value={message}
                onChange={e => setMessage(e.target.value)}
                rows={3}
                placeholder="Tell us what you love about it, sizing needs, customisation requests…"
                className="px-4 py-2.5 rounded-xl border border-[#E0D8CC] bg-white text-[#1C1C1C] text-[14px] font-[family-name:var(--font-body)] placeholder:text-[#C0B8AC] focus:outline-none focus:border-[#7A1B1B] transition-colors resize-none leading-relaxed"
              />
            </div>

            {errorMsg && (
              <p className="text-[12px] text-[#7A1B1B] font-[family-name:var(--font-body)]">{errorMsg}</p>
            )}

            <button
              type="submit"
              disabled={status === 'sending'}
              className="mt-1 flex items-center justify-center gap-2 w-full py-3 rounded-xl bg-[#7A1B1B] hover:bg-[#5C1212] text-white text-[13px] tracking-widest uppercase font-[family-name:var(--font-body)] transition-colors disabled:opacity-60"
            >
              {status === 'sending' ? (
                <span className="animate-pulse">Sending…</span>
              ) : (
                <><Send size={14} /> Send Enquiry</>
              )}
            </button>
          </form>
        )}
      </div>
    </div>
  )
}
