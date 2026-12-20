/** Great-circle distance in metres between two WGS84 points (haversine). */
export function distanceMeters(
  a: { lat: number; lng: number },
  b: { lat: number; lng: number }
): number {
  const R = 6371000;
  const toRad = (deg: number) => (deg * Math.PI) / 180;
  const dLat = toRad(b.lat - a.lat);
  const dLng = toRad(b.lng - a.lng);
  const s =
    Math.sin(dLat / 2) ** 2 +
    Math.cos(toRad(a.lat)) * Math.cos(toRad(b.lat)) * Math.sin(dLng / 2) ** 2;
  return 2 * R * Math.asin(Math.sqrt(s));
}

export type Point = { lat: number; lng: number };

// Leave the origin to the visitor's mapping app. Opening a guide page never
// requests the device's location, or transmits it to the directions provider.
export function walkingDirections({ lat, lng }: Point): string {
  return `https://www.google.com/maps/dir/?api=1&travelmode=walking&destination=${lat}%2C${lng}`;
}

export function displayDistance(metres: number, locale: string): string {
  const short = metres < 995;
  return new Intl.NumberFormat(locale, {
    style: "unit",
    unit: short ? "meter" : "kilometer",
    unitDisplay: "short",
    maximumFractionDigits: short ? 0 : 1
  }).format(short ? Math.max(10, Math.round(metres / 10) * 10) : metres / 1000);
}

/** Preserve familiar short route names such as “90 min”. */
export function displayWalkTime(minutes: number, locale: string): string {
  const duration = (amount: number, unit: "hour" | "minute") =>
    new Intl.NumberFormat(locale, { style: "unit", unit, unitDisplay: "short" }).format(amount);
  if (minutes < 120) return duration(minutes, "minute");
  const hours = duration(Math.floor(minutes / 60), "hour");
  return minutes % 60 ? hours + " " + duration(minutes % 60, "minute") : hours;
}
