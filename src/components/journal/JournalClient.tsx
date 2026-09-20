"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { createSupabaseClient } from "@/lib/supabase/client";
import { Loader2, BookOpen, Trash2, LogOut } from "lucide-react";
import type { User } from "@supabase/supabase-js";

interface JournalEntry {
  id: string;
  plant_id: string;
  note: string | null;
  created_at: string;
  plants: {
    slug: string;
    common_name: string;
    scientific_name: string;
  };
}

interface JournalClientProps {
  user: User;
}

export default function JournalClient({ user }: JournalClientProps) {
  const [entries, setEntries] = useState<JournalEntry[]>([]);
  const [loading, setLoading] = useState(true);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [editNote, setEditNote] = useState("");
  const [saving, setSaving] = useState(false);
  const supabase = createSupabaseClient();

  useEffect(() => {
    fetchEntries();
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  async function fetchEntries() {
    setLoading(true);
    const { data } = await supabase
      .from("journal_entries")
      .select("id, plant_id, note, created_at, plants(slug, common_name, scientific_name)")
      .eq("user_id", user.id)
      .order("created_at", { ascending: false });
    setEntries((data as unknown as JournalEntry[]) ?? []);
    setLoading(false);
  }

  async function deleteEntry(id: string) {
    await supabase.from("journal_entries").delete().eq("id", id);
    setEntries((prev) => prev.filter((e) => e.id !== id));
  }

  async function saveNote(id: string) {
    setSaving(true);
    await supabase
      .from("journal_entries")
      .update({ note: editNote })
      .eq("id", id);
    setEntries((prev) =>
      prev.map((e) => (e.id === id ? { ...e, note: editNote } : e))
    );
    setSaving(false);
    setEditingId(null);
  }

  async function signOut() {
    await supabase.auth.signOut();
    window.location.reload();
  }

  return (
    <div className="max-w-3xl mx-auto">
      {/* Header */}
      <div className="flex items-center justify-between mb-8">
        <div>
          <p className="font-sans text-xs text-ink/40 uppercase tracking-wider mb-1">Signed in as</p>
          <p className="font-sans text-sm text-ink/70">{user.email}</p>
        </div>
        <button
          onClick={signOut}
          className="flex items-center gap-1.5 font-sans text-xs text-ink/40 hover:text-ink transition-colors uppercase tracking-wider"
          aria-label="Sign out"
        >
          <LogOut size={12} aria-hidden="true" /> Sign out
        </button>
      </div>

      {loading ? (
        <div className="flex items-center gap-3 text-ink/40 py-12">
          <Loader2 size={16} className="animate-spin" aria-hidden="true" />
          <span className="font-sans text-sm">Loading your journal…</span>
        </div>
      ) : entries.length === 0 ? (
        <div className="text-center py-16 card-parchment">
          <BookOpen size={32} className="text-muted-gold/50 mx-auto mb-4" aria-hidden="true" />
          <h2 className="font-serif text-2xl font-light text-ink mb-2">Your journal is empty</h2>
          <p className="font-sans text-sm text-ink/50 mb-6">
            Save plants from the herbarium to start building your personal collection.
          </p>
          <Link
            href="/herbarium"
            className="inline-block font-sans text-xs tracking-wider uppercase text-jade border-b border-jade/40 pb-0.5"
          >
            Browse the herbarium →
          </Link>
        </div>
      ) : (
        <div className="space-y-4">
          <p className="font-sans text-xs text-ink/40 uppercase tracking-wider mb-6">
            {entries.length} saved {entries.length === 1 ? "specimen" : "specimens"}
          </p>
          {entries.map((entry) => (
            <div key={entry.id} className="card-parchment p-5">
              <div className="flex items-start justify-between gap-4">
                <div className="flex-1 min-w-0">
                  <Link
                    href={`/herbarium/${entry.plants.slug}`}
                    className="font-serif text-lg font-light text-ink hover:text-jade transition-colors"
                  >
                    {entry.plants.common_name}
                  </Link>
                  <p className="font-sans text-xs italic text-ink/50 mb-3">
                    {entry.plants.scientific_name}
                  </p>

                  {editingId === entry.id ? (
                    <div>
                      <textarea
                        rows={3}
                        value={editNote}
                        onChange={(e) => setEditNote(e.target.value)}
                        className="w-full px-3 py-2 bg-cream border border-muted-gold/30 font-sans text-sm text-ink placeholder:text-ink/30 focus:outline-none focus:border-jade resize-none"
                        placeholder="Add a personal note…"
                        aria-label="Personal note"
                      />
                      <div className="flex gap-3 mt-2">
                        <button
                          onClick={() => saveNote(entry.id)}
                          disabled={saving}
                          className="font-sans text-xs tracking-wider uppercase text-jade border-b border-jade/40 pb-0.5 hover:border-jade transition-colors"
                        >
                          {saving ? "Saving…" : "Save note"}
                        </button>
                        <button
                          onClick={() => setEditingId(null)}
                          className="font-sans text-xs text-ink/40 hover:text-ink transition-colors"
                        >
                          Cancel
                        </button>
                      </div>
                    </div>
                  ) : (
                    <div>
                      {entry.note ? (
                        <p className="font-sans text-sm text-ink/65 italic leading-relaxed mb-2">
                          &ldquo;{entry.note}&rdquo;
                        </p>
                      ) : null}
                      <button
                        onClick={() => { setEditingId(entry.id); setEditNote(entry.note ?? ""); }}
                        className="font-sans text-xs text-ink/40 hover:text-jade transition-colors underline"
                      >
                        {entry.note ? "Edit note" : "Add a note"}
                      </button>
                    </div>
                  )}
                </div>

                <div className="flex flex-col items-end gap-3">
                  <p className="font-sans text-[10px] text-ink/30">
                    {new Date(entry.created_at).toLocaleDateString("en-GB", {
                      day: "numeric", month: "short", year: "numeric",
                    })}
                  </p>
                  <button
                    onClick={() => deleteEntry(entry.id)}
                    className="text-ink/25 hover:text-imperial-red transition-colors"
                    aria-label={`Remove ${entry.plants.common_name} from journal`}
                  >
                    <Trash2 size={14} aria-hidden="true" />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
