const pillars = [
  { label: "Better Sleep", icon: MoonIcon },
  { label: "Natural Energy", icon: BoltIcon },
  { label: "Joint Comfort", icon: JointIcon },
  { label: "Kidney Health", icon: KidneyIcon },
  { label: "Stress Relief", icon: HeadIcon },
  { label: "Mental Clarity", icon: BrainIcon },
  { label: "Balanced Blood Sugar", icon: DropletIcon },
  { label: "Calmer Digestion", icon: LeafIcon },
]

export function Marquee() {
  return (
    <section
      aria-label="What the handbook covers"
      className="relative overflow-hidden border-y border-ink/10 bg-moss-dark py-5 text-cream"
    >
      <div className="flex w-max animate-marquee gap-12 pl-12 will-change-transform">
        {[...pillars, ...pillars].map((p, i) => (
          <div
            key={`${p.label}-${i}`}
            className="flex shrink-0 items-center gap-3"
          >
            <span className="flex size-7 items-center justify-center rounded-full border border-cream/25">
              <p.icon className="size-[14px] text-cream/85" />
            </span>
            <span className="font-sans font-semibold text-[16px] tracking-tight">{p.label}</span>
            <span className="ml-12 size-1 rounded-full bg-cream/30" />
          </div>
        ))}
      </div>
    </section>
  )
}

function MoonIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 16 16" fill="none" className={className} aria-hidden>
      <path d="M13 9.5A5.5 5.5 0 0 1 6.5 3a5.5 5.5 0 1 0 6.5 6.5Z" stroke="currentColor" strokeWidth="1.4" strokeLinejoin="round" />
    </svg>
  )
}
function BoltIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 16 16" fill="none" className={className} aria-hidden>
      <path d="M9 2 3.5 9h4L7 14l5.5-7h-4L9 2Z" stroke="currentColor" strokeWidth="1.4" strokeLinejoin="round" />
    </svg>
  )
}
function JointIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 16 16" fill="none" className={className} aria-hidden>
      <circle cx="5" cy="5" r="2.5" stroke="currentColor" strokeWidth="1.3" />
      <circle cx="11" cy="11" r="2.5" stroke="currentColor" strokeWidth="1.3" />
      <path d="m6.8 6.8 2.4 2.4" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" />
    </svg>
  )
}
function KidneyIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 16 16" fill="none" className={className} aria-hidden>
      <path d="M5 3c-1.5 0-2.5 1.5-2.5 4S3.5 14 5.5 14s3-2 4.5-2 3.5-.5 3.5-3-1.5-6-5-6c-1.5 0-1.5 1.5-3.5 0Z" stroke="currentColor" strokeWidth="1.3" strokeLinejoin="round" />
    </svg>
  )
}
function HeadIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 16 16" fill="none" className={className} aria-hidden>
      <path d="M4 9c0-3 2.5-5.5 5.5-5s3 3.5 2.5 5-.5 2.5 1 3.5-1.5 1.5-3 1.5-2.5-.5-3-1.5-3-1-3-3.5Z" stroke="currentColor" strokeWidth="1.3" strokeLinejoin="round" />
      <circle cx="9" cy="8.5" r="0.5" fill="currentColor" />
    </svg>
  )
}
function BrainIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 16 16" fill="none" className={className} aria-hidden>
      <path d="M8 3.5C6.5 1.5 3 2.5 3 5.5c0 .8 0 1.5.7 2-.7.8-.7 3 1.3 3 0 1.5 3 1.5 3 0 2 0 2-1.5 1.3-3 .7-.5.7-1.2.7-2 0-3-3.5-4-5-2Z" stroke="currentColor" strokeWidth="1.3" strokeLinejoin="round" />
    </svg>
  )
}
function DropletIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 16 16" fill="none" className={className} aria-hidden>
      <path d="M8 2.5s4 4 4 7a4 4 0 1 1-8 0c0-3 4-7 4-7Z" stroke="currentColor" strokeWidth="1.3" strokeLinejoin="round" />
    </svg>
  )
}
function LeafIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 16 16" fill="none" className={className} aria-hidden>
      <path d="M13 3c0 6-4 10-10 10 0-6 4-10 10-10Z" stroke="currentColor" strokeWidth="1.3" strokeLinejoin="round" />
      <path d="M3 13 11 5" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" />
    </svg>
  )
}
