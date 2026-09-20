"use client";

import { useState, useRef } from "react";
import Link from "next/link";
import { Send, Loader2, Sparkles, BookOpen, AlertCircle } from "lucide-react";
import { cn } from "@/lib/utils";
import type { AskResponse } from "@/app/api/ask/route";

// ── Markdown-like renderer (bold, italic, bullets) ───────────
function SimpleMarkdown({ text }: { text: string }) {
  const lines = text.split("\n");
  return (
    <div className="space-y-2">
      {lines.map((line, i) => {
        if (!line.trim()) return <div key={i} className="h-2" />;

        // Bold **text**
        const rendered = line
          .replace(/\*\*(.*?)\*\*/g, "<strong>$1</strong>")
          .replace(/\*(.*?)\*/g, "<em>$1</em>")
          .replace(/_(.*?)_/g, "<em>$1</em>");

        if (line.startsWith("• ") || line.startsWith("- ")) {
          return (
            <p
              key={i}
              className="font-sans text-sm text-ink/75 leading-relaxed pl-4"
              dangerouslySetInnerHTML={{ __html: "· " + rendered.replace(/^[•\-]\s/, "") }}
            />
          );
        }

        if (line.startsWith("#")) {
          return (
            <p
              key={i}
              className="font-serif text-lg font-light text-ink mt-3"
              dangerouslySetInnerHTML={{ __html: rendered.replace(/^#+\s/, "") }}
            />
          );
        }

        return (
          <p
            key={i}
            className="font-sans text-sm text-ink/75 leading-relaxed"
            dangerouslySetInnerHTML={{ __html: rendered }}
          />
        );
      })}
    </div>
  );
}

const SUGGESTED = [
  "What are calming herbs for anxiety?",
  "Is ginger safe during pregnancy?",
  "Which plants have established evidence for digestion?",
  "What is lavender used for?",
  "Are there herbs that interact with blood thinners?",
  "What plants help with sleep?",
];

export default function AskInterface() {
  const [question, setQuestion] = useState("");
  const [loading, setLoading] = useState(false);
  const [response, setResponse] = useState<AskResponse | null>(null);
  const textareaRef = useRef<HTMLTextAreaElement>(null);
  const resultsRef = useRef<HTMLDivElement>(null);

  const submit = async (q: string) => {
    const trimmed = q.trim();
    if (!trimmed || loading) return;
    setLoading(true);
    setResponse(null);

    try {
      const res = await fetch("/api/ask", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ question: trimmed }),
      });
      const data: AskResponse = await res.json();
      setResponse(data);
      setTimeout(() => resultsRef.current?.scrollIntoView({ behavior: "smooth", block: "start" }), 100);
    } catch {
      setResponse({
        answer: "",
        sources: [],
        plants: [],
        usedAI: false,
        error: "Network error. Please try again.",
      });
    } finally {
      setLoading(false);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      submit(question);
    }
  };

  return (
    <div className="max-w-3xl mx-auto">
      {/* ── Input ─────────────────────────────────────────── */}
      <div className="card-parchment p-6">
        <label htmlFor="ask-input" className="sr-only">Ask a question about plants</label>
        <textarea
          id="ask-input"
          ref={textareaRef}
          rows={3}
          value={question}
          onChange={(e) => setQuestion(e.target.value)}
          onKeyDown={handleKeyDown}
          placeholder="Ask anything about plants — uses, safety, evidence, interactions…"
          className="w-full bg-transparent font-serif text-lg font-light text-ink placeholder:text-ink/30 resize-none focus:outline-none leading-relaxed"
          aria-label="Your question"
          maxLength={500}
        />
        <div className="flex items-center justify-between mt-4 pt-4 border-t border-muted-gold/20">
          <p className="font-sans text-xs text-ink/30">
            {question.length}/500 · Press Enter to ask
          </p>
          <button
            onClick={() => submit(question)}
            disabled={loading || !question.trim()}
            className={cn(
              "flex items-center gap-2 px-5 py-2.5 font-sans text-xs tracking-wider uppercase transition-colors duration-200",
              loading || !question.trim()
                ? "bg-ink/20 text-ink/40 cursor-not-allowed"
                : "bg-jade-deep text-parchment hover:bg-jade"
            )}
            aria-label="Submit question"
          >
            {loading ? (
              <Loader2 size={14} className="animate-spin" aria-hidden="true" />
            ) : (
              <Send size={14} aria-hidden="true" />
            )}
            {loading ? "Thinking…" : "Ask"}
          </button>
        </div>
      </div>

      {/* ── Suggested questions ───────────────────────────── */}
      {!response && !loading && (
        <div className="mt-6">
          <p className="font-sans text-xs tracking-wider uppercase text-ink/40 mb-3">
            Try asking
          </p>
          <div className="flex flex-wrap gap-2">
            {SUGGESTED.map((s) => (
              <button
                key={s}
                onClick={() => { setQuestion(s); submit(s); }}
                className="font-sans text-xs text-ink/60 hover:text-jade border border-ink/15 hover:border-jade px-3 py-1.5 transition-colors duration-150 text-left"
              >
                {s}
              </button>
            ))}
          </div>
        </div>
      )}

      {/* ── Loading state ─────────────────────────────────── */}
      {loading && (
        <div className="mt-8 flex items-center gap-3 text-ink/50">
          <Loader2 size={16} className="animate-spin" aria-hidden="true" />
          <p className="font-sans text-sm italic">
            Searching the herbarium and assembling an answer…
          </p>
        </div>
      )}

      {/* ── Response ──────────────────────────────────────── */}
      {response && (
        <div ref={resultsRef} className="mt-8 space-y-6">
          {response.error ? (
            <div className="p-4 border border-imperial-red/30 bg-imperial-red/5 flex gap-3" role="alert">
              <AlertCircle size={16} className="text-imperial-red flex-shrink-0 mt-0.5" aria-hidden="true" />
              <p className="font-sans text-sm text-ink/70">{response.error}</p>
            </div>
          ) : (
            <>
              {/* AI/retrieval badge */}
              <div className="flex items-center gap-2">
                {response.usedAI ? (
                  <span className="flex items-center gap-1.5 font-sans text-[10px] tracking-wider uppercase text-jade bg-jade/10 px-2 py-1">
                    <Sparkles size={10} aria-hidden="true" /> AI-assisted answer
                  </span>
                ) : (
                  <span className="flex items-center gap-1.5 font-sans text-[10px] tracking-wider uppercase text-muted-gold bg-muted-gold/10 px-2 py-1">
                    <BookOpen size={10} aria-hidden="true" /> Retrieved from herbarium
                  </span>
                )}
              </div>

              {/* Answer */}
              <div className="card-parchment p-6">
                <SimpleMarkdown text={response.answer} />
              </div>

              {/* Related plants */}
              {response.plants.length > 0 && (
                <div>
                  <p className="font-sans text-xs tracking-wider uppercase text-ink/40 mb-3">
                    Plants referenced
                  </p>
                  <div className="flex flex-wrap gap-3">
                    {response.plants.map((p) => (
                      <Link
                        key={p.slug}
                        href={`/herbarium/${p.slug}`}
                        className="card-parchment px-4 py-2.5 hover:shadow-md transition-shadow duration-200 group"
                      >
                        <p className="font-serif text-sm font-light text-ink group-hover:text-jade transition-colors">
                          {p.common_name}
                        </p>
                        <p className="font-sans text-[10px] italic text-ink/40">{p.scientific_name}</p>
                      </Link>
                    ))}
                  </div>
                </div>
              )}

              {/* Sources */}
              {response.sources.length > 0 && (
                <div>
                  <p className="font-sans text-xs tracking-wider uppercase text-ink/40 mb-2">
                    Sources
                  </p>
                  <ul className="space-y-1">
                    {response.sources.map((s, i) => (
                      <li key={i}>
                        <a
                          href={s.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="font-sans text-xs text-jade hover:underline"
                        >
                          {s.name}
                        </a>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {/* Ask another */}
              <button
                onClick={() => { setQuestion(""); setResponse(null); textareaRef.current?.focus(); }}
                className="font-sans text-xs tracking-wider uppercase text-ink/50 hover:text-ink border-b border-ink/20 hover:border-ink pb-0.5 transition-colors"
              >
                Ask another question →
              </button>
            </>
          )}
        </div>
      )}
    </div>
  );
}
