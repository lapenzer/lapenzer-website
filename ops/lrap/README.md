# LRAP application intake
The Careers form submits to the dedicated LAPENZER Careers Supabase Edge Function. The default endpoint and publishable key are public configuration; no private credentials are present in the website. Build-time overrides remain supported.

The deployed Edge Function validates submissions and uses a private server credential to call the restricted intake RPC. The database applies atomic rate limits and RLS. Only explicitly authorized reviewers can view applications; the owner can review via Supabase Studio. Never grant anonymous SELECT, UPDATE, DELETE or direct INSERT. Keep project membership restricted, MFA enabled, and a documented retention policy. Do not use the Careers database for the market terminal.

Production verification: submit synthetic data from the actual public form, confirm the row in the dedicated table, verify invalid submissions and anonymous reads fail, then delete synthetic data. Ensure the organization owner can access the dashboard before recruitment promotion. Review jurisdiction-specific eligibility and compensation requirements before appointing any participant.
