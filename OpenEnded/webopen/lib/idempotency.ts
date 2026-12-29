import type { Feedback } from "./feedback";

interface Entry {
  fingerprint: string; // the normalized request
  result: Promise<Feedback>; // stored BEFORE the work finishes (see route.ts)
}

// Process-local store. It lives on globalThis so that hot reloads in
// `npm run dev` do not create a second, empty Map.
const globalForStore = globalThis as unknown as { __idempotencyStore?: Map<string, Entry> };
export const idempotencyStore: Map<string, Entry> =
  (globalForStore.__idempotencyStore ??= new Map());

// 1–100 visible ASCII characters (no spaces, no control characters)
export function isValidKey(key: string | null): key is string {
  return key !== null && /^[\x21-\x7E]{1,100}$/.test(key);
}