# AI-USAGE.md - Open Ended Lab (Study Group Finder)

## What AI generated
I used Claude (Anthropic) to generate a first draft of the project:
- db/schema.ts (users, sessions, study_groups, group_members with constraints)
- lib/session.ts, lib/groups.ts, lib/password.ts
- app/actions.ts (register, login, logout, createGroup, joinGroup, leaveGroup, deleteGroup)
- The pages (list with search, group detail, new group, login, register, 404), components/Forms.tsx and app/globals.css
- scripts/seed.mts
- A draft of the report structure

## What I checked or changed
- Generated the migration with `npx drizzle-kit generate --name init`, read the SQL in drizzle/0000_init.sql and applied it with `npx drizzle-kit migrate`.
- Ran the seed script and confirmed 2 users and 6 groups were created.
- Deleted leftover files from my earlier labs (app/bookings, app/instructor, app/account, lib/auth.ts, old scripts and db/db-schema-additions.ts) because they imported tables that no longer exist and made `npm run build` fail. After that the build passed.
- Tested register, login (including a wrong password) and logout.
- Tested search with normal text and with a single quote (') and confirmed there is no error.
- Tested the 404 page with an unknown id (/groups/9999) and an invalid id (/groups/abc).
- Tested the add form with empty fields and invalid seats, and confirmed nothing is saved and an error is shown.
- Tested owner-only delete with Ali and Sara: the Delete button is hidden for non-owners, and when I changed the hidden groupId in the browser to another user's group, the action returned the 404 page and the group was not deleted.
- Tested the extra feature (transaction with seat limit): a full group cannot be joined, and a user cannot join the same group twice.

## What I rejected
- I did not use the old Lab 9, 10 and 11 code (slots, bookings, instructor role) because it did not match the Study Group topic.
- (Add anything else you changed or refused. If nothing, write "Nothing else.")

## Reused from my own earlier labs
- lib/password.ts (Lab 10) and db/client.ts (Lab 9).
- The idea of locking a row with FOR UPDATE inside a transaction, from bookSlot in Lab 9.