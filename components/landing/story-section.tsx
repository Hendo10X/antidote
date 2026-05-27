"use client"

import { motion } from "motion/react"
import { SectionLabel } from "./section-label"
import { cn } from "@/lib/utils"

type Block = {
  kind: "p" | "lede" | "rule"
  text?: string
}

export function StorySection({
  number,
  eyebrow,
  title,
  highlight,
  blocks,
  mediaSrc,
  mediaPoster,
  align = "left",
  bg = "cream",
  id,
}: {
  number: string
  eyebrow: string
  title: string
  highlight?: string
  blocks: Block[]
  mediaSrc: string
  mediaPoster?: string
  align?: "left" | "right"
  bg?: "cream" | "paper"
  id?: string
}) {
  const mediaFirst = align === "left"
  return (
    <section
      id={id}
      className={cn(
        "relative",
        bg === "cream" ? "bg-cream" : "bg-paper",
      )}
    >
      <div className="mx-auto grid max-w-[1240px] grid-cols-1 items-center gap-12 px-6 py-24 md:px-10 lg:grid-cols-2 lg:gap-20">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
          className={cn("relative", mediaFirst ? "lg:order-1" : "lg:order-2")}
        >
          <div className="relative aspect-[4/5] w-full overflow-hidden rounded-[24px] bg-paper">
            <video
              src={mediaSrc}
              poster={mediaPoster}
              autoPlay
              muted
              loop
              playsInline
              preload="metadata"
              className="absolute inset-0 size-full object-cover"
            />
          </div>
          <div className="absolute top-5 left-5 flex items-center gap-2 rounded-full bg-paper px-3 py-1.5 text-[10.5px] tracking-[0.22em] text-ink/65 uppercase">
            <span className="size-1.5 rounded-full bg-moss" />
            {eyebrow}
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.9, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
          className={cn("flex flex-col", mediaFirst ? "lg:order-2" : "lg:order-1")}
        >
          <SectionLabel number={number}>{eyebrow}</SectionLabel>

          <h2 className="mt-5 max-w-[22ch] font-sans font-semibold text-[36px] leading-[1.05] tracking-[-0.03em] text-balance text-ink md:text-[46px]">
            {title}
            {highlight && (
              <>
                {" "}
                <span className="text-moss">{highlight}</span>
              </>
            )}
          </h2>

          <div className="mt-7 max-w-[54ch] space-y-5 text-[15px] leading-[1.7] text-ink/72">
            {blocks.map((b, i) => {
              if (b.kind === "rule") {
                return <div key={i} className="h-px w-12 bg-ink/20" />
              }
              if (b.kind === "lede") {
                return (
                  <p key={i} className="font-sans font-semibold text-[20px] leading-[1.45] text-ink">
                    {b.text}
                  </p>
                )
              }
              return <p key={i}>{b.text}</p>
            })}
          </div>
        </motion.div>
      </div>
    </section>
  )
}
