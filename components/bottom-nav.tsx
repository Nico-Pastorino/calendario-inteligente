"use client";

import { CalendarDays, ListChecks, PlusCircle } from "lucide-react";
import { cn } from "@/lib/utils";

const items = [
  { id: "calendar", label: "Calendario", icon: CalendarDays },
  { id: "new", label: "Nuevo", icon: PlusCircle },
  { id: "organize", label: "Organizacion", icon: ListChecks }
] as const;

export type AppView = (typeof items)[number]["id"];

export function BottomNav({ active, onChange }: { active: AppView; onChange: (view: AppView) => void }) {
  return (
    <nav className="fixed inset-x-0 bottom-0 z-50 mx-auto max-w-3xl px-3 safe-pb">
      <div className="grid grid-cols-3 rounded-3xl border border-line bg-white/95 p-2 shadow-soft backdrop-blur">
        {items.map((item) => {
          const Icon = item.icon;
          const selected = active === item.id;

          return (
            <button
              key={item.id}
              className={cn(
                "flex h-12 flex-col items-center justify-center gap-0.5 rounded-2xl text-[11px] font-bold transition",
                selected ? "bg-ink text-white" : "text-slate-500 hover:bg-slate-100 hover:text-ink"
              )}
              onClick={() => onChange(item.id)}
              type="button"
            >
              <Icon size={18} />
              <span>{item.label}</span>
            </button>
          );
        })}
      </div>
    </nav>
  );
}
