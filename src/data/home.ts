export interface TrustItem {
  title: string;
  subtitle: string;
  icon: "UserCheck" | "ShieldCheck" | "Sparkles" | "Receipt";
}

export interface ComparisonRow {
  feature: string;
  brand: string;
  typical: string;
}

export interface ProcessStep {
  number: string;
  title: string;
  description: string;
}

export const homeContent = {
  hero: {
    eyebrow: "MALIR CANTONMENT, KARACHI • 4.8 ★ (117 GOOGLE REVIEWS)",
    headlinePrefix: "Train on your schedule—even",
    headlineAccent: "until 2:00 AM.",
    subtitle:
      "Malir Cantonment's 4.8-star strength and conditioning gym at A9 Indus Mehran. Modern free weights, cardio floor, supportive trainers, on-site parking, and morning + late-night sessions up to 2:00 AM.",
    primaryCta: "Join on WhatsApp",
    secondaryCta: "Plan Your Membership",
    secondaryHref: "#estimator",
    footnote:
      "A9 Indus Mehran, Malir Cantt • Mon–Sat: 7–11 AM & 5 PM–2 AM (Sun Closed)",
    imagePath: "/images/hero-main.jpg",
    imageAlt:
      "Modern strength training floor at The Gymtrek Gym in Malir Cantonment Karachi",
    badgeTitle: "4.8 ★ Rated Across 117 Google Reviews",
    badgeSubtitle: "Morning 7–11 AM & Late Night Till 2:00 AM",
  },
  trustItems: [
    {
      title: "4.8 ★ on Google Maps",
      subtitle: "Verified across 117 member reviews",
      icon: "UserCheck",
    },
    {
      title: "Open Till 2:00 AM",
      subtitle: "Morning 7–11 AM & Evening 5 PM–2 AM",
      icon: "Sparkles",
    },
    {
      title: "Supportive Trainers",
      subtitle: "Form guidance & personal coaching",
      icon: "ShieldCheck",
    },
    {
      title: "Clean Floor & Parking",
      subtitle: "A9 Indus Mehran, Malir Cantt",
      icon: "Receipt",
    },
  ] as TrustItem[],
  estimator: {
    eyebrow: "Membership & Trial Planner",
    headlinePrefix: "Pick your training goal and get",
    headlineAccent: "instant WhatsApp rates.",
    subtitle:
      "Choose your program, preferred training window (Morning, Evening, or Late Night till 2 AM), and your neighborhood below to message our front desk in 1 tap.",
    sizes: [
      {
        label: "Morning (7 AM – 11 AM)",
        multiplier: 1,
        note: "Focused early-morning training before work or university",
      },
      {
        label: "Evening (5 PM – 9 PM)",
        multiplier: 1,
        note: "High-energy prime evening sessions",
      },
      {
        label: "Late Night (9 PM – 2 AM)",
        multiplier: 1,
        note: "Unrushed late-night lifting up to 2:00 AM PKT",
      },
    ],
  },
  beforeAfter: {
    enabled: true,
    eyebrow: "Morning To Midnight Atmosphere",
    headlinePrefix: "One clean floor, built for",
    headlineAccent: "early risers & night owls.",
    paragraphs: [
      "Drag the slider to compare crisp morning daylight training (7:00 AM – 11:00 AM) with our focused late-night iron atmosphere (5:00 PM – 2:00 AM).",
      "Whether you work standard office hours, university shifts, or remote US/UK night schedules in Malir Cantt, The Gymtrek Gym fits your real routine.",
    ],
    beforeImage: "/images/proof-before.jpg",
    afterImage: "/images/proof-after.jpg",
    beforeLabel: "Morning: 7:00 AM – 11:00 AM",
    afterLabel: "Late Night: Till 2:00 AM",
    ctaLabel: "Explore Training Programs",
    ctaHref: "/services",
  },
  comparison: {
    eyebrow: "The Gymtrek Standard",
    headlinePrefix: "Why 117+ Malir Cantt lifters",
    headlineAccent: "train with us.",
    subtitle:
      "Built for real consistency—well-maintained equipment, clean hygiene, supportive trainers, and late-night access you can count on.",
    rows: [
      {
        feature: "Late-Night Flexibility",
        brand: "Open Mon–Sat until 2:00 AM plus 7–11 AM morning slots",
        typical: "Closes at 10 PM before remote workers or professionals finish",
      },
      {
        feature: "Equipment Condition",
        brand: "Well-maintained strength machines, racks, and cardio floor",
        typical: "Rusted plates, broken cables, and long waits for benches",
      },
      {
        feature: "Coaching & Environment",
        brand: "Respectful, clean atmosphere with approachable trainers",
        typical: "Crowded floors with zero guidance for beginners",
      },
      {
        feature: "Location & Parking",
        brand: "Convenient A9 Indus Mehran, Malir Cantt with on-site parking",
        typical: "Congested street parking and hard-to-reach basement spaces",
      },
    ] as ComparisonRow[],
  },
  process: {
    eyebrow: "Start Training",
    headlinePrefix: "From WhatsApp inquiry to",
    headlineAccent: "your first workout.",
    steps: [
      {
        number: "01",
        title: "Message on WhatsApp",
        description:
          "Tap any button to get current monthly, quarterly, or personal training fees in seconds.",
      },
      {
        number: "02",
        title: "Tour A9 Indus Mehran",
        description:
          "Drop by Malir Cantt during morning or evening hours to inspect the floor and meet our trainers.",
      },
      {
        number: "03",
        title: "Pick Your Slot & Plan",
        description:
          "Choose Strength, Cardio Combo, or 1-on-1 Coaching with morning or late-night access.",
      },
      {
        number: "04",
        title: "Stay Consistent",
        description:
          "Train without excuses—open 6 days a week until 2:00 AM with supportive coaching.",
      },
    ] as ProcessStep[],
  },
  about: {
    eyebrow: "About The Gymtrek Gym",
    headlinePrefix: "Discipline, clean iron, and",
    headlineAccent: "real community in Malir Cantt.",
    paragraphs: [
      "Located at A9 Indus Mehran in Malir Cantonment, Karachi, The Gymtrek Gym was created to give local lifters, busy professionals, and beginners a clean, well-equipped space where consistency feels effortless.",
      "With 117 verified Google reviews at a 4.8-star rating, on-site parking, supportive coaches, and extended hours until 2:00 AM Monday through Saturday, we make sure your workout never gets squeezed out of your day.",
    ],
    imagePath: "/images/about-craft.jpg",
    imageAlt:
      "Clean dumbbell rack and organized strength equipment at The Gymtrek Gym Malir Cantonment",
  },
};
