## Lab 10: Accounts (register, login, logout)

**Tool used:** Claude (Anthropic), in the chat interface.

**What AI generated**
- Step-by-step instructions in the right order, and the folder and file placement plan
- Explanations of hashing, salt, sessions, cookies, JWT, OAuth and passkeys
- Help with errors: `No schema changes` (the new tables were missing from `db/schema.ts`), `Can't resolve './actions'` and the 404 pages (files in the wrong place or with the wrong name)
- The first draft of AUTH-NOTES.md
- The lab's own code was copied from the lab statement into the files

**What I reviewed**
- I ran the migration, registered a test account (not a real password), logged in and opened `/account`
- I checked the cookie settings in DevTools and tried the old cookie after logout
- I ran `scripts/hash.mts`, `scripts/show-users.mts` and `scripts/jwt.mts` and read the outputs

**What I rejected or changed**
- Nothing in the lab code was rejected. I fixed file names and folders when Next.js showed errors.
## Lab 11: Authorisation, IDOR, RBAC and XSS

**Tool used:** Claude (Anthropic), in the chat interface.

**What AI generated**
- Step-by-step instructions in the right order and the file placement plan
- Explanations of IDOR, RBAC, XSS and Trusted Types
- The first draft of SECURITY-NOTES.md
- The lab's own code was copied from the lab statement into the files

**What I reviewed**
- I ran the migration and seed script and noted the booking ids
- I opened another user's booking before and after the fix
- I tested `/instructor` as Sara and as Ms Dar
- I sent the XSS message before and after the fix, and read the TrustedHTML messages in the Console
- I read each answer in SECURITY-NOTES.md and rewrote what I did not understand

**What I rejected or changed**
- Nothing in the lab code was rejected. (Edit this line if you changed something.)

## Week 12 - SQL injection and SSRF

**What AI generated / explained:** I used Claude (Anthropic) to explain the lab steps and the difference between the unsafe and safe versions, and to draft my answers in SECURITY-NOTES.md. The lab statement itself provided the code for lib/search.ts, app/search/page.tsx, scripts/internal.mts and app/api/preview/route.ts.

**What I checked or changed:**
- Typed the unsafe search and ran it: "Lab" returned Thursday and Friday, a single quote caused a server error, and the UNION payload listed users' emails and password hashes.
- Replaced the search with Drizzle's ilike (parameterised) and repeated all three searches: "Lab" still found 2 rows and the quote and payload found nothing with no error.
- Built the unsafe link preview, ran the internal service on port 4000, and confirmed the server returned the Internal Admin page (SSRF).
- Replaced the preview with an https-only allowlist, exact hostname match, redirect: "manual" and a 3 second timeout, and tested four addresses. Only https://example.com worked.
- Wrote the answers in SECURITY-NOTES.md in my own words.
- Committed only the fixed versions, not the unsafe ones.

**What I rejected:** Nothing.

**Note:** I attacked only my own project on my own computer.