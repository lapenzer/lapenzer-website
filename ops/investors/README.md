# Investor access deployment
The investor workspace uses a separate environment-based invite registry and server-side session verification. No Careers database is used. Public pages and the static shell can be indexed only where appropriate; protected API data requires a signed session. Static exports cannot serve the POST API and intentionally fail closed.
 
## Production activation
1. Use the dynamic Next.js deployment with Node crypto support. Confirm `/api/investors/session` is routed to the server, not a static export.
2. Configure a high-entropy (32 random bytes or more, base64url) `INVESTOR_SESSION_SECRET` using the hosting provider's secret manager. Never commit it.
3. Generate an independent 32-byte random base64url access code for each approved investor using a cryptographically secure generator, then SHA-256 hash its UTF-8 text. Store only a JSON email-to-lowercase-hex-digest map in the server secret `INVESTOR_INVITES_JSON`. Provide the individual code securely outside public channels. Replacing/removing a digest revokes that invite's sessions; rotate the signing secret to invalidate all sessions. No credentials are included in this repository.
4. Set a hosting-layer rate limit on POST /api/investors/session before issuing invitations. Restrict request size and protect upstream quota. Configure HTTPS only. Do not log credential payloads or cookies.
5. Verify unauthenticated and malformed requests are denied, valid invite succeeds, revoked invite is denied, sign-out clears the cookie, and authenticated read-only Gamma data is returned. Check source timestamp and missing-value behavior. Do not enable public trading, wallet connection or payment.
6. Verify data licensing/terms and applicable regulatory obligations before distributing investor research. The public investor page is informational, not a securities offering. 
 
The initial terminal reads a limited public market snapshot; no historical database, live streaming, trading or guaranteed predictive model is represented.
