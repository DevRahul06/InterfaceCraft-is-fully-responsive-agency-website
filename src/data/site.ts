import {
  CalendarClock,
  CarFront,
  CreditCard,
  MapPinCheck,
  Wrench,
  type LucideIcon,
} from "lucide-react";

/* ------------------------------------------------------------------ */
/*  Site configuration — edit the values here, not in the components.  */
/* ------------------------------------------------------------------ */

type SiteConfig = {
  name: string;
  legalName: string;
  tagline: string;
  description: string;
  url: string;
  apiUrl: string;
  appStoreUrl: string;
  playStoreUrl: string;
  partnerAppUrl: string;
  contactEndpoint: string;
  contact: { email: string; phone: string; hours: string };
};

export const site: SiteConfig = {
  name: "Scuff",
  legalName: "Scuff Auto Service",
  tagline: "Speed. Precision. Performance.",
  description:
    "Scuff sends a vetted technician to your location for wheel, windshield, paint, tint, tire and detailing work. Book in the app, pay up front, chat live.",
  /** Public site URL, used for QR codes and SEO tags. */
  url: (import.meta.env.VITE_SITE_URL as string | undefined) ?? "http://localhost:5174",
  /** Backend base URL, used to load the live policy text. */
  apiUrl: (import.meta.env.VITE_API_URL as string | undefined) ?? "http://localhost:5000/api/v1",
  /** Store links. While these are empty the badges point to /download. */
  appStoreUrl: (import.meta.env.VITE_APP_STORE_URL as string | undefined) ?? "",
  playStoreUrl: (import.meta.env.VITE_PLAY_STORE_URL as string | undefined) ?? "",
  partnerAppUrl: (import.meta.env.VITE_PARTNER_APP_URL as string | undefined) ?? "",
  /** If set, the contact form POSTs JSON here; otherwise it opens the visitor's mail app. */
  contactEndpoint: (import.meta.env.VITE_CONTACT_ENDPOINT as string | undefined) ?? "",
  contact: {
    email: "hello@scuff.app",
    // Leave empty to hide the line on the Contact page.
    phone: "",
    hours: "",
  },
};

/* ------------------------------------------------------------------ */
/*  Navigation                                                         */
/* ------------------------------------------------------------------ */

export type NavLink = { to: string; label: string };

export const navLinks: NavLink[] = [
  { to: "/", label: "Home" },
  { to: "/how-it-works", label: "How it works" },
  { to: "/services", label: "Services" },
  { to: "/pricing", label: "Pricing" },
  { to: "/partners", label: "Partners" },
  { to: "/blog", label: "Blog" },
  { to: "/contact", label: "Contact" },
];

export const exploreLinks: NavLink[] = [
  { to: "/", label: "Home" },
  { to: "/how-it-works", label: "How it works" },
  { to: "/services", label: "Services" },
  { to: "/pricing", label: "Pricing" },
  { to: "/quote", label: "Get a quote" },
  { to: "/faq", label: "FAQ" },
];

export const companyLinks: NavLink[] = [
  { to: "/about", label: "About us" },
  { to: "/safety", label: "Safety & trust" },
  { to: "/service-area", label: "Service area" },
  { to: "/partners", label: "Become a partner" },
  { to: "/blog", label: "Car-care blog" },
  { to: "/contact", label: "Contact" },
];

export const legalLinks: NavLink[] = [
  { to: "/legal/privacy-policy", label: "Privacy Policy" },
  { to: "/legal/terms", label: "Terms & Conditions" },
  { to: "/legal/refund-and-cancellation", label: "Refund & Cancellation" },
];

/* ------------------------------------------------------------------ */
/*  How it works                                                       */
/* ------------------------------------------------------------------ */

export type Step = { title: string; body: string; icon: LucideIcon };

export const steps: Step[] = [
  {
    title: "Choose a service",
    body: "Pick what your car needs, from curb rash and chip repair to a full detail. The price is shown before you book.",
    icon: Wrench,
  },
  {
    title: "Add your car",
    body: "Select your vehicle and the address where it is parked. The VIN is optional.",
    icon: CarFront,
  },
  {
    title: "Pick a time",
    body: "Go ASAP, choose today, or schedule for later. We check that technicians are available near you first.",
    icon: CalendarClock,
  },
  {
    title: "Pay up front",
    body: "Pay securely in the app. The price you saw is the price you pay, with any promo code applied.",
    icon: CreditCard,
  },
  {
    title: "The technician comes to you",
    body: "A vetted technician nearby accepts your job and arrives at your location. Chat with them and follow the progress live.",
    icon: MapPinCheck,
  },
];

export const searchGuarantee = {
  minutes: 3,
  text: "After you pay we look for a nearby technician for up to 3 minutes. If nobody accepts, your payment is refunded automatically and you are notified in the app.",
};

/* ------------------------------------------------------------------ */
/*  Services catalog                                                   */
/*  Mirrors the backend seed catalog. Prices are the "starting from"   */
/*  amounts in USD; duration and inclusions are marketing estimates.   */
/* ------------------------------------------------------------------ */

export type SubService = {
  name: string;
  description: string;
  from: number;
  duration: string;
  included: string[];
};

export type ServiceCategory = {
  slug: string;
  name: string;
  summary: string;
  items: SubService[];
};

export const catalog: ServiceCategory[] = [
  {
    slug: "wheel-repair",
    name: "Wheel Repair",
    summary: "Curb rash, cracks and refinishing for your wheels.",
    items: [
      {
        name: "Curb Rash",
        description: "Remove scuffs and scrapes for a smooth finish.",
        from: 49,
        duration: "45–60 min",
        included: ["Surface sanding and fill", "Color-matched touch-up", "Clear coat finish"],
      },
      {
        name: "Cracked Wheel",
        description: "Restore strength and appearance.",
        from: 89,
        duration: "1.5–2 hrs",
        included: ["Crack inspection", "Structural repair", "Refinish and clear coat"],
      },
      {
        name: "Refinish Color",
        description: "Give your wheels a fresh new look.",
        from: 129,
        duration: "2–3 hrs",
        included: ["Full strip and prep", "New color application", "Protective clear coat"],
      },
    ],
  },
  {
    slug: "windshield",
    name: "Windshield",
    summary: "Chip repair and full glass replacement.",
    items: [
      {
        name: "Chip Repair",
        description: "Fix small chips before they spread.",
        from: 39,
        duration: "30 min",
        included: ["Chip clean-out", "Resin injection", "Cure and polish"],
      },
      {
        name: "Replace Window",
        description: "Replace a cracked side or rear window.",
        from: 149,
        duration: "1–2 hrs",
        included: ["Old glass removal", "New glass fitting", "Debris clean-up"],
      },
      {
        name: "Replace Windshield",
        description: "Full windshield replacement.",
        from: 249,
        duration: "2–3 hrs",
        included: ["Old windshield removal", "New windshield and seal", "Safe-drive wait guidance"],
      },
    ],
  },
  {
    slug: "scratch-repair",
    name: "Scratch Repair",
    summary: "Buff out scratches and restore your paint.",
    items: [
      {
        name: "Bumper Repair",
        description: "Repair scuffs and cracks on your bumper.",
        from: 89,
        duration: "1.5–2 hrs",
        included: ["Damage assessment", "Fill and sand", "Paint match and blend"],
      },
      {
        name: "Scratch Removal",
        description: "Buff out surface-level scratches.",
        from: 59,
        duration: "45–60 min",
        included: ["Panel clean", "Compound and buff", "Gloss finish"],
      },
      {
        name: "Paint Touch-Up",
        description: "Blend touch-up paint into a scratch or chip.",
        from: 69,
        duration: "45 min",
        included: ["Color matching", "Spot paint", "Clear coat blend"],
      },
      {
        name: "Buff & Polish",
        description: "Restore shine with a full buff and polish.",
        from: 79,
        duration: "1–2 hrs",
        included: ["Panel decontamination", "Multi-stage polish", "Gloss finish"],
      },
    ],
  },
  {
    slug: "car-wash",
    name: "Car Wash & Detail",
    summary: "Exterior and interior cleaning packages.",
    items: [
      {
        name: "Wash & Vacuum",
        description: "Exterior wash and interior vacuum.",
        from: 25,
        duration: "30–45 min",
        included: ["Hand wash and dry", "Interior vacuum", "Window clean"],
      },
      {
        name: "Full Detail",
        description: "Complete interior and exterior detailing.",
        from: 99,
        duration: "2–3 hrs",
        included: ["Deep exterior clean", "Interior shampoo and wipe-down", "Dressing and finish"],
      },
      {
        name: "Headlight Restoration",
        description: "Restore clarity to foggy headlights.",
        from: 45,
        duration: "45 min",
        included: ["Sand and polish", "UV protective coat", "Both headlights"],
      },
    ],
  },
  {
    slug: "window-tint",
    name: "Window Tint",
    summary: "Professional tint for privacy and UV protection.",
    items: [
      {
        name: "Tint Removal",
        description: "Safely remove existing window tint.",
        from: 49,
        duration: "1 hr",
        included: ["Film removal", "Adhesive clean-up", "Glass clean"],
      },
      {
        name: "Tint Installation",
        description: "Professional tint film installation.",
        from: 129,
        duration: "2–3 hrs",
        included: ["Glass prep", "Precision-cut film", "Bubble-free finish"],
      },
    ],
  },
  {
    slug: "tire-services",
    name: "Tire Services",
    summary: "Repair and replacement without a trip to the shop.",
    items: [
      {
        name: "Tire Repair",
        description: "Patch a punctured tire.",
        from: 29,
        duration: "30 min",
        included: ["Puncture inspection", "Patch and seal", "Pressure check"],
      },
      {
        name: "Tire Replacement",
        description: "Replace a worn or damaged tire.",
        from: 159,
        duration: "45–60 min",
        included: ["Tire removal and mounting", "Balancing", "Pressure check"],
      },
    ],
  },
];

/* ------------------------------------------------------------------ */
/*  Pricing & transparency                                             */
/* ------------------------------------------------------------------ */

export const pricingPoints = [
  {
    title: "Up-front pricing",
    body: "You see the price of the service before you book. There are no hourly rates and no surprise add-ons after the work starts.",
  },
  {
    title: "You pay in the app",
    body: "Payment is taken securely when you confirm your booking. Receipts and invoices are emailed to you.",
  },
  {
    title: "Promo codes",
    body: "Enter a promo code before you pay and the discount is applied to your total. Offers appear in the app.",
  },
  {
    title: "Taxes",
    body: "Where taxes apply, they are shown on the booking summary before you pay.",
  },
  {
    title: "Automatic refund",
    body: "If no technician is found within 3 minutes, your payment is refunded automatically. Cancel a paid booking before the service starts and you are refunded in full.",
  },
  {
    title: "Not happy with the result?",
    body: "Within 3 days of completion you can request a refund with photos. We can send the technician back to redo the work.",
  },
];

/* ------------------------------------------------------------------ */
/*  FAQ                                                                */
/* ------------------------------------------------------------------ */

export type Faq = { question: string; answer: string; group: "Booking" | "Payments" | "Service" };

export const faqs: Faq[] = [
  {
    group: "Booking",
    question: "How do I book a service?",
    answer:
      "Open the Scuff app, choose a service, add your car and address, pick ASAP or a time, then pay. A nearby technician accepts your job and heads to you.",
  },
  {
    group: "Booking",
    question: "How do I cancel a booking?",
    answer:
      "Open the booking in the app and tap Cancel before the service starts. If you had already paid, you are refunded in full.",
  },
  {
    group: "Booking",
    question: "Can I reschedule?",
    answer:
      "Cancel the booking for a full refund and book again for the time you want. Scheduled bookings can be made ahead of time, so you can choose a new slot.",
  },
  {
    group: "Booking",
    question: "Where do you operate?",
    answer:
      "We are growing city by city. Before you pay, the app checks whether technicians are available near your address, and tells you if none are.",
  },
  {
    group: "Booking",
    question: "What if I am not home?",
    answer:
      "Chat with your technician in the app to agree where the car is parked and how to reach it. The car needs to be accessible at the booking address.",
  },
  {
    group: "Payments",
    question: "What happens if no technician is found?",
    answer:
      "We search for up to 3 minutes. If nobody accepts, your payment is refunded automatically and you get a notification. You do not need to contact anyone.",
  },
  {
    group: "Payments",
    question: "How do refunds work and how long do they take?",
    answer:
      "Refunds go back to the card you paid with. We issue them right away, and your bank usually shows the money within 5 to 10 business days.",
  },
  {
    group: "Payments",
    question: "Is anything charged before my booking is confirmed?",
    answer:
      "You pay when you confirm the booking, and the price shown is the price you pay. If no technician accepts, you are refunded automatically.",
  },
  {
    group: "Service",
    question: "What if I am not satisfied with the work?",
    answer:
      "Within 3 days of completion you can send a refund request in the app with photos. Our team reviews it and can arrange a redo or a refund.",
  },
  {
    group: "Service",
    question: "Do I need to give my VIN?",
    answer:
      "No. The VIN is optional. Your car's make, model and year are enough to book.",
  },
];

/* ------------------------------------------------------------------ */
/*  Fallback policy text, shown only when the backend is unreachable.  */
/* ------------------------------------------------------------------ */

export type PolicyKey = "privacy-policy" | "terms" | "refund-and-cancellation";

export const policyMeta: Record<
  PolicyKey,
  { apiType: string; title: string; fallback: string }
> = {
  "privacy-policy": {
    apiType: "privacy_policy",
    title: "Privacy Policy",
    fallback:
      "<p>Our full Privacy Policy is available in the Scuff app and from our team on request. It explains what information we collect to run your booking, how it is used and how you can contact us about it.</p>",
  },
  terms: {
    apiType: "terms_and_conditions",
    title: "Terms & Conditions",
    fallback:
      "<p>Our full Terms and Conditions are available in the Scuff app and from our team on request.</p>",
  },
  "refund-and-cancellation": {
    apiType: "cancellation_policy",
    title: "Refund & Cancellation Policy",
    fallback:
      "<p>If no technician accepts your booking within 3 minutes, your payment is refunded automatically. Paid bookings cancelled before the service starts are refunded in full. If you are not satisfied with completed work, you can request a refund in the app within 3 days of completion.</p>",
  },
};

/** Photo for each service category (public/photos). */
export const categoryPhotos: Record<string, { src: string; alt: string; position: string }> = {
  "wheel-repair": { src: "/photos/wheel.webp", alt: "A technician repairing curb rash on an alloy wheel", position: "60% 50%" },
  windshield: { src: "/photos/glass.webp", alt: "Repairing a chip in a windshield", position: "40% 50%" },
  "scratch-repair": { src: "/photos/detail.webp", alt: "Polishing a glossy black car panel", position: "50% 50%" },
  "car-wash": { src: "/photos/detail.webp", alt: "Polishing a glossy black car panel", position: "30% 40%" },
  "window-tint": { src: "/photos/glass.webp", alt: "Car glass at sunset", position: "80% 40%" },
  "tire-services": { src: "/photos/wheel.webp", alt: "A car wheel and tire", position: "20% 70%" },
};
