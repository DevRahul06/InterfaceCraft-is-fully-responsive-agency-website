import type { LucideIcon } from "lucide-react";
import { Reveal, type RevealVariant } from "./Reveal";
import { SpotlightCard } from "./ui/SpotlightCard";

type IconCardsProps = {
  items: { icon: LucideIcon; title: string; body: string }[];
  columns?: "three" | "four";
};

/** Cards in a row come from different sides, so the grid arrives as a fan instead of a block. */
const variants: RevealVariant[] = ["left", "up", "right"];

export const IconCards = ({ items, columns = "three" }: IconCardsProps) => (
  <ul className={`icon-cards cols-${columns}`}>
    {items.map((item, index) => {
      const Icon = item.icon;
      return (
        <Reveal as="li" key={item.title} delay={(index % 3) * 0.09} variant={variants[index % 3]}>
          <SpotlightCard className="icon-card">
            <span className="step-icon">
              <Icon size={22} />
            </span>
            <h3>{item.title}</h3>
            <p>{item.body}</p>
          </SpotlightCard>
        </Reveal>
      );
    })}
  </ul>
);
