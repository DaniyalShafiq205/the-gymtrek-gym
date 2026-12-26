export type BookingMode = "pre-launch" | "live";

export const siteConfig = {
  name: "The Gymtrek Gym",
  legalName: "The Gymtrek Gym",
  tagline: "4.8-Rated Strength & Conditioning Gym in Malir Cantonment, Karachi.",
  description:
    "Modern strength, cardio, and personal training at A9 Indus Mehran, Malir Cantonment, Karachi. Rated 4.8 stars across 117 Google reviews with morning (7–11 AM) and late-night (5 PM–2 AM) sessions.",
  city: "Malir Cantonment, Karachi",
  regionLocale: "en_PK",
  currency: "PKR",
  url: process.env.NEXT_PUBLIC_SITE_URL || "https://thegymtrek.pk",

  // VERIFIED FROM GOOGLE MAPS
  whatsappGreeting: "Assalam-o-Alaikum",
  whatsappNumber: "923322732838",
  address: "A9 Indus Mehran, Malir Cantonment, Karachi, 75080, Pakistan",

  // REPLACE THESE PLACEHOLDERS ONCE CONFIRMED WITH THE GYM
  email: "REPLACE_ME_EMAIL@thegymtrek.pk",
  socials: {
    instagram: "REPLACE_ME_INSTAGRAM_URL",
    facebook: "REPLACE_ME_FACEBOOK_URL",
    googleMaps:
      "https://www.google.com/maps/search/?api=1&query=The%20Gymtrek%20Gym&query_place_id=ChIJTw9ZMbc5sz4RVQlTorXN2fo",
  },
  bookingMode: "live" as BookingMode,

  hours: {
    days: "Monday to Saturday (Sunday Closed)",
    time: "Morning: 7:00 AM – 11:00 AM | Evening & Night: 5:00 PM – 2:00 AM PKT",
    note: "Train early before work or late at night up to 2:00 AM at A9 Indus Mehran, Malir Cantonment.",
  },

  startingRateLabel: "Open Till 2:00 AM • Mon–Sat",
  mobileBarLabel: "4.8 ★ (117 Reviews) • Malir Cantt",

  serviceAreas: [
    "Malir Cantonment (Checkposts 2, 5 & 6)",
    "Indus Mehran & Falcon Complex",
    "Askari V",
    "Model Colony",
    "Saadi Town & Scheme 33",
    "Gulistan-e-Jauhar",
    "Shah Faisal Colony",
    "Airport & PAF Base Faisal",
  ],
} as const;

export function getDisplayEmail(): string {
  if (siteConfig.email.startsWith("REPLACE_ME")) {
    return "info@thegymtrek.pk";
  }
  return siteConfig.email;
}

export function getEmailHref(): string {
  return `mailto:${getDisplayEmail()}`;
}

export function getDisplayWhatsApp(): string {
  const raw = siteConfig.whatsappNumber.replace(/\D/g, "");
  if (siteConfig.whatsappNumber.startsWith("REPLACE_ME") || raw.length < 10) {
    return "WhatsApp Front Desk";
  }
  if (raw.startsWith("92") && raw.length === 12) {
    return `+${raw.slice(0, 2)} ${raw.slice(2, 5)} ${raw.slice(5, 12)}`;
  }
  return `+${raw}`;
}

export function getSocialUrl(platform: "instagram" | "facebook"): string {
  const value = siteConfig.socials[platform];
  if (!value || value.startsWith("REPLACE_ME")) {
    return platform === "instagram"
      ? "https://www.instagram.com"
      : "https://www.facebook.com";
  }
  return value;
}
