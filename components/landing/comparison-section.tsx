"use client"

import { motion } from "motion/react"
import { SectionLabel } from "./section-label"

const rows = [
  {
    aspect: "Where the advice comes from",
    local: "Whoever's behind the counter that day.",
    book: "Practitioner-tested protocols, written down once.",
  },
  {
    aspect: "How the herb is given",
    local: "One herb at a time. Trial and error.",
    book: "Engineered combinations that amplify each other.",
  },
  {
    aspect: "Dosage",
    local: "&ldquo;Take some when you need it.&rdquo;",
    book: "Exact amounts, exact timing, written for your body over 50.",
  },
  {
    aspect: "Cost over a year",
    local: "$40 to $80 a month, indefinitely.",
    book: "$37 once. Yours forever.",
  },
  {
    aspect: "If it doesn't work",
    local: "Try another shop. Try another herb.",
    book: "60 nights to return it. Full refund, no questions.",
  },
]

export function ComparisonSection() {
  return (
    <section className="relative bg-paper">
      <div className="mx-auto max-w-[1240px] px-6 py-24 md:px-10">
        <div className="flex flex-col items-start justify-between gap-8 md:flex-row md:items-end">
          <div>
            <SectionLabel number="05">Side by side</SectionLabel>
            <h2 className="mt-5 max-w-[20ch] font-sans font-semibold text-[40px] leading-[1.05] tracking-[-0.032em] text-balance text-ink md:text-[52px]">
              The local remedy shop vs.{" "}
              <span className="text-moss">the handbook</span>.
            </h2>
          </div>
          <p className="max-w-[36ch] text-[14.5px] leading-[1.65] text-ink/65">
            We love a good herbal apothecary. But most people don't have one nearby, and
            the ones that exist still leave you guessing at home.
          </p>
        </div>

        <div className="mt-14 overflow-hidden rounded-[24px] border border-ink/10 bg-cream">
          {/* Header row, desktop only */}
          <div className="hidden grid-cols-[1.1fr_1fr_1fr] items-end border-b border-ink/10 px-6 pt-5 pb-4 md:grid md:px-10">
            <span className="text-[10.5px] tracking-[0.22em] text-ink/45 uppercase">
              Compare
            </span>
            <div className="flex items-center gap-2 text-[11px] tracking-[0.18em] text-ink/55 uppercase">
              <span className="size-2 rounded-full bg-ink/25" />
              Local remedy shop
            </div>
            <div className="flex items-center gap-2 text-[11px] tracking-[0.18em] text-moss-dark uppercase">
              <span className="size-2 rounded-full bg-moss" />
              The handbook
            </div>
          </div>

          {/* Rows */}
          <ul>
            {rows.map((r, i) => (
              <motion.li
                key={r.aspect}
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.5, delay: i * 0.05 }}
                className="border-b border-ink/8 px-5 py-6 last:border-b-0 sm:px-6 md:grid md:grid-cols-[1.1fr_1fr_1fr] md:gap-x-6 md:px-10"
              >
                {/* Aspect title */}
                <div className="flex items-baseline gap-3 font-sans font-semibold text-[16px] tracking-tight text-ink md:text-[16px]">
                  <span className="font-sans font-semibold text-[10.5px] text-clay tabular-nums">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <span>{r.aspect}</span>
                </div>

                {/* Local */}
                <div className="mt-4 md:mt-0">
                  <div className="mb-1.5 flex items-center gap-2 text-[10px] tracking-[0.18em] text-ink/45 uppercase md:hidden">
                    <span className="size-1.5 rounded-full bg-ink/25" />
                    Local remedy shop
                  </div>
                  <p
                    className="text-[14px] leading-[1.6] text-ink/55"
                    dangerouslySetInnerHTML={{ __html: r.local }}
                  />
                </div>

                {/* Handbook */}
                <div className="mt-4 md:mt-0">
                  <div className="mb-1.5 flex items-center gap-2 text-[10px] tracking-[0.18em] text-moss-dark uppercase md:hidden">
                    <span className="size-1.5 rounded-full bg-moss" />
                    The handbook
                  </div>
                  <p
                    className="text-[14px] leading-[1.6] text-ink"
                    dangerouslySetInnerHTML={{ __html: r.book }}
                  />
                </div>
              </motion.li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}
