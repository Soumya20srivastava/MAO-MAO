"use client";

import { useState, useEffect } from "react";
import { createSupabaseClient } from "@/lib/supabase/client";
import { BookmarkPlus, BookmarkCheck, Loader2 } from "lucide-react";
import { cn } from "@/lib/utils";

interface SaveToJournalProps {
  plantId: string;
  plantName: string;
}

export default function SaveToJournal({ plantId, plantName }: SaveToJournalProps) {
  const [saved, setSaved] = useState(false);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [userId, setUserId] = useState<string | null>(null);
  const supabase = createSupabaseClient();

  useEffect(() => {
    checkStatus();
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  async function checkStatus() {
    const { data: { user } } = await supabase.auth.getUser();
    if (!user) { setLoading(false); return; }
    setUserId(user.id);
    const { data } = await supabase
      .from("journal_entries")
      .select("id")
      .eq("user_id", user.id)
      .eq("plant_id", plantId)
      .maybeSingle();
    setSaved(!!data);
    setLoading(false);
  }

  async function toggle() {
    if (!userId) {
      window.location.href = "/journal";
      return;
    }
    setSaving(true);
    if (saved) {
      await supabase
        .from("journal_entries")
        .delete()
        .eq("user_id", userId)
        .eq("plant_id", plantId);
      setSaved(false);
    } else {
      await supabase.from("journal_entries").upsert({
        user_id: userId,
        plant_id: plantId,
      });
      setSaved(true);
    }
    setSaving(false);
  }

  if (loading) return null;

  return (
    <button
      onClick={toggle}
      disabled={saving}
      className={cn(
        "flex items-center gap-2 font-sans text-xs tracking-wider uppercase px-4 py-2 border transition-colors duration-200",
        saved
          ? "border-jade text-jade bg-jade/5 hover:bg-imperial-red/5 hover:text-imperial-red hover:border-imperial-red"
          : "border-muted-gold/40 text-ink/60 hover:border-jade hover:text-jade"
      )}
      aria-label={saved ? `Remove ${plantName} from journal` : `Save ${plantName} to journal`}
    >
      {saving ? (
        <Loader2 size={12} className="animate-spin" aria-hidden="true" />
      ) : saved ? (
        <BookmarkCheck size={12} aria-hidden="true" />
      ) : (
        <BookmarkPlus size={12} aria-hidden="true" />
      )}
      {saved ? "Saved" : "Save to journal"}
    </button>
  );
}
