"use client"

import { motion, AnimatePresence } from "motion/react"
import { useState } from "react"
import { SectionLabel } from "./section-label"
import { cn } from "@/lib/utils"

const faqs = [
  {
    q: "How does this actually work?",
    a: "Each chapter is a short protocol: two to four kitchen ingredients combined in a precise ratio, taken on a precise schedule. The book tells you why the combination matters (one herb extracts what the other activates) so you can adapt when you don't have everything on hand.",
  },
  {
    q: "Why didn't natural remedies work for me before?",
    a: "Most people take herbs in isolation, in the wrong dose, at the wrong time of day. Ginger alone won't move stubborn inflammation; ginger plus black pepper plus a fat carrier will. The handbook is built around those pairings.",
  },
  {
    q: "What can this help with?",
    a: "Sleep, joint stiffness, sluggish digestion, low afternoon energy, blood-sugar swings, mental fog, and the slow stress that compounds with age. Each is its own chapter with a clear starting protocol.",
  },
  {
    q: "Is this complicated or hard to follow?",
    a: "If you can follow a recipe, you can follow this. Most protocols take under five minutes to prepare and use ingredients already in your pantry.",
  },
  {
    q: "Do I need special supplements?",
    a: "No. The handbook is built around ingredients you can buy at any grocery store. If a less common herb appears, the book always names a substitute.",
  },
  {
    q: "What if it doesn't work for me?",
    a: "You have 60 nights to try it. If you don't feel a clear shift, write us one sentence and we refund the order. No return, no shipping fees, no friction.",
  },
  {
    q: "What do I get if I order today?",
    a: "The 248-page spiral-bound handbook, the printed quick-reference card for your kitchen, and lifetime access to the digital edition with future updates.",
  },
]

export function FaqSection() {
  const [open, setOpen] = useState<number | null>(0)
  return (
    <section id="faq" className="relative bg-cream">
      <div className="mx-auto grid max-w-[1240px] grid-cols-1 gap-12 px-6 py-24 md:px-10 lg:grid-cols-[1fr_1.3fr] lg:gap-20">
        {/* LEFT: heading column */}
        <div className="lg:sticky lg:top-10 lg:self-start">
          <SectionLabel number="08">Questions</SectionLabel>
          <h2 className="mt-4 max-w-[14ch] font-sans font-semibold text-[40px] leading-[1.04] tracking-[-0.032em] text-balance text-ink md:text-[52px]">
            What people ask before they{" "}
            <span className="text-moss">order</span>.
          </h2>
          <p className="mt-6 max-w-[40ch] text-[14.5px] leading-[1.65] text-ink/65">
            If something below doesn't cover it, write to{" "}
            <a
              href="mailto:hello@ancient-remedies.co"
              className="text-ink underline decoration-moss/40 underline-offset-4 hover:decoration-moss"
            >
              hello@ancient-remedies.co
            </a>
            . A real person reads every note.
          </p>

          <div className="mt-10 hidden rounded-2xl border border-ink/10 bg-paper p-5 lg:block">
            <div className="text-[10.5px] tracking-[0.22em] text-ink/45 uppercase">
              Still deciding?
            </div>
            <p className="mt-2 font-sans font-semibold text-[17px] leading-[1.4] tracking-tight text-ink">
              Read the first chapter, &ldquo;Sleep&rdquo;, free.
            </p>
            <a
              href="#sample"
              className="mt-3 inline-flex items-center gap-2 text-[12.5px] font-medium text-moss-dark"
            >
              Send me the sample
              <svg viewBox="0 0 16 16" className="size-3" fill="none" aria-hidden>
                <path
                  d="M3 8h10m0 0L9 4m4 4-4 4"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </a>
          </div>
        </div>

        {/* RIGHT: accordion */}
        <ul className="border-t border-ink/12">
          {faqs.map((item, i) => {
            const isOpen = open === i
            return (
              <li key={item.q} className="border-b border-ink/12">
                <button
                  onClick={() => setOpen(isOpen ? null : i)}
                  className="group flex w-full items-start justify-between gap-6 py-6 text-left"
                  aria-expanded={isOpen}
                >
                  <div className="flex items-baseline gap-5">
                    <span className="font-sans font-semibold text-[11px] text-ink/40 tabular-nums">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <span
                      className={cn(
                        "font-sans font-semibold text-[20px] leading-[1.25] tracking-tight transition-colors md:text-[22px]",
                        isOpen ? "text-moss-dark" : "text-ink group-hover:text-moss-dark",
                      )}
                    >
                      {item.q}
                    </span>
                  </div>
                  <motion.span
                    animate={{ rotate: isOpen ? 45 : 0 }}
                    transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                    className={cn(
                      "mt-2 flex size-7 shrink-0 items-center justify-center rounded-full border transition-colors",
                      isOpen
                        ? "border-moss-dark bg-moss-dark text-cream"
                        : "border-ink/20 text-ink/55 group-hover:border-moss-dark group-hover:text-moss-dark",
                    )}
                  >
                    <svg viewBox="0 0 12 12" className="size-3" fill="none" aria-hidden>
                      <path
                        d="M6 1v10M1 6h10"
                        stroke="currentColor"
                        strokeWidth="1.6"
                        strokeLinecap="round"
                      />
                    </svg>
                  </motion.span>
                </button>
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                      className="overflow-hidden"
                    >
                      <p className="max-w-[58ch] pr-12 pb-7 pl-12 text-[14.5px] leading-[1.7] text-ink/72">
                        {item.a}
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </li>
            )
          })}
        </ul>
      </div>
    </section>
  )
}
