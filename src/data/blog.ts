export type Block = { type: "h2"; text: string } | { type: "p"; text: string } | { type: "ul"; items: string[] };

export type Post = {
  slug: string;
  title: string;
  description: string;
  date: string;
  readMinutes: number;
  tag: string;
  blocks: Block[];
};

export const posts: Post[] = [
  {
    slug: "what-is-curb-rash",
    title: "What is curb rash, and can it be repaired?",
    description:
      "Curb rash is the scrapes and scuffs on alloy wheels from brushing a curb. Learn what causes it, when it is cosmetic, and how it is repaired.",
    date: "2026-12-03",
    readMinutes: 3,
    tag: "Wheels",
    blocks: [
      {
        type: "p",
        text: "Curb rash is the scraping and scuffing that appears on the outer edge of a wheel when it brushes a curb, usually while parking or turning tightly. It is one of the most common kinds of wheel damage.",
      },
      { type: "h2", text: "What causes it" },
      {
        type: "ul",
        items: [
          "Parallel parking close to the curb",
          "Tight turns into driveways and car parks",
          "Low-profile tires that leave the wheel edge exposed",
        ],
      },
      { type: "h2", text: "Is it only cosmetic?" },
      {
        type: "p",
        text: "Light scuffs are cosmetic. Deep gouges, cracks or a wheel that has gone out of shape can affect the tire seal or safety, and need a proper inspection. If the tire is losing air or the car vibrates, have it checked.",
      },
      { type: "h2", text: "How a repair works" },
      {
        type: "p",
        text: "A technician sands the damaged area smooth, fills any gouges, matches the wheel color, then applies a protective clear coat. Light curb rash is a short job that can be done where the car is parked.",
      },
      { type: "h2", text: "How to avoid it" },
      {
        type: "ul",
        items: ["Leave a hand's width between wheel and curb", "Turn wider into tight spots", "Check mirrors when parallel parking"],
      },
    ],
  },
  {
    slug: "does-my-windshield-need-replacing",
    title: "How to know if your windshield needs replacing",
    description:
      "Not every chip means a new windshield. Here is how to tell when a chip can be repaired and when the glass needs to be replaced.",
    date: "2026-12-03",
    readMinutes: 3,
    tag: "Windshield",
    blocks: [
      {
        type: "p",
        text: "A small chip is easy to ignore, but temperature changes and road vibration can turn it into a crack. Acting early often means a quick repair instead of a replacement.",
      },
      { type: "h2", text: "Usually repairable" },
      {
        type: "ul",
        items: [
          "A chip smaller than a coin",
          "A short crack, roughly under a few inches",
          "Damage outside the driver's direct line of sight",
        ],
      },
      { type: "h2", text: "Usually needs replacement" },
      {
        type: "ul",
        items: [
          "Long or spreading cracks",
          "Damage at the edge of the glass",
          "Damage directly in the driver's view",
          "Multiple chips close together",
        ],
      },
      { type: "h2", text: "What to do right away" },
      {
        type: "p",
        text: "Keep the chip clean and dry, avoid slamming doors, and avoid blasting hot or cold air at the glass. A clear tape patch over the chip keeps dirt out until it is repaired.",
      },
    ],
  },
  {
    slug: "protect-your-car-in-summer-heat",
    title: "Protecting your car's paint, tires and interior in summer heat",
    description:
      "Heat and sun are hard on paint, tires and interiors. These simple habits and services keep your car looking and performing its best.",
    date: "2026-12-03",
    readMinutes: 3,
    tag: "Seasonal",
    blocks: [
      {
        type: "p",
        text: "Strong sun and high temperatures wear a car faster than most people expect. A few habits make a real difference.",
      },
      { type: "h2", text: "Paint" },
      {
        type: "p",
        text: "UV light fades paint and dulls the clear coat. Wash regularly, park in shade when you can, and keep a polish or protective coat on the paint.",
      },
      { type: "h2", text: "Tires" },
      {
        type: "p",
        text: "Hot roads raise tire pressure and speed up wear. Check pressure when the tires are cold, and look for cracks in the sidewall.",
      },
      { type: "h2", text: "Interior and glass" },
      {
        type: "p",
        text: "Window tint cuts UV and heat inside the cabin and protects the dashboard and seats from fading. A sunshade helps when parked.",
      },
    ],
  },
  {
    slug: "how-mobile-car-repair-works",
    title: "How mobile car repair works, from booking to finished job",
    description:
      "Mobile car repair brings the technician to your address. See how booking, payment, live chat and progress tracking work in the Scuff app.",
    date: "2026-12-03",
    readMinutes: 2,
    tag: "How it works",
    blocks: [
      {
        type: "p",
        text: "Mobile repair means the technician comes to your home, office or wherever your car is parked. There is no drop-off and no waiting room.",
      },
      { type: "h2", text: "From booking to done" },
      {
        type: "ul",
        items: [
          "Choose a service and add your car",
          "Pick ASAP or a time that suits you",
          "Pay up front in the app",
          "A nearby technician accepts and heads to you",
          "Chat with them and follow each repair stage",
        ],
      },
      { type: "h2", text: "What if nobody is available?" },
      {
        type: "p",
        text: "In Scuff we search for a technician for up to 3 minutes. If nobody accepts, your payment is refunded automatically.",
      },
    ],
  },
];
