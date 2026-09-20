import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import AuthGate from "@/components/journal/AuthGate";
import JournalClient from "@/components/journal/JournalClient";
import { createSupabaseSessionClient } from "@/lib/supabase/server-session";

export const metadata = {
  title: "Journal — MAOMAO",
  description: "Your personal botanical journal. Save plants and add private notes.",
};

export default async function JournalPage({
  searchParams,
}: {
  searchParams: { error?: string };
}) {
  // Check for active session (server-side, cookie-based)
  let user = null;
  try {
    const supabase = createSupabaseSessionClient();
    const { data } = await supabase.auth.getUser();
    user = data.user;
  } catch {
    // Supabase not configured — show gate with graceful message
  }

  return (
    <>
      <Navbar />
      <main className="pt-28 pb-24 min-h-screen">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="mb-12">
            <p className="font-sans text-xs tracking-[0.3em] uppercase text-muted-gold mb-3">
              Personal collection
            </p>
            <h1 className="font-serif text-[clamp(2.5rem,6vw,5rem)] font-light text-ink mb-4">
              Your Journal
            </h1>
            {!user && (
              <p className="font-sans text-sm text-ink/60 max-w-md leading-relaxed">
                Save plants from the herbarium, add personal notes, and build your own
                botanical reference. Sign in with a magic link — no password needed.
              </p>
            )}
            <hr className="ink-rule mt-8" />
          </div>

          {searchParams.error === "auth_failed" && (
            <div className="max-w-md mb-8 p-4 border border-imperial-red/30 bg-imperial-red/5">
              <p className="font-sans text-sm text-ink/70">
                The sign-in link has expired. Please request a new one.
              </p>
            </div>
          )}

          {user ? <JournalClient user={user} /> : <AuthGate />}
        </div>
      </main>
      <Footer />
    </>
  );
}
