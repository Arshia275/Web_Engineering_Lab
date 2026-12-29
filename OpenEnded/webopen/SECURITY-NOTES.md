# SECURITY-NOTES.md (Lab 11)

Name: Arshia Shahnawaz  
Project: `Lab9/web` (Next.js, PGlite database, Drizzle)

## What I did and saw
| Task | What I did | What I saw |
|---|---|---|
| 1 | Added `users.role` and `bookings.user_id`, added `id` and `role` to `getCurrentUser`, migrated, ran `seed-users.mts` | Two bookings printed: id 1 for Sara and id 2 for Omar (write down your own ids) |
| 2 (before) | Logged in as Sara, opened `/bookings/1`, then changed the number to `2` | Sara could read Omar's booking: "Booking 2: Omar, Thursday at 10:00, Lab 3" |
| 2 (after) | Added `and(eq(bookings.id, id), eq(bookings.userId, user.id))` | `/bookings/1` still works; `/bookings/2` shows "404 This page could not be found." |
| 3 | Built `/instructor` with `requireInstructor()` in the page and in the action | Sara gets 404; Ms Dar sees the table of all bookings |
| 4 (before) | Changed the line to `dangerouslySetInnerHTML` and sent `<img src=x onerror="alert('XSS')">Nice lab` | The alert appeared (again on every reload and for every visitor): stored XSS |
| 4 (after) | Put the `{item.message}` line back | No alert; the message is shown as plain text with the tag in it |
| 5 (before) | Added the Report-Only header and `LivePreview` with `innerHTML` | One "This document requires 'TrustedHTML' assignment" message for each key typed |
| 5 (after) | Changed `innerHTML` to `textContent` | No TrustedHTML messages; the box shows `<b>hi</b>` as text |

## Task 6 answers
**(a) What is the difference between authentication and authorisation?**
Authentication asks "who are you?" (the login and session from Lab 10). Authorisation asks "what are you
allowed to do?" (checking the owner or the role before showing data or running an action).

**(b) Why must the role be checked inside the action as well as the page?**
A page check only hides the page. Anyone can send the request for the action directly, without using
the page or its button, so the action has to check by itself. I tried it: a student who sent the cancel
request directly got a 404 and the booking was not deleted, because `deleteBooking` calls
`requireInstructor()` first.

**(c) Why is `{item.message}` safe but `dangerouslySetInnerHTML` not?**
React escapes `{item.message}`, so `<` becomes `&lt;` and the browser shows the text instead of running
it as a tag. `dangerouslySetInnerHTML` hands the text to the browser as real HTML, so an attacker's tag
such as `<img onerror=...>` is executed in other people's browsers.

**(d) If Trusted Types were enforced and not report-only, what would happen to the `innerHTML` line?**
The browser would block the assignment and throw an error, because a plain string is not a TrustedHTML
value made by our own trusted code. Nothing would be shown in the preview box, and the unsafe line
would be found at once (in the report-only mode it only logs the violation).

## Extra points I can explain
- 404 instead of 403 does not even confirm that the other booking exists.
- `userId` on bookings is the ownership link; the check `bookings.userId = logged-in user id` is what stops the IDOR.
- Order of checks: logged in? then right role or owner? then show the data.

## Limits
- Only two roles and one ownership rule; real apps keep roles in the database and test every route.
- Trusted Types in this lab is Report-Only, so it logs and does not block.