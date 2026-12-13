import { useEffect, useState } from "react";

/** Eased 0–1 value for the first `distance` pixels of page scroll. */
export function useScrollProgress(distance = 200) {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      const raw = Math.min(window.scrollY / distance, 1);
      setProgress(1 - Math.pow(1 - raw, 3));
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();

    return () => window.removeEventListener("scroll", handleScroll);
  }, [distance]);

  return progress;
}
