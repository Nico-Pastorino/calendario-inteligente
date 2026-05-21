import { CalendarCheck, Info, Lightbulb } from "lucide-react";
import type { CalendarInsight } from "@/types/domain";
import { cn } from "@/lib/utils";

const tone = {
  info: { icon: Info, className: "bg-blue-50 text-brand" },
  success: { icon: CalendarCheck, className: "bg-emerald-50 text-leaf" },
  warning: { icon: Lightbulb, className: "bg-yellow-50 text-amber-700" }
};

export function InsightCard({ insight }: { insight: CalendarInsight }) {
  const config = tone[insight.tone];
  const Icon = config.icon;

  return (
    <article className="min-w-[16rem] rounded-3xl border border-line bg-white p-4 shadow-sm">
      <div className={cn("mb-4 grid size-10 place-items-center rounded-2xl", config.className)}>
        <Icon size={20} />
      </div>
      <h3 className="text-base font-black text-ink">{insight.title}</h3>
      <p className="mt-1 text-sm leading-6 text-slate-600">{insight.detail}</p>
    </article>
  );
}
