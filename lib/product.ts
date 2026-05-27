// Single source of truth for the Gumroad product.
// 1. Create the product in Gumroad → copy the short URL (e.g. https://ancientremedies.gumroad.com/l/handbook)
// 2. Paste it below (or set NEXT_PUBLIC_GUMROAD_URL in .env.local)
// 3. Every CTA on the site updates automatically.
export const product = {
  name: "The Natural Healing Library",
  price: 37,
  retailPrice: 149,
  bonuses: "Includes 2 free bonus guides",
  // Replace with your real Gumroad URL. The Gumroad overlay handles checkout
  // inline as long as <body> includes the gumroad.js script (loaded in layout.tsx).
  gumroadUrl:
    process.env.NEXT_PUBLIC_GUMROAD_URL ??
    "https://gumroad.com/l/your-product-slug",
}

export const savePercent = Math.round(
  (1 - product.price / product.retailPrice) * 100,
)
