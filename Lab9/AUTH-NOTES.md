# AUTH-NOTES.md (Lab 10: Accounts, sessions and cookies)

Name: Arshia Shahnawaz  
Project: `Lab9/web` (Next.js, PGlite database, Drizzle)

## Task 1: tables
I added two tables to `db/schema.ts`:
- `users` (id, name, email unique, password_hash)
- `sessions` (id = SHA-256 of the cookie token, user_id with a foreign key to users that deletes sessions when the user is deleted, expires_at)

Then I ran `npx drizzle-kit generate --name auth` and `npx drizzle-kit migrate`. The generator listed
5 tables (bookings, feedback, sessions, slots, users) and created `drizzle/0001_auth.sql`.

## Task 2: hashing passwords
`npx tsx scripts/hash.mts` printed two different hashes for the same password, `Same text? false`,
`Right password: true` and `Wrong password: false`.

Why the same password gives two different hashes: each hash gets its own random **salt**, which is the
text before the colon in `salt:hash`. Without a salt, equal passwords would have equal hashes, and one
prepared list of hashes could break many accounts at once. `scrypt` is also deliberately slow, which
makes guessing passwords expensive.

`npx tsx scripts/show-users.mts` showed my email and a long random-looking hash, never the real
password. So if the database is stolen, the passwords are not exposed.

## Task 3: log in and the private page
After a correct password the server makes a random token, saves only its SHA-256 hash in the `sessions`
table, and puts the token in a cookie. `/account` calls `getCurrentUser()`, which reads the cookie,
finds the matching session row and the user. With no valid session the page redirects to `/login`.

The login error is the same for a wrong email and for a wrong password ("Email or password is
incorrect."), so nobody can find out which emails are registered.

## Task 4: cookie settings and log out
| Setting | What it does here | What it protects against |
|---|---|---|
| `httpOnly` | JavaScript cannot read the cookie (`document.cookie` does not show it) | a script injected into the page (XSS) stealing the session |
| `secure` | sent only over HTTPS (and localhost) | someone reading the cookie on plain HTTP |
| `sameSite: "lax"` | other websites cannot make the browser send it with form posts | cross-site request forgery (CSRF) |
| `maxAge` (one day) | the cookie expires after 24 hours | a stolen or forgotten session living forever |

**Old cookie test:** I copied the session value, logged out, added a cookie named `session` with the old
value, and opened `/account`. I was sent to `/login`. The reason is that logout **deletes the session
row** from the database. The cookie is only a random token; the database row is what makes it valid, so
an old token matches nothing.

## Task 5: session or JWT
`npx tsx scripts/jwt.mts` results: original token `accepted`; role changed to admin `rejected: bad
signature`; old token `rejected: expired`. Anyone can read the payload (it is only encoded and signed),
but nobody can change it without the secret.

| Question | Session | JWT |
|---|---|---|
| Where are the user details kept? | In the database (the session row). The cookie holds only a random id. | Inside the token itself (the payload), signed by the server. |
| Is the database checked on every request? | Yes, the session row is looked up each time. | No. The server only checks the signature and the expiry time. |
| Can the server log a user out at once? | Yes: delete the session row. | Not easily. The token stays valid until it expires unless the server keeps a block list. |
| What can someone read from the ticket? | Nothing, it is a random string. | Everything in the payload (user id, role, expiry). It is signed, not secret. |

## Task 6: OAuth, OIDC and passkeys
(a) **Does our app see your Google password?** No. You type it only on Google's own page, and the app
only receives the result of the login.

(b) **What is the ID token for?** It is a signed statement from Google (the OIDC part) that tells the
app who the user is, such as their id and email, so the app does not need a password.

(c) **What does `state` protect against?** Cross-site request forgery. The app checks that the answer
coming back matches the login it started, so an attacker cannot push their own login result into your
session.

(d) **Why is a passkey hard to steal with a fake website?** The secret key never leaves the device and
the signature is tied to the real website's address, so a fake site gets nothing that works on the real
one. There is also no password to type into a fake page.

## Limits of this lab code
- Real apps use a tested login library, not hand-written code.
- No limit on login attempts, no email check and no password reset.