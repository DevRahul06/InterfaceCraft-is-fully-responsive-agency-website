import { useEffect } from "react";

/** Animated blocks that should stop running while they are off screen. */
const SELECTORS = [
  ".car-scene",
  ".ribbons",
  ".marquee",
  ".aurora",
  ".speed-lines",
  ".story-bg",
  ".safety-shield",
  ".guarantee",
  ".download-panel",
  ".notify-card",
  ".hero-chips",
  ".hero-phone",
  ".intro",
].join(",");

/**
 * Pauses CSS animations on anything that is scrolled out of view. Looping animations that keep running
 * off screen still cost the compositor a frame budget, which is what makes phones stutter while scrolling.
 * New blocks (route changes, lazy pages) are picked up as they appear.
 */
export const AnimationGovernor = () => {
  useEffect(() => {
    if (!("IntersectionObserver" in window)) return;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) entry.target.classList.toggle("is-offscreen", !entry.isIntersecting);
      },
      { rootMargin: "120px 0px" },
    );
    const seen = new WeakSet<Element>();

    const scan = () => {
      document.querySelectorAll(SELECTORS).forEach((node) => {
        if (seen.has(node)) return;
        seen.add(node);
        observer.observe(node);
      });
    };

    let frame = 0;
    const schedule = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(scan);
    };
    scan();
    const mutations = new MutationObserver(schedule);
    mutations.observe(document.body, { childList: true, subtree: true });

    return () => {
      cancelAnimationFrame(frame);
      mutations.disconnect();
      observer.disconnect();
    };
  }, []);

  return null;
};
