import { Suspense, useEffect, useRef, useState } from "react";
import { Link, NavLink, Outlet, useLocation } from "react-router-dom";
import {
  AnimatePresence,
  motion,
  useReducedMotion,
  useScroll,
  useSpring,
} from "framer-motion";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { companyLinks, exploreLinks, legalLinks, navLinks, site } from "../data/site";
import { CookieBanner } from "./CookieBanner";
import { CursorGlow } from "./CursorGlow";
import { AnimationGovernor } from "./AnimationGovernor";
import { Intro } from "./Intro";
import { useLiteMotion } from "../hooks/useLiteMotion";
import { SmoothScroll } from "./SmoothScroll";
import { TrackRail } from "./TrackRail";
import { Magnetic } from "./Magnetic";
import { PromoBar } from "./PromoBar";
import { StoreBadges } from "./StoreBadges";

const Brand = ({ small = false }: { small?: boolean }) => (
  <Link
    className={`brand${small ? " brand-small" : ""}`}
    to="/"
    aria-label={`${site.legalName} home`}
  >
    <img
      className="brand-logo"
      src="/logo-192.webp"
      alt=""
      width={40}
      height={40}
    />
    {site.name}
  </Link>
);

const ScrollProgress = () => {
  const { scrollYProgress } = useScroll();
  const lite = useLiteMotion();
  // A spring costs JS work on every scroll frame; phones get the raw value.
  const smooth = useSpring(scrollYProgress, {
    stiffness: 140,
    damping: 28,
    mass: 0.4,
  });
  const scaleX = lite ? scrollYProgress : smooth;
  return (
    <motion.div
      className="scroll-progress"
      style={{ scaleX }}
      aria-hidden="true"
    />
  );
};

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const { pathname } = useLocation();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => setOpen(false), [pathname]);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <>
      <header className={`site-nav${scrolled || open ? " is-scrolled" : ""}`}>
        <Brand />
        <nav className="nav-links" aria-label="Main">
          {navLinks.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              end={link.to === "/"}
              className={({ isActive }) => (isActive ? "active" : "")}
            >
              {({ isActive }) => (
                <>
                  {isActive && (
                    <motion.span
                      layoutId="nav-active"
                      className="nav-active"
                      transition={{ type: "spring", stiffness: 420, damping: 36 }}
                    />
                  )}
                  <span className="nav-label">{link.label}</span>
                </>
              )}
            </NavLink>
          ))}
        </nav>
        <div className="nav-actions">
          <Magnetic strength={0.2}>
            <Link className="nav-pill" to="/download">
              Download app <ArrowUpRight size={13} />
            </Link>
          </Magnetic>
          <button
            type="button"
            className="menu-button"
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            aria-controls="mobile-menu"
            onClick={() => setOpen((value) => !value)}
          >
            {open ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </header>

      {/* Sibling of the header: a backdrop-filter on the header would trap this fixed menu. */}
      <AnimatePresence>
        {open && (
          <motion.nav
            id="mobile-menu"
            className="mobile-menu"
            aria-label="Mobile"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
          >
            {navLinks.map((link, index) => (
              <motion.div
                key={link.to}
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  delay: 0.05 + index * 0.05,
                  duration: 0.4,
                  ease: [0.22, 1, 0.36, 1],
                }}
              >
                <NavLink
                  to={link.to}
                  end={link.to === "/"}
                  className={({ isActive }) => (isActive ? "active" : "")}
                >
                  {link.label}
                </NavLink>
              </motion.div>
            ))}
            <Link className="cta-button" to="/download">
              Download the app <ArrowUpRight size={16} />
            </Link>
          </motion.nav>
        )}
      </AnimatePresence>
    </>
  );
};

const Footer = () => (
  <footer className="site-footer">
    <div className="footer-top">
      <div className="footer-brand">
        <Brand small />
        <p>{site.description}</p>
        <StoreBadges />
      </div>
      <nav className="footer-col" aria-label="Explore">
        <h2>Explore</h2>
        {exploreLinks.map((link) => (
          <Link key={link.to} to={link.to}>
            {link.label}
          </Link>
        ))}
      </nav>
      <nav className="footer-col" aria-label="Company">
        <h2>Company</h2>
        {companyLinks.map((link) => (
          <Link key={link.to} to={link.to}>
            {link.label}
          </Link>
        ))}
      </nav>
      <nav className="footer-col" aria-label="Legal">
        <h2>Legal</h2>
        {legalLinks.map((link) => (
          <Link key={link.to} to={link.to}>
            {link.label}
          </Link>
        ))}
      </nav>
      <div className="footer-col">
        <h2>Contact</h2>
        <a href={`mailto:${site.contact.email}`}>{site.contact.email}</a>
        {site.contact.phone && (
          <a href={`tel:${site.contact.phone.replace(/\s/g, "")}`}>
            {site.contact.phone}
          </a>
        )}
        {site.contact.hours && <span>{site.contact.hours}</span>}
      </div>
    </div>
    <div className="footer-wordmark" aria-hidden="true">
      SCUFF
    </div>
    <div className="footer-bottom">
      <span>
        © {new Date().getFullYear()} {site.legalName.toUpperCase()}
      </span>
      <span>MORE THAN A COLOR. A MINDSET.</span>
    </div>
  </footer>
);

/** Orange curtain that lifts off the new page on every route change (not on first load). */
const PageWipe = () => {
  const { pathname } = useLocation();
  const reduce = useReducedMotion();
  const initialPath = useRef(pathname);
  const navigated = useRef(false);
  if (pathname !== initialPath.current) navigated.current = true;
  if (!navigated.current || reduce) return null;
  return (
    <motion.div
      key={pathname}
      className="page-wipe"
      aria-hidden="true"
      initial={{ y: "0%" }}
      animate={{ y: "-100%" }}
      transition={{ duration: 0.85, delay: 0.1, ease: [0.76, 0, 0.24, 1] }}
    >
      <img src="/logo-192.webp" alt="" width={72} height={72} />
    </motion.div>
  );
};

export const Layout = () => {
  const { pathname } = useLocation();
  const reduce = useReducedMotion();

  return (
    <>
      <a className="skip-link" href="#content">
        Skip to content
      </a>
      <AnimationGovernor />
      <Intro />
      <PageWipe />
      <TrackRail />
      <SmoothScroll />
      <div className="grain" aria-hidden="true" />
      <CursorGlow />
      {pathname !== "/" && <div className="page-aura" aria-hidden="true" />}
      <ScrollProgress />
      <PromoBar />
      <Navbar />
      <AnimatePresence mode="wait" initial={false}>
        <motion.main
          id="content"
          key={pathname}
          initial={reduce ? false : { opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          exit={reduce ? undefined : { opacity: 0 }}
          transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
        >
          <Suspense fallback={<div className="page-loading" aria-busy="true" />}>
            <Outlet />
          </Suspense>
        </motion.main>
      </AnimatePresence>
      <Footer />
      <CookieBanner />
    </>
  );
};
