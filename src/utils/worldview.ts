/** Worldviews supported by the Geocoding API */
export const WORLDVIEWS = ["auto", "ae", "at", "be", "ca", "ch", "cz", "de", "es", "fi", "fr", "gb", "ie", "it", "jp", "kr", "kw", "pl", "us"] as const;

export type Worldview = (typeof WORLDVIEWS)[number];

export function isWorldview(value: unknown): value is Worldview {
  return (WORLDVIEWS as readonly unknown[]).includes(value);
}
