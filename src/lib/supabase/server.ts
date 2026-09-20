/**
 * Server-only Supabase client — NEVER import this in Client Components.
 * Uses the service-role key which bypasses Row Level Security.
 *
 * Use ONLY for:
 *   1. Stage 4 seed script  — inserting plant data as admin
 *   2. Stage 9 RAG API route — reading plant context for LLM
 *   3. Any future admin/background operations
 *
 * The "server-only" package causes a build error if this file is
 * accidentally imported into a Client Component.
 */
import "server-only";
import { createClient } from "@supabase/supabase-js";

export function createSupabaseServerClient() {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const serviceKey = process.env.SUPABASE_SERVICE_ROLE_KEY;

  if (!url || !serviceKey) {
    throw new Error(
      "Missing Supabase server credentials. " +
        "Set NEXT_PUBLIC_SUPABASE_URL and SUPABASE_SERVICE_ROLE_KEY in .env.local"
    );
  }

  return createClient(url, serviceKey, {
    auth: {
      // Service role client should not persist sessions
      autoRefreshToken: false,
      persistSession: false,
    },
  });
}
