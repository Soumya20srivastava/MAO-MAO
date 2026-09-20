import type { EvidenceLevel } from "@/types/plant";
import { cn } from "@/lib/utils";

const CONFIG: Record<
  EvidenceLevel,
  { label: string; dot: string; bg: string; text: string; tooltip: string }
> = {
  traditional_use: {
    label: "Traditional Use",
    dot: "bg-dusty-rose",
    bg: "bg-dusty-rose/15",
    text: "text-dusty-rose",
    tooltip: "Recorded in historical or ethnobotanical sources. Cultural practice — not a clinical claim.",
  },
  preliminary_evidence: {
    label: "Preliminary Evidence",
    dot: "bg-muted-gold",
    bg: "bg-muted-gold/15",
    text: "text-muted-gold",
    tooltip: "Early or in vitro studies suggest an effect. Promising, but not yet replicated at scale.",
  },
  established_evidence: {
    label: "Established Evidence",
    dot: "bg-jade",
    bg: "bg-jade/15",
    text: "text-jade",
    tooltip: "Supported by multiple peer-reviewed human studies. Not a substitute for clinical care.",
  },
};

interface EvidenceBadgeProps {
  level: EvidenceLevel;
  size?: "sm" | "md";
}

export default function EvidenceBadge({ level, size = "md" }: EvidenceBadgeProps) {
  const c = CONFIG[level];
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 font-sans uppercase tracking-wider",
        c.bg,
        c.text,
        size === "sm" ? "text-[9px] px-1.5 py-0.5" : "text-[10px] px-2 py-1"
      )}
      title={c.tooltip}
      aria-label={`Evidence level: ${c.label}. ${c.tooltip}`}
    >
      <span className={cn("rounded-full flex-shrink-0", c.dot, size === "sm" ? "w-1.5 h-1.5" : "w-2 h-2")} aria-hidden="true" />
      {c.label}
    </span>
  );
}
