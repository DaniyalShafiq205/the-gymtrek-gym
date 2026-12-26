export type ServiceStatus = "active" | "coming-soon";

export type ServiceIconName =
  | "Sparkles"
  | "ShieldCheck"
  | "Wrench"
  | "Sun"
  | "Wind"
  | "Zap"
  | "Droplets"
  | "HeartHandshake"
  | "Star";

export interface ServicePricingTier {
  name: string;
  spec: string;
  price: string;
  subNote?: string;
  description: string;
  whatsAppPrefill: string;
  popular?: boolean;
}

export interface ServiceFaqItem {
  question: string;
  answer: string;
}

export interface ServiceHighlight {
  label: string;
  value: string;
}

export interface ServiceItem {
  id: string;
  slug: string;
  title: string;
  headline: string;
  category: string;
  status: ServiceStatus;
  badge: string;
  usp: string;
  shortDescription: string;
  startingPrice: string;
  duration: string;
  iconName: ServiceIconName;
  imagePath: string;
  ctaLabel: string;
  whatsAppPrefill: string;
  highlights: ServiceHighlight[];
  whatIsIncluded: string[];
  whatWeNeverDo: string[];
  pricingTiers: ServicePricingTier[];
  faqs: ServiceFaqItem[];
}

export const services: ServiceItem[] = [
  {
    id: "strength-training",
    slug: "strength-training",
    title: "Strength & Free Weights",
    headline: "Commercial Strength Floor & Progressive Overload",
    category: "Strength Floor",
    status: "active",
    badge: "Most Popular",
    usp: "Well-maintained barbells, dumbbell racks, cable stations, and plate-loaded machines in a clean, disciplined Malir Cantt environment.",
    shortDescription:
      "Build muscle, strength, and athletic discipline on a spacious, organized strength floor—open morning (7–11 AM) and late night until 2:00 AM.",
    startingPrice: "Confirm on WhatsApp",
    duration: "Mon–Sat Access",
    iconName: "Zap",
    imagePath: "/images/service-strength.jpg",
    ctaLabel: "Ask Membership Rates",
    whatsAppPrefill:
      "Assalam-o-Alaikum The Gymtrek Gym, I'd like to inquire about Monthly Strength & Gym Membership rates.\n\n- Preferred session (7–11 AM / 5–9 PM / 9 PM–2 AM): \n- Goal (Muscle gain / Strength / General fitness): ",
    highlights: [
      { label: "Morning Slot", value: "7:00 AM – 11:00 AM" },
      { label: "Late Night", value: "5:00 PM – 2:00 AM" },
      { label: "Equipment", value: "Free Weights & Machines" },
      { label: "Location", value: "A9 Indus Mehran, Malir Cantt" },
    ],
    whatIsIncluded: [
      "Full access to dumbbells, Olympic barbells, squat racks, benches, and plate-loaded strength machines.",
      "Clean, well-ventilated workout floor with dedicated on-site parking.",
      "Supportive floor trainers available to help with form and machine setup.",
      "Flexible morning and late-night sessions up to 2:00 AM (Monday to Saturday).",
    ],
    whatWeNeverDo: [
      "Never leave broken cables, unmaintained machines, or cluttered weight racks.",
      "Never lock members into hidden annual penalties without clear upfront terms.",
      "Never let overcrowded chaos ruin your sets.",
    ],
    pricingTiers: [
      {
        name: "Monthly Gym Membership",
        spec: "Full strength floor access (Mon–Sat)",
        price: "Confirm on WhatsApp",
        subNote: "Flexible Monthly",
        description:
          "Ideal for beginners and seasoned lifters training in morning or late-night slots up to 2:00 AM.",
        whatsAppPrefill:
          "Assalam-o-Alaikum The Gymtrek Gym, I'd like to join the Monthly Gym Membership.\n\n- Preferred session (Morning / Evening / Late Night): \n- When can I visit for a tour: ",
        popular: true,
      },
      {
        name: "Quarterly Membership (3 Months)",
        spec: "Consistent 12-week training commitment",
        price: "Confirm on WhatsApp",
        subNote: "Best Value",
        description:
          "Lock in 3 months of uninterrupted strength and conditioning access with priority onboarding.",
        whatsAppPrefill:
          "Assalam-o-Alaikum The Gymtrek Gym, I'd like to inquire about the 3-Month Quarterly Membership.\n\n- Preferred session: ",
      },
      {
        name: "Trial / Walk-In Tour",
        spec: "Inspect the floor & meet the trainers",
        price: "Book on WhatsApp",
        subNote: "Same-Day Visit",
        description:
          "Drop by A9 Indus Mehran, Malir Cantt during morning or evening hours to experience the gym first.",
        whatsAppPrefill:
          "Assalam-o-Alaikum The Gymtrek Gym, I'd like to schedule a Gym Tour / Trial Visit.\n\n- Preferred day & time: ",
      },
    ],
    faqs: [
      {
        question: "Are you really open until 2:00 AM?",
        answer:
          "Yes! Monday through Saturday our evening session runs from 5:00 PM all the way until 2:00 AM PKT—ideal for remote workers, students, and late-night lifters.",
      },
      {
        question: "Do you have morning sessions as well?",
        answer:
          "Yes, our morning session runs from 7:00 AM to 11:00 AM Monday through Saturday.",
      },
    ],
  },
  {
    id: "cardio-conditioning",
    slug: "cardio-conditioning",
    title: "Cardio & Fat Loss Zone",
    headline: "Treadmills, Stamina & Metabolic Conditioning",
    category: "Cardio & Fat Loss",
    status: "active",
    badge: "Fat Burn & Stamina",
    usp: "Dedicated cardio equipment and structured conditioning routines built for sustainable fat loss and heart health.",
    shortDescription:
      "Burn stubborn fat, build cardiovascular endurance, and pair strength training with structured cardio sessions.",
    startingPrice: "Confirm on WhatsApp",
    duration: "Mon–Sat Access",
    iconName: "Sparkles",
    imagePath: "/images/service-cardio.jpg",
    ctaLabel: "Book Cardio + Gym",
    whatsAppPrefill:
      "Assalam-o-Alaikum The Gymtrek Gym, I'd like details on the Strength + Cardio Membership package.\n\n- Fitness goal (Fat loss / Stamina / Toning): \n- Preferred session (7–11 AM / 5 PM–2 AM): ",
    highlights: [
      { label: "Focus", value: "Fat Loss & Stamina" },
      { label: "Equipment", value: "Treadmills & Cardio Gear" },
      { label: "Combo", value: "Cardio + Strength Access" },
      { label: "Hours", value: "Open Till 2:00 AM" },
    ],
    whatIsIncluded: [
      "Access to modern treadmills, stationary bikes, and conditioning equipment.",
      "Combined strength + cardio floor access for balanced fat loss without muscle loss.",
      "Clean, air-conditioned training atmosphere with supportive coaching.",
    ],
    whatWeNeverDo: [
      "Never push unsafe crash workouts or unrealistic overnight promises.",
      "Never neglect cardio machine maintenance and cleanliness.",
    ],
    pricingTiers: [
      {
        name: "Strength + Cardio Combo",
        spec: "Complete monthly floor & cardio access",
        price: "Confirm on WhatsApp",
        subNote: "Most Requested",
        description:
          "Full access to both the free-weights floor and cardio zone across all Mon–Sat sessions.",
        whatsAppPrefill:
          "Assalam-o-Alaikum The Gymtrek Gym, I'd like to inquire about the Strength + Cardio Combo Membership.\n\n- Preferred session: ",
        popular: true,
      },
      {
        name: "3-Month Fat-Loss Membership",
        spec: "90-day cardio + strength commitment",
        price: "Confirm on WhatsApp",
        subNote: "90-Day Focus",
        description:
          "Build lasting stamina and body composition progress with 3 months of full access.",
        whatsAppPrefill:
          "Assalam-o-Alaikum The Gymtrek Gym, I'd like details on the 3-Month Strength + Cardio Membership.\n\n- Preferred session: ",
      },
    ],
    faqs: [
      {
        question: "Is cardio included in standard membership or a separate add-on?",
        answer:
          "Message us on WhatsApp and our front desk will share both the standard strength plan and the combined Strength + Cardio package rates.",
      },
    ],
  },
  {
    id: "personal-training",
    slug: "personal-training",
    title: "1-on-1 Personal Training",
    headline: "Dedicated Coaching, Form Mastery & Accountability",
    category: "Personal Coaching",
    status: "active",
    badge: "Fastest Results",
    usp: "Train directly with experienced Gymtrek coaches who build your workout split, correct every rep, and keep you consistent.",
    shortDescription:
      "Skip the guesswork. Get a structured weekly training plan, form correction, and personal accountability tailored to your body.",
    startingPrice: "Custom Plan",
    duration: "1-on-1 Sessions",
    iconName: "ShieldCheck",
    imagePath: "/images/service-pt.jpg",
    ctaLabel: "Book PT Consultation",
    whatsAppPrefill:
      "Assalam-o-Alaikum The Gymtrek Gym, I'd like to inquire about 1-on-1 Personal Training.\n\n- Primary goal (Weight loss / Muscle gain / Beginner guidance): \n- Preferred session (7–11 AM / 5 PM–2 AM): ",
    highlights: [
      { label: "Coaching", value: "Dedicated 1-on-1 Trainer" },
      { label: "Safety", value: "Injury-Free Form Checks" },
      { label: "Structure", value: "Custom Workout Split" },
      { label: "Tracking", value: "Weekly Progress Review" },
    ],
    whatIsIncluded: [
      "Initial fitness, mobility, and goal assessment before designing your program.",
      "Hands-on rep-by-rep form coaching so beginners and intermediates lift safely.",
      "Progressive overload tracking and practical everyday nutrition guidance.",
    ],
    whatWeNeverDo: [
      "Never give cookie-cutter copy-paste routines to every client.",
      "Never rush your session or ignore proper warm-ups and technique.",
    ],
    pricingTiers: [
      {
        name: "Monthly 1-on-1 Coaching",
        spec: "Dedicated trainer + custom workout plan",
        price: "Confirm on WhatsApp",
        subNote: "Most Popular",
        description:
          "Structured personal training sessions tailored to your schedule and fitness level.",
        whatsAppPrefill:
          "Assalam-o-Alaikum The Gymtrek Gym, I'd like to inquire about Monthly 1-on-1 Personal Training.\n\n- Goal & experience level: \n- Preferred time slot: ",
        popular: true,
      },
      {
        name: "Partner / Duo Training (2 Friends)",
        spec: "Train together with 1 dedicated coach",
        price: "Custom Quote",
        subNote: "Train With a Friend",
        description:
          "Share personal coaching accountability with a workout partner at a better per-person rate.",
        whatsAppPrefill:
          "Assalam-o-Alaikum The Gymtrek Gym, we'd like to inquire about Partner / Duo Personal Training for 2 people.\n\n- Preferred time slot: ",
      },
    ],
    faqs: [
      {
        question: "Is personal training suitable for complete beginners?",
        answer:
          "Absolutely. Most of our personal training members start as complete beginners who want safe technique, confidence on machines, and clear structure.",
      },
    ],
  },
  {
    id: "body-transformation",
    slug: "body-transformation",
    title: "12-Week Transformation",
    headline: "Structured Recomposition, Diet & Accountability",
    category: "Transformation",
    status: "active",
    badge: "90-Day Blueprint",
    usp: "Combine strength training, cardio progression, and practical Pakistani-diet nutrition guidance into a disciplined 12-week roadmap.",
    shortDescription:
      "A focused 90-day coaching program built around realistic home meals, structured lifting, and measurable weekly check-ins.",
    startingPrice: "Custom Plan",
    duration: "12 Weeks",
    iconName: "Star",
    imagePath: "/images/service-transformation.jpg",
    ctaLabel: "Start Transformation",
    whatsAppPrefill:
      "Assalam-o-Alaikum The Gymtrek Gym, I'd like details on the 12-Week Body Transformation Program.\n\n- Current goal (Fat loss / Lean bulk / Recomp): \n- Preferred session (7–11 AM / 5 PM–2 AM): ",
    highlights: [
      { label: "Duration", value: "Structured 12 Weeks" },
      { label: "Nutrition", value: "Practical Pakistani Diet" },
      { label: "Training", value: "Strength + Conditioning" },
      { label: "Check-Ins", value: "Measurable Milestones" },
    ],
    whatIsIncluded: [
      "Full 12-week progressive training plan combining weights and conditioning.",
      "Realistic everyday Pakistani meal structure without expensive crash diets.",
      "Bi-weekly strength and body-composition check-ins with your coach.",
    ],
    whatWeNeverDo: [
      "Never recommend unsafe shortcuts or unsustainable starvation plans.",
    ],
    pricingTiers: [
      {
        name: "12-Week Guided Transformation",
        spec: "Full training + practical diet roadmap",
        price: "Confirm on WhatsApp",
        subNote: "Flagship Program",
        description:
          "Our complete 90-day accountability program for visible, sustainable physical transformation.",
        whatsAppPrefill:
          "Assalam-o-Alaikum The Gymtrek Gym, I'd like to enroll in the 12-Week Guided Transformation Program.\n\n- Main goal: \n- Preferred session: ",
        popular: true,
      },
    ],
    faqs: [
      {
        question: "Do I have to eat complicated western meal-prep foods?",
        answer:
          "No. Our nutrition guidance is built around practical everyday Pakistani foods—eggs, chicken, daal, roti/rice portioning, and sustainable protein targets.",
      },
    ],
  },
];

export function getServiceBySlug(slug: string): ServiceItem | undefined {
  return services.find((service) => service.slug === slug);
}

export function getActiveServices(): ServiceItem[] {
  return services.filter((service) => service.status === "active");
}
