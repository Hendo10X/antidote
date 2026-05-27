"use client"

import { motion } from "motion/react"
import { useRef, useState } from "react"
import { SectionLabel } from "./section-label"
import { cn } from "@/lib/utils"

const videos = [
  {
    src: "/videos/Herbs.mp4",
    chapter: "Ch. 01",
    title: "The pairings that change everything",
    caption: "Why two herbs together outwork ten herbs apart.",
  },
  {
    src: "/videos/herbsandsorting.mp4",
    chapter: "Ch. 04",
    title: "From pantry to protocol",
    caption: "Sorting the kitchen for sleep, joints and digestion.",
  },
  {
    src: "/videos/Herbscutting.mp4",
    chapter: "Ch. 07",
    title: "Preparation, not pharmacy",
    caption: "The two-minute cut that unlocks the active compounds.",
  },
]

export function VideoSection() {
  return (
    <section className="relative bg-cream">
      <div className="mx-auto max-w-[1240px] px-6 py-24 md:px-10">
        <div className="flex flex-col items-start justify-between gap-8 md:flex-row md:items-end">
          <div>
            <SectionLabel number="07">Watch a sample</SectionLabel>
            <h2 className="mt-5 max-w-[18ch] font-sans font-semibold text-[40px] leading-[1.05] tracking-[-0.032em] text-balance text-ink md:text-[52px]">
              Three short readings from{" "}
              <span className="text-moss">the book</span>.
            </h2>
          </div>
          <p className="max-w-[36ch] text-[14.5px] leading-[1.65] text-ink/65">
            Quiet, unedited. No music, no shouting host. Just the kitchen,
            the herb, and the page.
          </p>
        </div>

        <div className="mt-14 grid grid-cols-1 gap-6 md:grid-cols-3">
          {videos.map((v, i) => (
            <motion.div
              key={v.src}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.7, delay: i * 0.08, ease: [0.22, 1, 0.36, 1] }}
            >
              <VideoCard {...v} />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

function VideoCard({
  src,
  chapter,
  title,
  caption,
}: {
  src: string
  chapter: string
  title: string
  caption: string
}) {
  const ref = useRef<HTMLVideoElement>(null)
  const [playing, setPlaying] = useState(false)

  function toggle() {
    const el = ref.current
    if (!el) return
    if (el.paused) {
      el.muted = false
      el.play()
      setPlaying(true)
    } else {
      el.pause()
      setPlaying(false)
    }
  }

  return (
    <figure className="group flex flex-col">
      <button
        type="button"
        onClick={toggle}
        className="relative block aspect-[4/5] w-full overflow-hidden rounded-[20px] bg-paper"
        aria-label={playing ? `Pause ${title}` : `Play ${title}`}
      >
        <video
          ref={ref}
          src={src}
          muted
          loop
          playsInline
          preload="metadata"
          onEnded={() => setPlaying(false)}
          className="absolute inset-0 size-full object-cover transition-transform duration-700 group-hover:scale-[1.02]"
        />
        <div
          className={cn(
            "absolute inset-0 flex items-end justify-between p-5 transition-opacity duration-300",
            playing ? "opacity-0 group-hover:opacity-100" : "opacity-100",
          )}
        >
          <span className="rounded-full bg-ink/45 px-3 py-1 font-sans font-semibold text-[10.5px] tracking-[0.18em] text-cream uppercase backdrop-blur-sm">
            {chapter}
          </span>
          <span className="flex size-12 items-center justify-center rounded-full bg-ink/45 text-cream backdrop-blur-sm transition-transform group-hover:scale-105">
            {playing ? (
              <svg viewBox="0 0 14 14" className="size-3.5" fill="currentColor" aria-hidden>
                <rect x="3" y="2" width="2.4" height="10" rx="0.6" />
                <rect x="8.6" y="2" width="2.4" height="10" rx="0.6" />
              </svg>
            ) : (
              <svg viewBox="0 0 14 14" className="ml-0.5 size-3.5" fill="currentColor" aria-hidden>
                <path d="M4 2.5v9l8-4.5-8-4.5Z" />
              </svg>
            )}
          </span>
        </div>
      </button>
      <figcaption className="mt-5">
        <h3 className="font-sans font-semibold text-[19px] leading-[1.3] tracking-tight text-balance text-ink">
          {title}
        </h3>
        <p className="mt-2 text-[13.5px] leading-[1.55] text-ink/60">{caption}</p>
      </figcaption>
    </figure>
  )
}
