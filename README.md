# Maomao Herbarium

A responsive, source-first botanical field guide inspired by the supplied apothecary references. The full Next.js app is in this folder. The earlier standalone visual prototype is kept at index.html for comparison.

## What works

- Search, collection filters, plant records, citation links, and responsive mobile navigation.
- A local catalog fallback, saved shelf, field checklist, and adjustable steep timer.
- Source-only Ask Maomao search. It retrieves matching cited records, displays the evidence category, and returns no sourced answer when no record matches. It does not make medical recommendations or use an LLM.
- Photo identification through a server-side Pl@ntNet route when a key is configured. Photos are resized in the browser and sent to Pl@ntNet; the app does not keep them.
- Supabase-backed plant records, RLS-protected email-link sign-in, account-synced saved plants, and private journal entries when Supabase is configured.
- AWS Amplify build settings for Next.js SSR. The project pins Next.js 15 because current Amplify Hosting docs list support through Next.js 15. The build selects Node 20.

Some preview records are intentionally marked **Review pending**. They are for browse/UI behavior only; no health or safety claims are made for those plants. The initial sourced seed data covers ginger, German chamomile, and turmeric.

## Run locally

Use Node.js 20.9 or later. In PowerShell, from this folder:

<pre>Copy-Item .env.example .env.local
npm ci
npm run dev</pre>

Open http://localhost:3000. The app starts in local catalog mode even when .env.local is blank. Keep .env.local private; .gitignore excludes it.

## Connect Supabase (database, auth, and account sync)

1. Create a Supabase project and wait for its database to finish provisioning.
2. In the Supabase dashboard, open **SQL Editor**. Run supabase/migrations/20261005000000_herbarium.sql, then run supabase/seed.sql.
3. In **Project Settings → API Keys** (or the project's Connect dialog), copy the project URL and the **publishable** key. Put them in .env.local:

<pre>NEXT_PUBLIC_SUPABASE_URL=https://YOUR-PROJECT.supabase.co
NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY=sb_publishable_your-project-key</pre>

Use the publishable key. Do not use or expose a service_role or secret key in this app.

4. In **Authentication → URL Configuration**, add http://localhost:3000/auth/callback to the redirect URL allowlist. After deploying, add the Amplify domain callback URL there too.
5. Restart npm run dev. The seeded three plant records load from Postgres; other preview records remain visible only as the local catalog fallback.

The migration makes source-reviewed records publicly readable and restricts saved plants and journal entries to their owner with row-level security. It grants no browser writes to reviewed plant facts. Keep RLS enabled.

## Enable plant-photo identification

1. Create or sign in to a Pl@ntNet developer account at [my.plantnet.org](https://my.plantnet.org/), then create an API key from its API account area.
2. Put the key only in .env.local:

<pre>PLANTNET_API_KEY=your-private-plantnet-key</pre>

3. Restart the dev server and open /identify.

The browser never receives the key. The UI shows a notice before sending a photo; the route accepts one JPEG/PNG at a time (up to 4 MB after client-side resizing). Pl@ntNet returns candidate species and model scores; treat them as suggestions, not confirmed identifications or safety guidance. See the [Pl@ntNet endpoint documentation](https://my.plantnet.org/doc/api/identify).

## Connect GitHub in VS Code

1. Install Git for Windows if needed and open this project folder in VS Code.
2. Open the Command Palette with **Ctrl+Shift+P**, choose **GitHub: Sign in**, and finish the browser sign-in.
3. This folder already has a local Git repository. In VS Code Source Control, review that .env.local is ignored, commit the files, then choose **Publish to GitHub**. You can instead create an empty GitHub repo and push to its remote from VS Code.
4. Keep your Supabase and Pl@ntNet secrets out of commits. This project ignores .env, .env.local, and .env.*.local.

## Deploy on AWS Amplify

This app does not need AWS access keys. Do not create access keys for the AWS root user. Amplify links to GitHub and assumes AWS-managed IAM roles to deploy and run the app.

1. Sign in to the [AWS Amplify console](https://console.aws.amazon.com/amplify/) and choose **Create new app → GitHub**.
2. Authorize Amplify to the repository and branch you just published. Limit repository access to this repo if GitHub offers that choice.
3. Review the detected Next.js build settings and deploy. amplify.yml selects Node 20 and runs the production build.
4. Add NEXT_PUBLIC_SUPABASE_URL and NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY in Amplify's environment settings. They are intended to be public client configuration; RLS protects database access.
5. For Pl@ntNet in production, store the private key in **AWS Secrets Manager**, not in Amplify environment variables:
   - Create a Secrets Manager secret of type **Other type of secret** with the Pl@ntNet API key as its plaintext value.
   - Copy its full ARN to an Amplify environment variable named PLANTNET_SECRET_ARN; set PLANTNET_REGION to that secret's region code (for example, ap-south-1). Amplify reserves names that start with AWS_.
   - Create an IAM policy allowing only secretsmanager:GetSecretValue on that one secret ARN.
   - Attach it to an IAM role whose trusted service is amplify.amazonaws.com, then attach that role to the app as its **SSR Compute role**. The app reads temporary role credentials using the AWS SDK; it never needs an AWS key pair.
   - Do not also set PLANTNET_API_KEY in Amplify. AWS warns that build environment secrets can be readable by users who can access deployment artifacts. See [Amplify SSR environment variables](https://docs.aws.amazon.com/amplify/latest/userguide/ssr-environment-variables.html) and [SSR Compute roles](https://docs.aws.amazon.com/amplify/latest/userguide/amplify-SSR-compute-role.html).
6. Add https://YOUR-AMPLIFY-DOMAIN/auth/callback to Supabase's auth redirect allowlist.

Creating an Amplify app, IAM role, and Secrets Manager secret uses AWS resources and may incur charges after any credits. Check the Billing console before enabling additional services. The app does not currently use S3, Bedrock, or AWS-hosted database services.

## Sources and design choices

- **Database:** Supabase Postgres fits the linked taxon, alias, claim, preparation, evidence, and source records; its RLS also protects private journal data. [Supabase Next.js quickstart](https://supabase.com/docs/guides/getting-started/quickstarts/nextjs)
- **Taxonomy:** Kew POWO/WCVP and GBIF support plant-name authority and name matching. Review reuse terms and cite the exact record before bulk import. [POWO](https://powo.science.kew.org/) · [GBIF species API](https://techdocs.gbif.org/en/openapi/v1/species)
- **Health facts:** NCCIH plant fact sheets provide source material for the starter health summaries. [NCCIH Herbs at a Glance](https://www.nccih.nih.gov/health/herbsataglance)
- **No model API key is currently needed:** Ask Maomao is database retrieval and citation display; it is intentionally useful without an AI key.

## Before publishing

Run npm run build. Review plant records and citations, check Supabase Auth redirect URLs, set the Amplify variables and secret described above, then deploy the selected GitHub branch. API keys are account-specific: create the Pl@ntNet key in your own Pl@ntNet account and the publishable project key in your own Supabase project; never send either private key to chat.
