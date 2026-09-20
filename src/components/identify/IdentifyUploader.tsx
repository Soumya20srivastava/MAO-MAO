"use client";

import { useState, useRef, useCallback } from "react";
import Image from "next/image";
import Link from "next/link";
import { Upload, X, Loader2, AlertCircle, CheckCircle2, Leaf } from "lucide-react";
import { cn } from "@/lib/utils";
import type { IdentifyResponse, PlantNetResult } from "@/app/api/identify/route";

// ── Confidence colour ────────────────────────────────────────
function confidenceColor(score: number) {
  if (score >= 0.6) return "text-jade";
  if (score >= 0.3) return "text-muted-gold";
  return "text-dusty-rose";
}

function confidenceLabel(score: number) {
  if (score >= 0.6) return "High confidence";
  if (score >= 0.3) return "Moderate confidence";
  return "Low confidence";
}

// ── Result card ───────────────────────────────────────────────
function ResultCard({
  result,
  rank,
}: {
  result: PlantNetResult;
  rank: number;
}) {
  const pct = Math.round(result.score * 100);
  return (
    <div className={cn("card-parchment p-4", rank === 0 && "border-jade/40")}>
      <div className="flex items-start justify-between gap-3">
        <div className="flex-1 min-w-0">
          {rank === 0 && (
            <p className="font-sans text-[10px] tracking-wider uppercase text-jade mb-1">
              Best match
            </p>
          )}
          <p className="font-serif text-lg font-light text-ink leading-tight">
            {result.species.scientificNameWithoutAuthor}
          </p>
          {result.species.commonNames.length > 0 && (
            <p className="font-sans text-xs text-ink/60 mt-0.5">
              {result.species.commonNames.slice(0, 2).join(", ")}
            </p>
          )}
          <p className="font-sans text-[10px] text-ink/40 uppercase tracking-wider mt-1">
            {result.species.family.scientificNameWithoutAuthor}
          </p>
        </div>
        <div className="text-right flex-shrink-0">
          <p className={cn("font-serif text-2xl font-light", confidenceColor(result.score))}>
            {pct}%
          </p>
          <p className={cn("font-sans text-[10px] uppercase tracking-wider", confidenceColor(result.score))}>
            {confidenceLabel(result.score)}
          </p>
        </div>
      </div>
      {/* Confidence bar */}
      <div className="mt-3 h-0.5 bg-ink/10 rounded-full overflow-hidden">
        <div
          className={cn(
            "h-full rounded-full transition-all duration-700",
            result.score >= 0.6
              ? "bg-jade"
              : result.score >= 0.3
              ? "bg-muted-gold"
              : "bg-dusty-rose"
          )}
          style={{ width: `${pct}%` }}
        />
      </div>
    </div>
  );
}

// ── Main component ────────────────────────────────────────────
export default function IdentifyUploader() {
  const [preview, setPreview] = useState<string | null>(null);
  const [file, setFile] = useState<File | null>(null);
  const [dragging, setDragging] = useState(false);
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<IdentifyResponse | null>(null);
  const [error, setError] = useState<string | null>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  const handleFile = useCallback((f: File) => {
    if (!f.type.startsWith("image/")) {
      setError("Please upload an image file (JPEG, PNG, or WebP).");
      return;
    }
    setFile(f);
    setResult(null);
    setError(null);
    const url = URL.createObjectURL(f);
    setPreview(url);
  }, []);

  const onDrop = useCallback(
    (e: React.DragEvent) => {
      e.preventDefault();
      setDragging(false);
      const f = e.dataTransfer.files[0];
      if (f) handleFile(f);
    },
    [handleFile]
  );

  const onInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const f = e.target.files?.[0];
    if (f) handleFile(f);
  };

  const reset = () => {
    setPreview(null);
    setFile(null);
    setResult(null);
    setError(null);
    if (inputRef.current) inputRef.current.value = "";
  };

  const identify = async () => {
    if (!file) return;
    setLoading(true);
    setError(null);
    setResult(null);

    try {
      const form = new FormData();
      form.append("image", file);

      const res = await fetch("/api/identify", { method: "POST", body: form });
      const data: IdentifyResponse = await res.json();

      if (!res.ok || data.error) {
        setError(data.error ?? "Identification failed. Please try again.");
      } else {
        setResult(data);
      }
    } catch {
      setError("Network error. Please check your connection and try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-2xl mx-auto">
      {/* ── Upload zone ──────────────────────────────────── */}
      {!preview ? (
        <div
          onDragOver={(e) => { e.preventDefault(); setDragging(true); }}
          onDragLeave={() => setDragging(false)}
          onDrop={onDrop}
          onClick={() => inputRef.current?.click()}
          role="button"
          tabIndex={0}
          onKeyDown={(e) => e.key === "Enter" && inputRef.current?.click()}
          aria-label="Upload plant image — click or drag and drop"
          className={cn(
            "border-2 border-dashed p-16 flex flex-col items-center gap-4 cursor-pointer transition-all duration-200",
            dragging
              ? "border-jade bg-jade/5"
              : "border-muted-gold/40 hover:border-jade hover:bg-jade/3"
          )}
        >
          <Upload size={32} className="text-muted-gold" aria-hidden="true" />
          <div className="text-center">
            <p className="font-serif text-xl font-light text-ink mb-1">
              Drop a plant photograph here
            </p>
            <p className="font-sans text-sm text-ink/50">
              or click to browse — JPEG, PNG, WebP · max 10 MB
            </p>
          </div>
          <p className="font-sans text-xs text-ink/40 max-w-xs text-center leading-relaxed">
            For best results: photograph the leaves, flowers, or bark clearly against a plain background.
          </p>
          <input
            ref={inputRef}
            type="file"
            accept="image/jpeg,image/png,image/webp"
            onChange={onInputChange}
            className="sr-only"
            aria-hidden="true"
          />
        </div>
      ) : (
        /* ── Preview + identify ───────────────────────── */
        <div>
          <div className="relative">
            <div className="relative aspect-[4/3] w-full overflow-hidden border border-muted-gold/20">
              <Image
                src={preview}
                alt="Uploaded plant specimen"
                fill
                className="object-cover"
              />
            </div>
            <button
              onClick={reset}
              className="absolute top-3 right-3 p-1.5 bg-ink/70 text-parchment hover:bg-ink transition-colors rounded-sm"
              aria-label="Remove image and start over"
            >
              <X size={14} />
            </button>
          </div>

          <div className="mt-4 flex items-center gap-3">
            <button
              onClick={identify}
              disabled={loading}
              className={cn(
                "flex-1 py-3 font-sans text-sm tracking-wider uppercase transition-colors duration-200",
                loading
                  ? "bg-jade/50 text-parchment/70 cursor-not-allowed"
                  : "bg-jade-deep text-parchment hover:bg-jade"
              )}
            >
              {loading ? (
                <span className="flex items-center justify-center gap-2">
                  <Loader2 size={14} className="animate-spin" aria-hidden="true" />
                  Identifying…
                </span>
              ) : (
                "Identify this specimen"
              )}
            </button>
            <button
              onClick={reset}
              className="px-4 py-3 border border-ink/20 font-sans text-sm text-ink/60 hover:border-ink/40 hover:text-ink transition-colors"
              aria-label="Try a different image"
            >
              Change
            </button>
          </div>
        </div>
      )}

      {/* ── Error state ───────────────────────────────── */}
      {error && (
        <div
          className="mt-6 p-4 border border-imperial-red/30 bg-imperial-red/5 flex gap-3 items-start"
          role="alert"
        >
          <AlertCircle size={16} className="text-imperial-red flex-shrink-0 mt-0.5" aria-hidden="true" />
          <p className="font-sans text-sm text-ink/70">{error}</p>
        </div>
      )}

      {/* ── Results ───────────────────────────────────── */}
      {result && !error && (
        <div className="mt-8 space-y-6">
          {/* DB match banner — Stage 7 */}
          {result.matchedPlant && (
            <div className="p-5 border border-jade/30 bg-jade/5">
              <div className="flex items-start gap-3">
                <CheckCircle2 size={20} className="text-jade flex-shrink-0 mt-0.5" aria-hidden="true" />
                <div className="flex-1 min-w-0">
                  <p className="font-sans text-xs tracking-wider uppercase text-jade mb-1">
                    Found in our herbarium
                  </p>
                  <p className="font-serif text-xl font-light text-ink">
                    {result.matchedPlant.common_name}
                  </p>
                  <p className="font-sans text-xs italic text-ink/50 mb-3">
                    {result.matchedPlant.scientific_name}
                  </p>
                  <Link
                    href={`/herbarium/${result.matchedPlant.slug}`}
                    className="inline-block font-sans text-xs tracking-wider uppercase text-jade border-b border-jade/40 hover:border-jade pb-0.5 transition-colors"
                  >
                    View full profile →
                  </Link>
                </div>
              </div>
            </div>
          )}

          {/* No DB match */}
          {result.identified && !result.matchedPlant && (
            <div className="p-4 border border-muted-gold/30 bg-muted-gold/5 flex gap-3 items-start">
              <Leaf size={16} className="text-muted-gold flex-shrink-0 mt-0.5" aria-hidden="true" />
              <p className="font-sans text-sm text-ink/70">
                Identified but not yet in our herbarium. Browse the{" "}
                <Link href="/herbarium" className="text-jade hover:underline">
                  full collection
                </Link>{" "}
                or{" "}
                <Link href="/ask" className="text-jade hover:underline">
                  ask Maomao
                </Link>{" "}
                about this plant.
              </p>
            </div>
          )}

          {/* Candidate list */}
          {result.results.length > 0 && (
            <div>
              <p className="font-sans text-xs tracking-wider uppercase text-ink/40 mb-3">
                Top candidates from PlantNet
              </p>
              <div className="space-y-3">
                {result.results.map((r, i) => (
                  <ResultCard key={i} result={r} rank={i} />
                ))}
              </div>
            </div>
          )}

          {/* Disclaimer */}
          <p className="font-sans text-xs text-ink/40 leading-relaxed border-t border-muted-gold/20 pt-4">
            Identification is provided by{" "}
            <a
              href="https://plantnet.org"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:underline"
            >
              PlantNet
            </a>
            . Always verify with a qualified botanist before consuming or applying any plant.
          </p>
        </div>
      )}
    </div>
  );
}
