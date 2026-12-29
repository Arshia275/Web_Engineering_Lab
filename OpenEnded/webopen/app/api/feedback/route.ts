import { revalidatePath } from "next/cache";
import { addFeedback, getFeedback, type Feedback } from "@/lib/feedback";
import { jsonError, parseWholeNumber } from "@/lib/api";
import { idempotencyStore, isValidKey } from "@/lib/idempotency";

const DEFAULT_LIMIT = 10;
const MAX_LIMIT = 50;

// Public shape of one item: only id, name, message
function toPublic(item: Feedback) {
  return { id: item.id, name: item.name, message: item.message };
}

/* ------------------------------ GET ------------------------------ */
export async function GET(request: Request) {
  try {
    const params = new URL(request.url).searchParams;

    // Each parameter may appear only once
    for (const key of ["limit", "offset", "after"]) {
      if (params.getAll(key).length > 1) {
        return jsonError(400, "INVALID_QUERY", `"${key}" may be given only once.`);
      }
    }

    // limit: whole number, 0..50, default 10
    const limitText = params.get("limit");
    const limit = limitText === null ? DEFAULT_LIMIT : parseWholeNumber(limitText);
    if (limit === null || limit > MAX_LIMIT) {
      return jsonError(400, "INVALID_QUERY", `"limit" must be a whole number from 0 to ${MAX_LIMIT}.`);
    }

    const hasAfter = params.has("after");
    const hasOffset = params.has("offset");
    if (hasAfter && hasOffset) {
      return jsonError(400, "INVALID_QUERY", 'Use either "after" or "offset", not both.');
    }

    const all = await getFeedback();

    /* ---- Cursor mode: ?after=ID  (oldest first, IDs greater than the cursor) ---- */
    if (hasAfter) {
      const after = parseWholeNumber(params.get("after") ?? "");
      if (after === null || after < 1) {
        return jsonError(400, "INVALID_QUERY", '"after" must be a positive whole number (a feedback id).');
      }
      const newer = all.filter((item) => item.id > after).sort((a, b) => a.id - b.id);
      const data = newer.slice(0, limit);
      const hasMore = newer.length > limit;
      const nextCursor = hasMore ? (data.at(-1)?.id ?? after) : null;
      return Response.json({
        data: data.map(toPublic),
        page: { limit, after, hasMore, nextCursor },
      });
    }

    /* ---- Offset mode (default): newest first ---- */
    const offsetText = params.get("offset");
    const offset = offsetText === null ? 0 : parseWholeNumber(offsetText);
    if (offset === null) {
      return jsonError(400, "INVALID_QUERY", '"offset" must be a non-negative whole number.');
    }
    const newestFirst = [...all].sort((a, b) => b.id - a.id);
    const data = newestFirst.slice(offset, offset + limit);
    const hasMore = newestFirst.length > offset + limit;
    return Response.json({ data: data.map(toPublic), page: { limit, offset, hasMore } });
  } catch (error) {
    console.error("GET /api/feedback failed:", error); // details stay on the server
    return jsonError(500, "INTERNAL_ERROR", "Something went wrong on the server.");
  }
}

/* ------------------------------ POST ----------------------------- */
export async function POST(request: Request) {
  try {
    // 1. Idempotency-Key header
    const key = request.headers.get("Idempotency-Key");
    if (!isValidKey(key)) {
      return jsonError(
        400,
        "INVALID_IDEMPOTENCY_KEY",
        "Send an Idempotency-Key header with 1-100 visible ASCII characters.",
      );
    }

    // 2. Parse JSON safely
    let body: unknown;
    try {
      body = await request.json();
    } catch {
      return jsonError(400, "MALFORMED_JSON", "The request body is not valid JSON.");
    }

    // 3. Validate fields (well-formed JSON, wrong content -> 422)
    if (typeof body !== "object" || body === null || Array.isArray(body)) {
      return jsonError(422, "VALIDATION_ERROR", "The body must be a JSON object.");
    }
    const { name, message } = body as Record<string, unknown>;
    if (typeof name !== "string" || name.trim() === "") {
      return jsonError(422, "VALIDATION_ERROR", "Name is required.");
    }
    if (name.trim().length > 80) {
      return jsonError(422, "VALIDATION_ERROR", "Name must be at most 80 characters.");
    }
    if (typeof message !== "string" || message.trim() === "") {
      return jsonError(422, "VALIDATION_ERROR", "Message is required.");
    }
    if (message.trim().length > 1000) {
      return jsonError(422, "VALIDATION_ERROR", "Message must be at most 1000 characters.");
    }

    const cleanName = name.trim();
    const cleanMessage = message.trim();
    const fingerprint = JSON.stringify({ name: cleanName, message: cleanMessage });

    // 4. Same key seen before?
    const existing = idempotencyStore.get(key);
    if (existing) {
      if (existing.fingerprint !== fingerprint) {
        return jsonError(409, "IDEMPOTENCY_CONFLICT", "This Idempotency-Key was already used with a different request.");
      }
      const original = await existing.result; // waits if the first request is still running
      return Response.json(toPublic(original), {
        status: 201,
        headers: { "Idempotency-Replayed": "true" },
      });
    }

    // 5. New key: store the promise FIRST (no await in between), then wait for it.
    //    A second request with the same key arriving now finds the entry above.
    const result = addFeedback(cleanName, cleanMessage);
    idempotencyStore.set(key, { fingerprint, result });
    try {
      const item = await result;
      revalidatePath("/feedback"); // keep the Lab 7 page fresh in production
      return Response.json(toPublic(item), { status: 201 });
    } catch (error) {
      idempotencyStore.delete(key); // a failed create must not be remembered
      throw error;
    }
  } catch (error) {
    console.error("POST /api/feedback failed:", error);
    return jsonError(500, "INTERNAL_ERROR", "Something went wrong on the server.");
  }
}