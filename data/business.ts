// ============================================================
// BUSINESS CONFIGURATION — Edit this file to update all
// contact info, brand name, and opening hours across the site.
// ============================================================

export const business = {
  name: "Zubair Mobile Shop",
  shortName: "ZMS",
  tagline: "Your Phone. Rebuilt Better.",
  subTagline: "Buy. Sell. Repair. Upgrade.",
  whatsapp: "923433215701",
  email: "hello@zubairmobileshop.com",
  address: "Shop #1, Main Market, Pakistan",
  openingHours: "Mon–Sat: 10:00 AM – 9:00 PM",
  googleMapsUrl: "https://maps.google.com",
  instagram: "#",
  facebook: "#",
  tiktok: "#",
  socialLinks: {
    instagram: "#",
    facebook: "#",
    tiktok: "#",
    whatsapp: "https://wa.me/923433215701",
  },
} as const;

export type Business = typeof business;
