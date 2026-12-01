// Shared helpers for the JSON API

export function jsonError(
  status: number,
  code: string,
  message: string,
  headers?: HeadersInit,
): Response {
  return Response.json({ error: { code, message } }, { status, headers });
}

// Accepts only digits ("12", not "-1", "1.5", "1e3", "abc", "").
// Returns null when the text is not a safe whole number.
export function parseWholeNumber(text: string): number | null {
  if (!/^\d+$/.test(text)) return null;
  const value = Number(text);
  return Number.isSafeInteger(value) ? value : null;
}