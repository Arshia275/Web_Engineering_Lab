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