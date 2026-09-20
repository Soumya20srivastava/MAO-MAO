"use client";

import { useState } from "react";
import { createSupabaseClient } from "@/lib/supabase/client";
import { Loader2, Mail, CheckCircle2 } from "lucide-react";
import { cn } from "@/lib/utils";

export default function AuthGate() {
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);
  const [sent, setSent] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim() || loading) return;
    setLoading(true);
    setError(null);

    const supabase = createSupabaseClient();
    const { error } = await supabase.auth.signInWithOtp({
      email: email.trim(),
      options: {
        emailRedirectTo: `${window.location.origin}/auth/callback?next=/journal`,
      },
    });

    setLoading(false);
    if (error) {
      setError(error.message);
    } else {
      setSent(true);
    }
  };

  if (sent) {
    return (
      <div className="max-w-md mx-auto text-center card-parchment p-8">
        <CheckCircle2 size={32} className="text-jade mx-auto mb-4" aria-hidden="true" />
        <h2 className="font-serif text-2xl font-light text-ink mb-2">Check your inbox</h2>
        <p className="font-sans text-sm text-ink/60 leading-relaxed">
          A magic link has been sent to <strong>{email}</strong>. Click the link to sign
          in — no password needed.
        </p>
        <button
          onClick={() => { setSent(false); setEmail(""); }}
          className="mt-6 font-sans text-xs text-ink/40 hover:text-ink underline transition-colors"
        >
          Use a different email
        </button>
      </div>
    );
  }

  return (
    <div className="max-w-md mx-auto">
      <div className="card-parchment p-8">
        <div className="flex items-center gap-3 mb-6">
          <Mail size={20} className="text-muted-gold" aria-hidden="true" />
          <h2 className="font-serif text-xl font-light text-ink">Sign in to your Journal</h2>
        </div>
        <p className="font-sans text-sm text-ink/60 mb-6 leading-relaxed">
          Enter your email and we&rsquo;ll send a magic link — no password required.
          Your journal is tied to your account.
        </p>

        <form onSubmit={handleSubmit}>
          <label htmlFor="email" className="sr-only">Email address</label>
          <input
            id="email"
            type="email"
            required
            placeholder="your@email.com"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full px-4 py-3 bg-cream border border-muted-gold/30 font-sans text-sm text-ink placeholder:text-ink/30 focus:outline-none focus:border-jade transition-colors mb-4"
            aria-label="Email address"
          />
          {error && (
            <p className="font-sans text-xs text-imperial-red mb-3" role="alert">{error}</p>
          )}
          <button
            type="submit"
            disabled={loading || !email.trim()}
            className={cn(
              "w-full py-3 font-sans text-sm tracking-wider uppercase transition-colors",
              loading || !email.trim()
                ? "bg-ink/20 text-ink/40 cursor-not-allowed"
                : "bg-jade-deep text-parchment hover:bg-jade"
            )}
          >
            {loading ? (
              <span className="flex items-center justify-center gap-2">
                <Loader2 size={14} className="animate-spin" aria-hidden="true" /> Sending…
              </span>
            ) : (
              "Send magic link"
            )}
          </button>
        </form>
      </div>
      <p className="font-sans text-xs text-ink/40 text-center mt-4 leading-relaxed">
        Your email is used only for authentication. No marketing emails.
      </p>
    </div>
  );
}
