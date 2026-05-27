"use client"

import Image from "next/image"
import { motion } from "motion/react"
import { useState } from "react"
import { SectionLabel } from "./section-label"
import { cn } from "@/lib/utils"
import { product } from "@/lib/product"

const slides = [
  { src: "/images/herbuje.jpg", alt: "Reader holding the Natural Healing Handbook" },
  { src: "/images/herbsbook.jpg", alt: "The Natural Healing Handbook on the kitchen counter" },
]

const stamps = [
  { label: "Sleep through the night", icon: MoonIcon },
  { label: "Clearer thinking", icon: SparkleIcon },
  { label: "Steadier energy", icon: BoltIcon },
]

const promises = [
  "Clear, step-by-step remedies. No confusion.",
  "Exact combinations that work better than single herbs alone.",
  "Organized by sleep, digestion, joint pain and energy.",
  "Uses simple ingredients you already have in your kitchen.",
]

export function HeroSection() {
  const [active, setActive] = useState(0)
  return (
    <section className="relative bg-cream">
      <div className="mx-auto grid max-w-[1240px] grid-cols-1 gap-14 px-6 pt-10 pb-24 md:px-10 lg:grid-cols-[1.05fr_1fr] lg:gap-20 lg:pt-16">
        {/* LEFT: image stage */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
          className="relative"
        >
          <div className="relative aspect-[4/5] w-full overflow-hidden rounded-[28px] border border-ink/10 bg-paper">
            {slides.map((slide, i) => (
              <motion.div
                key={slide.src}
                initial={false}
                animate={{ opacity: i === active ? 1 : 0 }}
                transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
                className="absolute inset-0"
              >
                <Image
                  src={slide.src}
                  alt={slide.alt}
                  fill
                  priority={i === 0}
                  sizes="(min-width: 1024px) 600px, 100vw"
                  className="object-cover"
                />
              </motion.div>
            ))}

            {/* corner ribbon */}
            <div className="absolute top-6 left-6 flex items-center gap-2 rounded-full border border-ink/10 bg-paper px-3 py-1.5 text-[10.5px] tracking-[0.22em] text-ink/70 uppercase">
              <span className="size-1.5 rounded-full bg-clay" />
              Edition · 2026
            </div>

            {/* floating stamps */}
            <div className="absolute right-6 bottom-6 left-6 flex flex-wrap items-end justify-between gap-3">
              <div className="flex flex-wrap gap-2">
                {stamps.map((stamp, i) => (
                  <motion.div
                    key={stamp.label}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: 0.4 + i * 0.1 }}
                    className="flex items-center gap-1.5 rounded-full border border-ink/10 bg-paper px-3 py-1.5 text-[11px] font-medium text-ink"
                  >
                    <stamp.icon className="size-3 text-moss" />
                    {stamp.label}
                  </motion.div>
                ))}
              </div>
            </div>
          </div>

          {/* thumbnails */}
          <div className="mt-5 flex items-center gap-3">
            {slides.map((slide, i) => (
              <button
                key={slide.src}
                onClick={() => setActive(i)}
                aria-label={`Show image ${i + 1}`}
                className={cn(
                  "relative size-16 overflow-hidden rounded-xl border transition",
                  i === active ? "border-moss" : "border-ink/10 opacity-70 hover:opacity-100",
                )}
              >
                <Image src={slide.src} alt="" fill sizes="64px" className="object-cover" />
              </button>
            ))}
            <div className="ml-auto flex items-center gap-1.5 text-[11px] tracking-wider text-ink/55 uppercase">
              <span className="font-sans font-semibold tabular-nums">{String(active + 1).padStart(2, "0")}</span>
              <span className="font-sans font-semibold tabular-nums text-ink/35">/</span>
              <span className="font-sans font-semibold tabular-nums">{String(slides.length).padStart(2, "0")}</span>
            </div>
          </div>
        </motion.div>

        {/* RIGHT: editorial copy */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
          className="flex flex-col"
        >
          <SectionLabel number="01">The Handbook</SectionLabel>

          <div className="mt-4 flex flex-wrap items-center gap-x-5 gap-y-2 text-[12px] text-ink/70">
            <div className="flex items-center gap-1.5">
              <Stars />
              <span className="font-medium text-ink">4.8</span>
              <span className="text-ink/55">on Trustpilot</span>
            </div>
            <div className="h-3.5 w-px bg-ink/15" />
            <span className="tracking-wide uppercase">
              Trusted by <span className="text-ink">700,000+</span> readers
            </span>
          </div>

          <h1 className="mt-7 font-sans font-semibold text-[44px] leading-[1.02] tracking-[-0.035em] text-balance text-ink md:text-[58px]">
            The <em className="font-normal text-moss not-italic">$37 handbook</em> helping
            people over 50 sleep deeper, hurt less, and feel like{" "}
            <span>themselves</span> again.
          </h1>

          <p className="mt-7 max-w-[52ch] text-[15.5px] leading-[1.65] text-pretty text-ink/72">
            Most people reach for herbs one at a time and get faint, scattered results.
            This book teaches the small, precise combinations that change how your body
            actually responds, so the slow decline you've been quietly accepting begins to
            reverse.
          </p>

          <ul className="mt-9 space-y-3.5">
            {promises.map((line, i) => (
              <motion.li
                key={line}
                initial={{ opacity: 0, x: -8 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.5, delay: 0.5 + i * 0.08 }}
                className="flex items-start gap-3 text-[14.5px] leading-[1.55] text-ink/85"
              >
                <span className="mt-2 size-1.5 shrink-0 rounded-full bg-moss" />
                <span>{line}</span>
              </motion.li>
            ))}
          </ul>

          <div className="mt-10 flex flex-wrap items-center gap-4">
            <motion.a
              href={product.gumroadUrl}
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ y: -2 }}
              whileTap={{ y: 0 }}
              transition={{ duration: 0.2 }}
              className="group inline-flex items-center gap-3 rounded-full bg-moss-dark px-7 py-4 text-[13.5px] font-medium tracking-wide text-cream"
            >
              <span>Claim your copy · ${product.price}</span>
              <ArrowIcon className="size-3.5 transition-transform group-hover:translate-x-0.5" />
            </motion.a>
            <div className="flex items-center gap-2 text-[12px] text-ink/55">
              <span className="size-2 rounded-full bg-clay" />
              Ships in 3 to 5 days · spring print run
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}

function Stars() {
  return (
    <div className="flex items-center gap-0.5">
      {Array.from({ length: 5 }).map((_, i) => (
        <svg key={i} viewBox="0 0 12 12" className="size-3 fill-clay" aria-hidden>
          <path d="M6 .8 7.6 4.2l3.7.3-2.8 2.5.9 3.7L6 8.8 2.6 10.7l.9-3.7L.7 4.5l3.7-.3L6 .8Z" />
        </svg>
      ))}
    </div>
  )
}

function ArrowIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 16 16" fill="none" className={className} aria-hidden>
      <path
        d="M3 8h10m0 0L9 4m4 4-4 4"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  )
}

function MoonIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 16 16" fill="none" className={className} aria-hidden>
      <path
        d="M13 9.5A5.5 5.5 0 0 1 6.5 3a5.5 5.5 0 1 0 6.5 6.5Z"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinejoin="round"
      />
    </svg>
  )
}

function SparkleIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 16 16" fill="none" className={className} aria-hidden>
      <path
        d="M8 2v3m0 6v3M2 8h3m6 0h3M4.5 4.5l2 2m3 3 2 2m0-7-2 2m-3 3-2 2"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinecap="round"
      />
    </svg>
  )
}

function BoltIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 16 16" fill="none" className={className} aria-hidden>
      <path
        d="M9 2 3.5 9h4L7 14l5.5-7h-4L9 2Z"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinejoin="round"
      />
    </svg>
  )
}
