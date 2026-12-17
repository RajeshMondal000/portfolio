import { useEffect, useState } from "react";

export interface VisitorLocation {
  lat: number;
  lon: number;
  city: string;
  country: string;
}

const CACHE_KEY = "visitor-location-v1";

const valid = (v: Partial<VisitorLocation> | null): v is VisitorLocation =>
  !!v && Number.isFinite(v.lat) && Number.isFinite(v.lon);

/**
 * Approximate (city-level) location from the visitor's IP address.
 * 1) /api/geo  - Cloudflare Pages Function, no key needed (production)
 * 2) ipwho.is  - free, keyless fallback (local dev / if the function is missing)
 */
export function useVisitorLocation() {
  const [location, setLocation] = useState<VisitorLocation | null>(() => {
    try {
      const cached = JSON.parse(sessionStorage.getItem(CACHE_KEY) ?? "null");
      return valid(cached) ? cached : null;
    } catch {
      return null;
    }
  });

  useEffect(() => {
    if (location) return;
    let cancelled = false;

    const load = async (): Promise<VisitorLocation | null> => {
      try {
        const r = await fetch("/api/geo");
        if (r.ok) {
          const d = await r.json();
          if (valid(d)) return { lat: d.lat, lon: d.lon, city: d.city ?? "", country: d.country ?? "" };
        }
      } catch {
        /* try fallback */
      }
      try {
        const r = await fetch("https://ipwho.is/?fields=success,latitude,longitude,city,country_code");
        const d = await r.json();
        if (d?.success) return { lat: d.latitude, lon: d.longitude, city: d.city ?? "", country: d.country_code ?? "" };
      } catch {
        /* no location available */
      }
      return null;
    };

    load().then((found) => {
      if (cancelled || !found) return;
      setLocation(found);
      try {
        sessionStorage.setItem(CACHE_KEY, JSON.stringify(found));
      } catch {
        /* ignore */
      }
    });
    return () => {
      cancelled = true;
    };
  }, [location]);

  return location;
}
