// Approximate visitor location from Cloudflare's own IP geolocation (no API key, nothing stored).
interface CfGeo {
  latitude?: string;
  longitude?: string;
  city?: string;
  country?: string;
}

export const onRequestGet = async ({ request }: { request: Request }) => {
  const cf = (request as Request & { cf?: CfGeo }).cf;
  const lat = Number(cf?.latitude);
  const lon = Number(cf?.longitude);
  const ok = Number.isFinite(lat) && Number.isFinite(lon) && cf?.latitude !== undefined;
  return new Response(
    JSON.stringify(ok ? { lat, lon, city: cf?.city ?? "", country: cf?.country ?? "" } : { error: "unavailable" }),
    {
      status: ok ? 200 : 404,
      headers: { "Content-Type": "application/json", "Cache-Control": "private, max-age=3600" },
    },
  );
};
