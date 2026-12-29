# SECURITY-NOTES.md - Lab 12

(a) A single quote broke the unsafe search because the text was pasted into the SQL string, so my quote closed the string early and the rest became invalid SQL. In the safe version the value is sent separately from the SQL, so the database treats the quote only as text to search for.

(b) Removing quotes is a poor fix because attackers can use other characters and encodings, and valid text such as O'Brien would break. The real fix is to never mix user text into the SQL: send it as a separate parameter.

(c) The server can reach internal addresses such as 127.0.0.1:4000 or a private network, which the attacker's browser cannot reach directly. With SSRF the attacker makes the server fetch them and return the secret.

(d) redirect: "manual" matters because an allowed site could redirect the request to an internal address, and automatic following would bypass the allowlist. An exact hostname match matters because checks like "contains example.com" accept example.com.evil.test, which is controlled by the attacker.