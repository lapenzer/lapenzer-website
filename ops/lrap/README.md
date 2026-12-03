# LRAP application database deployment

The Careers and application pages work with static hosting. Submission is disabled until both public build-time environment variables are set.

1. Create a dedicated Supabase project (prefer Canada Central if available). Do not reuse a customer or research database.
2. Run `ops/lrap/schema.sql` in that project. Verify RLS is enabled and anon/authenticated have no privileges or policies on the table. Ensure the Data API is enabled and the service role can insert.
3. Deploy `ops/lrap/lrap-apply.ts.txt` as the public `lrap-apply` Edge Function (JWT verification disabled for unauthenticated applicants). The service-role key stays in the Edge Function environment. CORS is not authentication; the endpoint must be protected against automated submissions using a server-verified CAPTCHA or gateway rate limits before opening. Implement and test that protection before setting the website variables.
4. Set Cloudflare build environment variables `NEXT_PUBLIC_LRAP_APPLICATION_ENDPOINT` to the exact deployed function URL and `NEXT_PUBLIC_LRAP_PUBLISHABLE_KEY` to the project's publishable key. Never use a secret key in the website. Rebuild.
5. Verify a synthetic application reaches the database, invalid input fails, anon and authenticated cannot read/change records, and spam controls work. Delete test data.
6. Authorized staff review records in the dedicated project's Table Editor > research_affiliate_applications. Restrict project membership, enable MFA and set an approved retention/deletion schedule before collecting applications. Review applicant privacy notice and cross-border obligations. Do not export data to public repos.
7. Keep submissions disabled until program adoption and jurisdiction-specific participation review are in place.
