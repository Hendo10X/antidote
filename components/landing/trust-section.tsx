"use client"

import Image from "next/image"
import { motion } from "motion/react"
import { SectionLabel } from "./section-label"
import { product } from "@/lib/product"

const features = [
  { title: "Step-by-step remedies", body: "Open the page. Follow the recipe. No guessing, no confusing dosages." },
  { title: "Synergy over single herbs", body: "Exact combinations engineered to outperform any one herb on its own." },
  { title: "Organized by complaint", body: "Sleep. Joints. Digestion. Energy. Find the page that matches the night you're having." },
  { title: "What's already in your kitchen", body: "No exotic ordering. No supplement aisle. Ginger, turmeric, garlic, honey." },
]

const reviews = [
  {
    quote: "I had all the right ingredients. I just wasn't using them right. The first night I slept through.",
    name: "Jim K.",
    age: 63,
    location: "Boise, ID",
  },
  {
    quote: "Three weeks in, my knees stopped waking me up at 4am. I haven't said that in a decade.",
    name: "Marian P.",
    age: 71,
    location: "Asheville, NC",
  },
]

export function TrustSection() {
  return (
    <section
      id="order"
      className="relative scroll-mt-12 bg-paper"
    >
      <div className="mx-auto max-w-[1240px] px-6 py-24 md:px-10">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-[1.05fr_1fr] lg:gap-20">
          {/* LEFT: features + review */}
          <div>
            <SectionLabel number="04">What's inside</SectionLabel>

            <h2 className="mt-4 max-w-[18ch] font-sans font-semibold text-[40px] leading-[1.05] tracking-[-0.032em] text-balance text-ink md:text-[52px]">
              Not another supplement.
              <br />
              <span className="text-moss">A system.</span>
            </h2>

            <p className="mt-6 max-w-[48ch] text-[15px] leading-[1.65] text-ink/70">
              Built for the body you have now: slower, more sensitive, less forgiving of
              the wrong combinations. Each chapter is a quiet protocol, not a fad.
            </p>

            <ul className="mt-10 grid grid-cols-1 gap-x-10 gap-y-7 sm:grid-cols-2">
              {features.map((f, i) => (
                <motion.li
                  key={f.title}
                  initial={{ opacity: 0, y: 12 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-80px" }}
                  transition={{ duration: 0.6, delay: i * 0.08, ease: [0.22, 1, 0.36, 1] }}
                  className="border-t border-ink/12 pt-4"
                >
                  <div className="flex items-baseline gap-3">
                    <span className="font-sans font-semibold text-[10.5px] text-clay tabular-nums">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <h3 className="font-sans font-semibold text-[18px] tracking-tight text-ink">
                      {f.title}
                    </h3>
                  </div>
                  <p className="mt-2 pl-7 text-[13.5px] leading-[1.6] text-ink/65">
                    {f.body}
                  </p>
                </motion.li>
              ))}
            </ul>

            {/* review pair */}
            <div className="mt-14 grid grid-cols-1 gap-4 md:grid-cols-2">
              {reviews.map((r, i) => (
                <motion.figure
                  key={r.name}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-60px" }}
                  transition={{ duration: 0.7, delay: 0.1 + i * 0.1 }}
                  className="relative flex flex-col rounded-2xl border border-ink/10 bg-cream p-6"
                >
                  <div className="flex items-center justify-between">
                    <Stars />
                    <span className="text-[10.5px] tracking-[0.18em] text-ink/45 uppercase">
                      Verified
                    </span>
                  </div>
                  <blockquote className="mt-4 font-sans font-semibold text-[19px] leading-[1.45] tracking-tight text-balance text-ink">
                    <span className="text-moss/70">&ldquo;</span>
                    {r.quote}
                    <span className="text-moss/70">&rdquo;</span>
                  </blockquote>
                  <figcaption className="mt-5 flex items-center gap-3 border-t border-ink/8 pt-4">
                    <div className="flex size-9 items-center justify-center rounded-full bg-moss/15 font-sans font-semibold text-[14px] text-moss">
                      {r.name[0]}
                    </div>
                    <div className="text-[12.5px] leading-tight">
                      <div className="font-medium text-ink">
                        {r.name} <span className="text-ink/45">· {r.age}</span>
                      </div>
                      <div className="text-ink/55">{r.location}</div>
                    </div>
                  </figcaption>
                </motion.figure>
              ))}
            </div>
          </div>

          {/* RIGHT: order card */}
          <div className="lg:sticky lg:top-10 lg:self-start">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
              className="relative overflow-hidden rounded-[28px] border border-ink/10 bg-cream"
            >
              <div className="relative p-8 md:p-9">
                <div className="flex items-center justify-between text-[10.5px] tracking-[0.22em] text-ink/55 uppercase">
                  <span>Spring edition</span>
                  <span className="flex items-center gap-1.5">
                    <span className="size-1.5 rounded-full bg-clay" />
                    Limited stock
                  </span>
                </div>

                <div className="mt-7 flex gap-5">
                  <div className="relative size-28 shrink-0 overflow-hidden rounded-xl border border-ink/10">
                    <Image
                      src="/images/herbsbook.jpg"
                      alt="The Natural Healing Handbook"
                      fill
                      sizes="112px"
                      className="object-cover"
                    />
                  </div>
                  <div className="min-w-0">
                    <h3 className="font-sans font-semibold text-[22px] leading-[1.15] tracking-tight text-ink">
                      The Natural Healing Handbook
                    </h3>
                    <p className="mt-1 text-[12.5px] text-ink/55">
                      Spiral-bound · 248 pages · illustrated
                    </p>
                    <div className="mt-3 flex items-baseline gap-2">
                      <span className="font-sans font-semibold text-[26px] tracking-tight text-ink">
                        $37
                      </span>
                      <span className="text-[12px] text-ink/45 line-through">$54</span>
                      <span className="rounded-full bg-clay/15 px-2 py-0.5 text-[10.5px] tracking-wide text-clay uppercase">
                        −31%
                      </span>
                    </div>
                  </div>
                </div>

                <motion.a
                  href={product.gumroadUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  whileHover={{ y: -2 }}
                  whileTap={{ y: 0 }}
                  className="group relative mt-8 flex w-full items-center justify-between rounded-2xl bg-moss-dark px-6 py-4 text-cream"
                >
                  <span className="text-[14px] font-medium tracking-wide">
                    Yes, send me the handbook
                  </span>
                  <span className="flex size-8 items-center justify-center rounded-full border border-cream/20 transition-transform group-hover:translate-x-1">
                    <svg viewBox="0 0 16 16" className="size-3.5" fill="none" aria-hidden>
                      <path
                        d="M3 8h10m0 0L9 4m4 4-4 4"
                        stroke="currentColor"
                        strokeWidth="1.6"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  </span>
                </motion.a>

                <div className="mt-5 flex items-center justify-between text-[11.5px] text-ink/55">
                  <span className="flex items-center gap-1.5">
                    <span className="size-2 rounded-full bg-moss" /> Ships in 3 to 5 days
                  </span>
                  <span>Free U.S. delivery</span>
                </div>

                <div className="mt-7 border-t border-ink/10 pt-5">
                  <div className="text-[10.5px] tracking-[0.22em] text-ink/45 uppercase">
                    Pay with
                  </div>
                  <div className="mt-3 flex flex-wrap items-center gap-2">
                    {["VISA", "MC", "AMEX", "DISC", "PayPal", "G Pay", "Apple"].map(
                      (label) => (
                        <span
                          key={label}
                          className="flex h-7 items-center rounded-md border border-ink/12 bg-paper px-2.5 font-sans font-semibold text-[10px] tracking-wider text-ink/70"
                        >
                          {label}
                        </span>
                      ),
                    )}
                  </div>
                </div>
              </div>

              {/* guarantee strip */}
              <div className="relative flex items-center gap-4 border-t border-ink/10 bg-cream px-8 py-5 md:px-9">
                <SealIcon className="size-10 text-moss-dark" />
                <div className="min-w-0">
                  <div className="font-sans font-semibold text-[15.5px] tracking-tight text-ink">
                    60 nights, on us.
                  </div>
                  <p className="mt-0.5 text-[12.5px] leading-[1.5] text-ink/65">
                    Don't feel calmer, clearer or more in control? Send it back. We refund
                    every cent. No questions, no shipping fees.
                  </p>
                </div>
              </div>
            </motion.div>

            <p className="mt-5 px-2 text-center text-[11.5px] leading-[1.5] text-ink/45">
              Educational reference. Not a substitute for medical care.
              <br />
              Consult your physician before changing any treatment.
            </p>
          </div>
        </div>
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

function SealIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 40 40" fill="none" className={className} aria-hidden>
      <path
        d="M20 3 23.5 6 28 5l1.5 4 4 2-1 4.5 3 3.5-3 3.5 1 4.5-4 2L28 35l-4.5-1L20 37l-3.5-3L12 35l-1.5-4-4-2 1-4.5-3-3.5 3-3.5-1-4.5 4-2L12 5l4.5 1L20 3Z"
        stroke="currentColor"
        strokeWidth="1.3"
        strokeLinejoin="round"
        fill="currentColor"
        fillOpacity="0.06"
      />
      <path
        d="m14.5 20.5 3.5 3.5 7.5-8"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  )
}
