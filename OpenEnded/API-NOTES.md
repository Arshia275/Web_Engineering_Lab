# API-NOTES.md (Lab 08)

## 1. Existing flow (Lab 7)
`app/feedback/page.tsx` shows a form with `action={saveFeedback}`. On submit, the Server Action in
`app/feedback/actions.ts` reads `name` and `message` from `FormData`, trims them, calls
`addFeedback()` in `lib/feedback.ts`, which appends one item to `data/feedback.json`, and then calls
`revalidatePath("/feedback")`. The page reads the list again with `getFeedback()`.

## 2. Resource design
| Item | Value |
|---|---|
| Collection URL | `/api/feedback` |
| One item | `{ "id": 123, "name": "Ava", "message": "Helpful session" }` |
| Not exposed | file paths, idempotency keys or stored request data, stack traces |
| Storage | the **same** `data/feedback.json` as Lab 7 (no separate API file), so old messages stay readable |

| Request | Success | Purpose |
|---|---|---|
| `GET /api/feedback?limit=2&offset=0` | 200 | Read a window (newest first) |
| `GET /api/feedback?limit=2&after=123` | 200 | Read items with id > 123 (oldest first) |
| `POST /api/feedback` + `Idempotency-Key` | 201 | Create one item |

| Status | When |
|---|---|
| 400 | malformed JSON, bad query (`limit`, `offset`, `after`, both `after` and `offset`), missing/invalid key |
| 422 | valid JSON but a field fails validation (name/message missing, too long, not a string) |
| 409 | same key reused with a different normalized request |
| 500 | unexpected server error (generic message, details only in the server log) |

Error shape: `{ "error": { "code": "VALIDATION_ERROR", "message": "Name is required." } }`

**Why POST creates a member:** the client does not choose the new id; the server does. `POST` to the
collection means "add a new member here". It is not idempotent by itself (two POSTs make two items),
which is why Task 4 adds an Idempotency-Key.
**Why GET must not change data:** GET is *safe*. Browsers, caches, crawlers and prefetching may repeat
or pre-load GET requests without the user knowing; a GET that wrote data would create hidden changes.

## 3. Offset vs cursor pagination
| | Offset (`limit`, `offset`) | Cursor (`limit`, `after`) |
|---|---|---|
| Idea | "skip N items" | "items after this id" |
| Jump to page 5 | easy | not possible (must walk forward) |
| New item inserted between page requests | items **shift**: an item can appear twice or be skipped | next page continues exactly after the last item seen |
| Cost on a big table | the database still walks the skipped rows | uses an index on id, stays fast |
| Order here | newest first | ascending id (stable forward cursor) |

Observed in this lab: after reading cursor page 1 (`nextCursor = 1796099030692`) I created a new item.
Cursor page 2 still returned the next two older-than-new items (User3, User4) with nothing repeated or
missing. The offset request `offset=2` after the insert returned User3 and **User2**; User2 had already
been on the previous offset page, so it was repeated.

## 4. Evidence (sample run: replace with your own output and screenshots)
| Case | Command | Status | Header | Body |
|---|---|---|---|---|
| Empty list | `GET /api/feedback` | 200 | | `{"data":[],"page":{"limit":10,"offset":0,"hasMore":false}}` |
| Create | `POST` key `lab08-demo-001` | 201 | | `{"id":1796099030592,"name":"Ava","message":"Helpful session"}` |
| Replay (same key, same input) | same request | 201 | `Idempotency-Replayed: true` | same id 1796099030592; only one copy in the list |
| Conflict | same key, other message | 409 | | `IDEMPOTENCY_CONFLICT` |
| Malformed JSON | body `{"name":` | 400 | | `MALFORMED_JSON` |
| Empty name | `"name":"  "` | 422 | | `Name is required.` |
| Message too long | 1001 chars | 422 | | `Message must be at most 1000 characters.` |
| No key | no header | 400 | | `INVALID_IDEMPOTENCY_KEY` |
| Key with a space | `bad key` | 400 | | `INVALID_IDEMPOTENCY_KEY` |
| Offset page | `?limit=2&offset=0` | 200 | | 2 items, `"hasMore":true` |
| Cursor page | `?limit=2&after=1` | 200 | | 2 items, `"nextCursor":1796099030692` |
| Bad limit | `?limit=abc` and `?limit=51` | 400 | | `INVALID_QUERY` |
| Both modes | `?after=1&offset=1` | 400 | | `Use either "after" or "offset", not both.` |
| 5 parallel same-key requests | `curl ... &` x5 | 201 x5 | | only 1 item created |

## 5. Idempotency storage: limitation
The keys live in a process-local `Map` (on `globalThis`). Limitations:
- They are **lost when the server restarts**, so a retry after a restart creates a duplicate.
- With **several app instances** (or serverless functions) each has its own Map, so the same key can
  be accepted twice.
- The Map **grows forever** (no expiry).
- The JSON file itself is only safe inside one process: writes are queued in `lib/feedback.ts`, but two
  processes could overwrite each other.

For safe concurrent requests and several instances you need a **shared store with an atomic insert**
(for example a database table with a UNIQUE key column, or Redis `SET NX`), a stored request
fingerprint, an expiry time, and a way to mark a request "in progress". The next lab's database can do this.

## 6. Checks I ran
| Command | Outcome |
|---|---|
| `npx tsc --noEmit` | no errors |
| `npm run build` | success; `/api/feedback` is listed as `ƒ (Dynamic)` |
| `npm start` + the curl requests above | statuses and bodies as in the table |
| open `/feedback` in the browser | Lab 7 page still lists the messages |