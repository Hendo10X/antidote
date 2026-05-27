import { BrandMark } from "@/components/landing/brand-mark"
import { HeroSection } from "@/components/landing/hero-section"
import { Marquee } from "@/components/landing/marquee"
import { StorySection } from "@/components/landing/story-section"
import { ComparisonSection } from "@/components/landing/comparison-section"
import { ProofSection } from "@/components/landing/proof-section"
import { VideoSection } from "@/components/landing/video-section"
import { TrustSection } from "@/components/landing/trust-section"
import { FaqSection } from "@/components/landing/faq-section"
import { StickyBar } from "@/components/landing/sticky-bar"
import { product } from "@/lib/product"

export default function Page() {
  return (
    <main className="min-h-svh bg-cream text-ink">
      <header className="relative">
        <div className="mx-auto flex max-w-[1240px] items-center justify-between px-6 py-5 md:px-10">
          <BrandMark />
          <nav className="hidden items-center gap-8 text-[12.5px] text-ink/65 md:flex">
            <a className="hover:text-ink" href="#order">The handbook</a>
            <a className="hover:text-ink" href="#order">What's inside</a>
            <a className="hover:text-ink" href="#faq">Questions</a>
          </nav>
          <a
            href={product.gumroadUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden rounded-full border border-ink/15 px-4 py-2 text-[12px] font-medium tracking-wide text-ink transition hover:border-moss-dark hover:text-moss-dark md:inline-flex"
          >
            Order · ${product.price}
          </a>
        </div>
      </header>

      <HeroSection />

      <Marquee />

      <StorySection
        number="02"
        eyebrow="The Symptom"
        title={`Why you feel "off", even when you're doing everything right.`}
        blocks={[
          {
            kind: "lede",
            text: "You're eating better. You're trying supplements. You're doing what you're supposed to. And still: low energy, broken sleep, fog by 3pm, stiffness in the morning.",
          },
          {
            kind: "p",
            text: "Most people decide that's just aging. It isn't. The reason results stay weak is that the right ingredients are being used in the wrong way: alone, in the wrong dose, at the wrong time.",
          },
          { kind: "rule" },
          {
            kind: "p",
            text: "You can have everything in your pantry already and still feel nothing. The pantry was never the problem.",
          },
        ]}
        mediaSrc="/videos/herbsandsorting.mp4"
        align="left"
      />

      <StorySection
        number="03"
        eyebrow="The Shift"
        title={`You didn't fail with herbs.`}
        highlight="You used them wrong."
        bg="paper"
        blocks={[
          {
            kind: "p",
            text: "Turmeric for inflammation. Ginger for digestion. Garlic for the heart. You've tried them. Maybe a little helped. Mostly it didn't. So the conclusion was: natural remedies are weak.",
          },
          {
            kind: "lede",
            text: "They aren't weak. They're misused.",
          },
          {
            kind: "p",
            text: "A single herb is the slowest, faintest way to ask the body for change. The actual lift comes from pairings: turmeric needs black pepper and a fat carrier; ginger needs lemon and warmth; valerian needs the right hour of the night.",
          },
          {
            kind: "p",
            text: "Once the combinations click, the reason nothing worked before becomes obvious.",
          },
        ]}
        mediaSrc="/videos/Herbscutting.mp4"
        align="right"
      />

      <TrustSection />

      <ComparisonSection />

      <ProofSection />

      <VideoSection />

      <FaqSection />

      <StickyBar />

      <footer className="bg-cream pb-24 md:pb-20">
        <div className="mx-auto flex max-w-[1240px] flex-col items-start justify-between gap-6 px-6 py-10 text-[12px] text-ink/55 md:flex-row md:items-center md:px-10">
          <BrandMark />
          <p>© 2026 Ancient Remedies. A small editorial press in Asheville, NC.</p>
          <div className="flex items-center gap-5">
            <a href="#" className="hover:text-ink">Shipping</a>
            <a href="#" className="hover:text-ink">Returns</a>
            <a href="#" className="hover:text-ink">Contact</a>
          </div>
        </div>
      </footer>
    </main>
  )
}
