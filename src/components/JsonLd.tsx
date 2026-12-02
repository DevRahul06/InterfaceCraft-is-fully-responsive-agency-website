import { useEffect } from "react";

/** Injects a JSON-LD block into <head> for the lifetime of the page. */
export const JsonLd = ({ id, data }: { id: string; data: object }) => {
  useEffect(() => {
    const script = document.createElement("script");
    script.type = "application/ld+json";
    script.id = `ld-${id}`;
    script.text = JSON.stringify(data);
    document.head.appendChild(script);
    return () => script.remove();
  }, [id, data]);
  return null;
};
