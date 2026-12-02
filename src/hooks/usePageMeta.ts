import { useEffect } from "react";
import { site } from "../data/site";

const setTag = (selector: string, attribute: "name" | "property", key: string, value: string) => {
  let el = document.head.querySelector<HTMLMetaElement>(selector);
  if (!el) {
    el = document.createElement("meta");
    el.setAttribute(attribute, key);
    document.head.appendChild(el);
  }
  el.setAttribute("content", value);
};

/** Sets the title, description, canonical URL and Open Graph tags for the current page. */
export const usePageMeta = (title: string, description: string = site.description, path = window.location.pathname) => {
  useEffect(() => {
    const fullTitle = path === "/" ? `${site.legalName} — ${site.tagline}` : `${title} | ${site.legalName}`;
    const url = `${site.url}${path}`;
    document.title = fullTitle;
    setTag('meta[name="description"]', "name", "description", description);
    setTag('meta[property="og:title"]', "property", "og:title", fullTitle);
    setTag('meta[property="og:description"]', "property", "og:description", description);
    setTag('meta[property="og:url"]', "property", "og:url", url);
    setTag('meta[property="og:image"]', "property", "og:image", `${site.url}/og-image.png`);

    let canonical = document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]');
    if (!canonical) {
      canonical = document.createElement("link");
      canonical.rel = "canonical";
      document.head.appendChild(canonical);
    }
    canonical.href = url;
  }, [title, description, path]);
};
