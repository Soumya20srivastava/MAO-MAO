/**
 * Public Supabase client — safe to use in Client Components and browser code.
 * Uses the anon key (NEXT_PUBLIC_*) — subject to Row Level Security.
 * Never bypasses RLS.
 */
import { createBrowserClient } from "@supabase/ssr";

export function createSupabaseClient() {
  return createBrowserClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
  );
}
