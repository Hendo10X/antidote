"use client"

import Image from "next/image"
import { AnimatePresence, motion, useScroll, useMotionValueEvent } from "motion/react"
import { useState } from "react"
import { product, savePercent } from "@/lib/product"

export function StickyBar() {
  const [visible, setVisible] = useState(false)
  const { scrollY } = useScroll()

  useMotionValueEvent(scrollY, "change", (y) => {
    setVisible(y > 520)
  })

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ y: 80, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: 80, opacity: 0 }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          className="fixed inset-x-0 bottom-0 z-50 border-t border-ink/10 bg-cream/95 backdrop-blur"
          role="region"
          aria-label="Order The Natural Healing Library"
        >
          <div
            className="mx-auto flex max-w-[1240px] items-center gap-2.5 px-3 py-2.5 sm:gap-4 sm:px-5 sm:py-3 md:gap-6 md:px-8"
            style={{ paddingBottom: "max(0.625rem, env(safe-area-inset-bottom))" }}
          >
            {/* Book + price */}
            <div className="flex min-w-0 items-center gap-2.5 sm:gap-3">
              <div className="relative size-10 shrink-0 overflow-hidden rounded-lg border border-ink/10 sm:size-12 md:size-14">
                <Image
                  src="/images/herbsbook.jpg"
                  alt=""
                  fill
                  sizes="56px"
                  className="object-cover"
                />
              </div>
              <div className="min-w-0">
                <div className="hidden truncate font-sans font-semibold text-[14px] tracking-tight text-ink sm:block md:text-[15.5px]">
                  {product.name}
                </div>
                <div className="flex items-center gap-1.5 sm:mt-0.5 sm:items-baseline sm:gap-2">
                  <span className="font-sans font-semibold text-[16px] leading-none text-ink md:text-[17px]">
                    ${product.price}
                  </span>
                  <span className="hidden text-[11.5px] text-ink/45 line-through sm:inline">
                    ${product.retailPrice}
                  </span>
                  <span className="rounded-full bg-clay/15 px-1.5 py-[3px] text-[9.5px] leading-none font-medium tracking-wide text-clay uppercase">
                    −{savePercent}%
                  </span>
                </div>
              </div>
            </div>

            {/* Social proof, large screens only */}
            <div className="ml-auto hidden flex-col items-end text-right text-[11px] leading-tight text-ink/55 lg:flex">
              <span className="tracking-[0.18em] uppercase">{product.bonuses}</span>
              <span className="mt-1 text-ink/70">
                <span className="font-medium text-ink">700,000+</span> readers already own this guide
              </span>
            </div>

            {/* CTA */}
            <motion.a
              href={product.gumroadUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group ml-auto inline-flex shrink-0 items-center gap-1.5 rounded-full bg-moss-dark px-3.5 py-2.5 text-[12px] font-medium tracking-wide whitespace-nowrap text-cream sm:ml-0 sm:gap-2 sm:px-5 sm:py-3 sm:text-[12.5px] md:px-6 md:py-3.5 md:text-[13.5px]"
              whileHover={{ y: -2 }}
              whileTap={{ y: 0 }}
              transition={{ duration: 0.2 }}
            >
              <span className="hidden sm:inline">Get your copy now</span>
              <span className="sm:hidden">Buy</span>
              <svg viewBox="0 0 16 16" className="size-3.5" fill="none" aria-hidden>
                <path
                  d="M3 8h10m0 0L9 4m4 4-4 4"
                  stroke="currentColor"
                  strokeWidth="1.7"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </motion.a>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
