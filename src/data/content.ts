import {
  BadgeCheck,
  Banknote,
  CalendarCheck,
  FileCheck2,
  MessageCircle,
  ShieldCheck,
  Star,
  UserRoundCheck,
  Wallet,
  type LucideIcon,
} from "lucide-react";

type IconPoint = { icon: LucideIcon; title: string; body: string };

/* ------------------------------------------------------------------ */
/*  Safety & trust                                                     */
/* ------------------------------------------------------------------ */

export const safetyPoints: IconPoint[] = [
  {
    icon: UserRoundCheck,
    title: "Vetted technicians",
    body: "Every technician applies with a profile, vehicle and skills. Our team reviews and approves each one before they can receive a job.",
  },
  {
    icon: FileCheck2,
    title: "Verified documents",
    body: "Identity and work documents are checked and verified by our team before a technician goes live.",
  },
  {
    icon: Star,
    title: "Ratings you can see",
    body: "After every job you can rate your technician and leave a review with tags and photos. Ratings shape who gets more work.",
  },
  {
    icon: ShieldCheck,
    title: "Satisfaction protection",
    body: "Not happy? Within 3 days of completion send a refund request with photos. We can send the technician back to redo the work, or refund you.",
  },
  {
    icon: Wallet,
    title: "Safe payments",
    body: "You pay securely in the app. Technicians never ask for cash or card details at your door.",
  },
  {
    icon: MessageCircle,
    title: "In-app chat and support",
    body: "Talk to your technician in the app, and reach our support team any time something is not right.",
  },
];

/* ------------------------------------------------------------------ */
/*  Vehicle help                                                       */
/* ------------------------------------------------------------------ */

export const vehicleHelp = {
  vinNote:
    "Your VIN is optional. Make, model and year are enough to book. If you add it, it helps your technician confirm the exact vehicle.",
  supported: [
    "Cars, SUVs, crossovers and pickups",
    "Wheel, tire, glass, paint, tint and detailing services",
    "Service happens at your address, so no trailer or garage is needed",
  ],
  notSure: "Not sure your car is covered? The app tells you before you pay whether a technician is available for your vehicle and address.",
};

/* ------------------------------------------------------------------ */
/*  Service area                                                       */
/*  Add launched cities here, e.g. ["Austin, TX", "Ahmedabad"].        */
/* ------------------------------------------------------------------ */

export const serviceCities: string[] = [];

/* ------------------------------------------------------------------ */
/*  Reviews and gallery                                                */
/*  Real content only. Empty arrays hide the sections.                 */
/* ------------------------------------------------------------------ */

export type Review = { name: string; rating: number; quote: string; service: string };
export type GalleryItem = { title: string; service: string; before: string; after: string };

export const reviews: Review[] = [];
export const gallery: GalleryItem[] = [];

/* ------------------------------------------------------------------ */
/*  Promotion banner. Set `promo` to show a site-wide offer.           */
/* ------------------------------------------------------------------ */

export type Promo = { id: string; text: string; code: string };
export const promo: Promo | null = null;

/* ------------------------------------------------------------------ */
/*  Partners                                                           */
/* ------------------------------------------------------------------ */

export const partnerBenefits: IconPoint[] = [
  {
    icon: CalendarCheck,
    title: "Work when you want",
    body: "Go online when you are free and accept the jobs that suit you, or take scheduled work for later in the week.",
  },
  {
    icon: Banknote,
    title: "Keep most of the price",
    body: "Partners keep 75% to 85% of the service price. Your share depends on your rating and number of reviews, so great work earns more.",
  },
  {
    icon: BadgeCheck,
    title: "Jobs come to you",
    body: "No marketing and no chasing customers. Nearby jobs for your skills arrive as requests in the partner app, already paid by the customer.",
  },
  {
    icon: Wallet,
    title: "Clear payouts",
    body: "Earnings are held for 3 days, then you can withdraw them. Anything left is paid out automatically after 7 days to your bank through Stripe.",
  },
];

export const partnerRequirements = [
  "Skills in the services you choose to offer",
  "A vehicle to travel to customers",
  "Identity and work documents for verification",
  "A bank account for payouts",
  "A smartphone with the Scuff partner app",
];

export const partnerSteps = [
  { title: "Create your profile", body: "Add your details, experience and a short bio." },
  { title: "Upload documents", body: "Submit your documents so our team can verify you." },
  { title: "Add your vehicle", body: "Tell us what you drive to reach customers." },
  { title: "Choose your services", body: "Pick the services you are skilled to do." },
  { title: "Set your availability", body: "Decide when you are online for jobs." },
  { title: "Add bank details", body: "Connect your bank through Stripe to get paid." },
];

export const payoutRules = [
  { label: "Hold", value: "3 days", note: "Earnings from a completed job are held for 3 days." },
  { label: "Withdraw", value: "Any time after", note: "Once released, withdraw your available balance." },
  { label: "Auto payout", value: "7 days", note: "Anything not withdrawn is paid to your bank automatically." },
];

/* ------------------------------------------------------------------ */
/*  About                                                              */
/* ------------------------------------------------------------------ */

export const aboutValues = [
  { title: "Speed", body: "Book in a minute. A technician comes to you, so your day does not stop for a repair." },
  { title: "Precision", body: "Vetted technicians, clear prices and live progress, so you know what is happening and what you will pay." },
  { title: "Performance", body: "Your car back to its best, with a refund or a redo if the result is not right." },
];
