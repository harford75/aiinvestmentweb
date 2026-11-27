import type { Metadata } from "next";
import StrategiesPanel from "@/components/strategies-panel";
import { COMPANIES } from "@/lib/data/companies";

export const metadata: Metadata = {
  title: "Investment Strategies — AI Investment Web",
  description:
    "The AI industry grouped into investable themes: picks and shovels, the power bottleneck, model makers, data moats, applied AI and physical AI. Educational only — not financial advice.",
};

export default function StrategiesPage() {
  return (
    <div className="min-h-0 flex-1 overflow-y-auto">
      <StrategiesPanel companies={COMPANIES} />
    </div>
  );
}
