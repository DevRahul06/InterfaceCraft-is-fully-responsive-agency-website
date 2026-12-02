import { Link } from "react-router-dom";
import { ArrowUpRight, Play } from "lucide-react";
import { site } from "../data/site";

const AppleMark = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden>
    <path d="M16.37 12.6c-.02-2.2 1.8-3.26 1.88-3.31-1.02-1.5-2.62-1.7-3.19-1.73-1.35-.14-2.65.8-3.34.8-.69 0-1.75-.78-2.88-.76-1.48.02-2.85.86-3.61 2.19-1.54 2.67-.39 6.62 1.1 8.79.73 1.06 1.6 2.25 2.74 2.21 1.1-.04 1.51-.71 2.84-.71 1.32 0 1.69.71 2.85.69 1.18-.02 1.93-1.08 2.65-2.14.84-1.23 1.18-2.42 1.2-2.48-.03-.01-2.3-.88-2.24-3.55ZM14.2 6.1c.6-.73 1.01-1.75.9-2.76-.87.04-1.92.58-2.54 1.3-.56.65-1.05 1.69-.92 2.68.97.07 1.96-.49 2.56-1.22Z" />
  </svg>
);

type BadgeProps = { href: string; small: string; label: string; icon: React.ReactNode };

const Badge = ({ href, small, label, icon }: BadgeProps) => {
  const content = (
    <>
      {icon}
      <span>
        <small>{small}</small>
        <strong>{label}</strong>
      </span>
      <ArrowUpRight size={14} />
    </>
  );
  return href ? (
    <a className="store-button" href={href} target="_blank" rel="noreferrer">
      {content}
    </a>
  ) : (
    <Link className="store-button" to="/download">
      {content}
    </Link>
  );
};

/** App Store and Google Play badges. Without store URLs they open the /download page. */
export const StoreBadges = ({ className = "" }: { className?: string }) => (
  <div className={`store-actions ${className}`}>
    <Badge href={site.appStoreUrl} small="Download on the" label="App Store" icon={<AppleMark />} />
    <Badge
      href={site.playStoreUrl}
      small="Get it on"
      label="Google Play"
      icon={<Play size={18} fill="currentColor" />}
    />
  </div>
);
