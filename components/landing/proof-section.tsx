"use client"

import { motion } from "motion/react"
import { SectionLabel } from "./section-label"

const badges = [
  {
    headline: "700,000+",
    label: "Readers worldwide",
    detail: "Quietly passed between neighbors, kitchens and nightstands since 2019.",
    icon: ReaderIcon,
  },
  {
    headline: "4.8 / 5",
    label: "Trustpilot rating",
    detail: "From 12,400+ verified reviews. Most arrive within three weeks of opening it.",
    icon: StarIcon,
  },
  {
    headline: "60 nights",
    label: "Feel-the-difference guarantee",
    detail: "Don't sleep deeper, don't ache less, don't think clearer? Send it back, no questions.",
    icon: SealIcon,
  },
]

export function ProofSection() {
  return (
    <section className="relative bg-paper">
      <div className="mx-auto max-w-[1240px] px-6 py-24 md:px-10">
        <div className="flex flex-col items-center text-center">
          <SectionLabel number="06">The proof</SectionLabel>
          <h2 className="mt-5 max-w-[20ch] font-sans font-semibold text-[40px] leading-[1.05] tracking-[-0.032em] text-balance text-ink md:text-[52px]">
            It works. And the receipts are{" "}
            <span className="text-moss">public</span>.
          </h2>
        </div>

        <div className="mt-16 grid grid-cols-1 gap-px overflow-hidden rounded-[24px] border border-ink/10 bg-ink/10 md:grid-cols-3">
          {badges.map((b, i) => (
            <motion.div
              key={b.headline}
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.6, delay: i * 0.08 }}
              className="flex flex-col items-start gap-5 bg-cream p-8 md:p-10"
            >
              <span className="flex size-12 items-center justify-center rounded-full border border-moss/25 text-moss-dark">
                <b.icon className="size-5" />
              </span>
              <div>
                <div className="font-sans font-semibold text-[40px] leading-none tracking-[-0.032em] text-ink">
                  {b.headline}
                </div>
                <div className="mt-2 text-[10.5px] tracking-[0.22em] text-ink/55 uppercase">
                  {b.label}
                </div>
              </div>
              <p className="text-[13.5px] leading-[1.6] text-ink/65">{b.detail}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

function ReaderIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden>
      <path d="M4 6h6c1.7 0 3 1.3 3 3v10c0-1.7-1.3-3-3-3H4V6Z" stroke="currentColor" strokeWidth="1.4" strokeLinejoin="round" />
      <path d="M20 6h-6c-1.7 0-3 1.3-3 3v10c0-1.7 1.3-3 3-3h6V6Z" stroke="currentColor" strokeWidth="1.4" strokeLinejoin="round" />
    </svg>
  )
}
function StarIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden>
      <path d="M12 3 14.6 9l6.4.5-4.9 4.3 1.6 6.2L12 16.8 6.3 20l1.6-6.2L3 9.5 9.4 9 12 3Z" stroke="currentColor" strokeWidth="1.4" strokeLinejoin="round" />
    </svg>
  )
}
function SealIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden>
      <path d="M12 2.5 14 4.4l2.7-.6.9 2.6 2.6.9-.6 2.7 1.9 2-1.9 2 .6 2.7-2.6.9-.9 2.6-2.7-.6L12 21.5 10 19.6l-2.7.6-.9-2.6-2.6-.9.6-2.7-1.9-2 1.9-2-.6-2.7 2.6-.9.9-2.6 2.7.6L12 2.5Z" stroke="currentColor" strokeWidth="1.4" strokeLinejoin="round" />
      <path d="m8.5 12 2.5 2.5L15.5 10" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}
