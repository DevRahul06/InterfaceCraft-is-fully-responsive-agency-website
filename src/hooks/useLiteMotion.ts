import { useEffect, useState } from "react";

const QUERY = "(max-width: 767px), (pointer: coarse)";

/** True on phones and touch devices, where heavy effects (blur, blend, pointer tracking) are skipped. */
export const isLiteMotion = () => typeof window !== "undefined" && window.matchMedia(QUERY).matches;

export const useLiteMotion = () => {
  const [lite, setLite] = useState(isLiteMotion);

  useEffect(() => {
    const media = window.matchMedia(QUERY);
    const update = () => setLite(media.matches);
    media.addEventListener("change", update);
    return () => media.removeEventListener("change", update);
  }, []);

  return lite;
};
