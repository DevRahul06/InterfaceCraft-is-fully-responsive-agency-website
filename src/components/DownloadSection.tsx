import { QRCodeSVG } from "qrcode.react";
import { motion, useReducedMotion } from "framer-motion";
import { Check, MapPin, MessageCircle, Smartphone } from "lucide-react";
import { site } from "../data/site";
import { Reveal } from "./Reveal";
import { SectionHeading } from "./SectionHeading";
import { StoreBadges } from "./StoreBadges";

const screens = [
  {
    title: "Book",
    kicker: "CURB RASH",
    lines: ["Honda Civic · 2021", "Today · ASAP", "Pay $49.00"],
    icon: Smartphone,
  },
  {
    title: "Track",
    kicker: "TECHNICIAN ON THE WAY",
    lines: ["Arriving in 12 min", "Repair progress live", "Inspection → Quality check"],
    icon: MapPin,
  },
  {
    title: "Chat",
    kicker: "YOUR TECHNICIAN",
    lines: ["“I’m parked outside.”", "“See you in 2 minutes.”", "Photos before and after"],
    icon: MessageCircle,
  },
];

const ScreenCard = ({ screen, index }: { screen: (typeof screens)[number]; index: number }) => {
  const reduce = useReducedMotion();
  const Icon = screen.icon;
  return (
    <motion.div
      className="mini-phone"
      initial={reduce ? false : { opacity: 0, y: 40, rotate: index === 1 ? 0 : index === 0 ? -5 : 5 }}
      whileInView={{ opacity: 1, y: 0, rotate: index === 1 ? 0 : index === 0 ? -4 : 4 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.7, delay: index * 0.12, ease: [0.22, 1, 0.36, 1] }}
      whileHover={reduce ? undefined : { y: -8 }}
    >
      <span className="mini-notch" />
      <span className="screen-kicker">{screen.kicker}</span>
      <h3>
        <Icon size={18} /> {screen.title}
      </h3>
      <ul>
        {screen.lines.map((line) => (
          <li key={line}>
            <Check size={12} /> {line}
          </li>
        ))}
      </ul>
    </motion.div>
  );
};

type DownloadSectionProps = { standalone?: boolean };

export const DownloadSection = ({ standalone = false }: DownloadSectionProps) => (
  <section className="page-section download" id="download" aria-labelledby="download-title">
    <div className="download-panel">
      <div className="download-copy">
        <SectionHeading
          as={standalone ? "h1" : "h2"}
          align="left"
          eyebrow="Get the app"
          title="Book your technician in the *Scuff app*."
          lead="Everything happens in the app: booking, payment, live chat and progress updates."
        />
        <Reveal delay={0.1}>
          <StoreBadges />
        </Reveal>
        <Reveal delay={0.2}>
          <div className="qr-block">
            <div className="qr-code" aria-hidden="true">
              <QRCodeSVG value={`${site.url}/download`} size={96} bgColor="#ffffff" fgColor="#0b0b0b" level="M" marginSize={2} />
            </div>
            <p>
              <strong>Scan to download</strong>
              Point your phone camera at the code to open the download page.
            </p>
          </div>
        </Reveal>
      </div>
      <div className="mini-phones" aria-label="App screenshots">
        {screens.map((screen, index) => (
          <ScreenCard key={screen.title} screen={screen} index={index} />
        ))}
      </div>
    </div>
  </section>
);
