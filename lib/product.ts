// Single source of truth for the Gumroad product.
//
// Setup:
//   1. Create the product on Gumroad and copy its short URL.
//      (e.g. https://yourname.gumroad.com/l/handbook)
//   2. Paste it below, or set NEXT_PUBLIC_GUMROAD_URL in .env.local.
//   3. Every CTA on the site updates automatically.
//
// The site links straight to Gumroad's hosted checkout (?wanted=true skips the
// product page). That keeps our button styling clean — no auto-injected Gumroad
// branding. If you want the in-page overlay back, add className="gumroad-button"
// to any CTA and re-add the gumroad.js <Script> to app/layout.tsx.
const rawUrl =
  process.env.NEXT_PUBLIC_GUMROAD_URL ??
  "https://gumroad.com/l/your-product-slug"

export const product = {
  name: "The Natural Healing Library",
  price: 37,
  retailPrice: 149,
  bonuses: "Includes 2 free bonus guides",
  gumroadUrl: rawUrl.includes("?")
    ? `${rawUrl}&wanted=true`
    : `${rawUrl}?wanted=true`,
}

export const savePercent = Math.round(
  (1 - product.price / product.retailPrice) * 100,
)
