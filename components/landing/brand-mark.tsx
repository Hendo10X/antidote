export function BrandMark() {
  return (
    <div className="flex items-center gap-2.5">
      <svg
        viewBox="0 0 32 32"
        className="size-7 text-moss"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden
      >
        <path d="M16 28V10" />
        <path d="M16 18C10 18 6 14 6 6c8 0 10 4 10 12Z" fill="currentColor" fillOpacity="0.15" />
        <path d="M16 14c6 0 10-3 10-9-8 0-10 3-10 9Z" fill="currentColor" fillOpacity="0.15" />
      </svg>
      <div className="leading-[1.02]">
        <div className="font-serif text-[15px] tracking-tight text-ink">
          ancient
        </div>
        <div className="font-serif text-[15px] tracking-tight text-ink">
          remedies
        </div>
      </div>
    </div>
  )
}
