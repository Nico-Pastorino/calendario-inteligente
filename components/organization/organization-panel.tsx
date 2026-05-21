import type { ReactNode } from "react";
import { CalendarCheck, CalendarX2, ListChecks } from "lucide-react";
import { format, parseISO } from "date-fns";
import { es } from "date-fns/locale";
import type { CalendarEvent } from "@/types/domain";
import { EventCard } from "@/components/events/event-card";
import { getMonthSummary, getRecommendedFreeDates, sortByDateTime } from "@/lib/intelligence/insights";

export function OrganizationPanel({
  events,
  onEventClick,
  onDateClick
}: {
  events: CalendarEvent[];
  onEventClick: (event: CalendarEvent) => void;
  onDateClick: (date: string) => void;
}) {
  const upcoming = events.filter((event) => parseISO(event.date) >= new Date(new Date().toDateString())).sort(sortByDateTime);
  const freeDates = getRecommendedFreeDates(events);
  const summary = getMonthSummary(events);

  return (
    <section className="space-y-5">
      <div className="grid grid-cols-3 gap-3">
        <SummaryCard icon={<ListChecks size={18} />} label="Este mes" value={`${summary.eventCount}`} />
        <SummaryCard icon={<CalendarX2 size={18} />} label="Semanas vacias" value={`${summary.emptyWeeks}`} />
        <SummaryCard icon={<CalendarCheck size={18} />} label="Libres" value={`${freeDates.length}`} />
      </div>

      <section>
        <h2 className="mb-3 text-lg font-black text-ink">Proximos eventos</h2>
        <div className="grid gap-3">
          {upcoming.length ? (
            upcoming.slice(0, 8).map((event) => <EventCard key={event.id} event={event} onClick={onEventClick} />)
          ) : (
            <div className="rounded-3xl border border-dashed border-line bg-white p-5 text-sm text-slate-500">
              No hay eventos proximos cargados.
            </div>
          )}
        </div>
      </section>

      <section>
        <h2 className="mb-3 text-lg font-black text-ink">Viernes y sabados libres</h2>
        <div className="grid gap-2">
          {freeDates.map((date) => (
            <button
              key={date.date}
              className="flex items-center justify-between rounded-2xl border border-line bg-white p-4 text-left shadow-sm"
              onClick={() => onDateClick(date.date)}
            >
              <span>
                <span className="block text-sm font-black text-ink">{date.label}</span>
                <span className="text-xs font-semibold text-slate-500">Recomendado para avisar o proponer evento</span>
              </span>
              <span className="rounded-full bg-emerald-50 px-3 py-1 text-xs font-black text-leaf">Libre</span>
            </button>
          ))}
        </div>
      </section>

      {summary.nextEvent ? (
        <section className="rounded-3xl bg-ink p-5 text-white">
          <p className="text-xs font-black uppercase text-blue-100">Proxima fecha</p>
          <h2 className="mt-2 text-xl font-black">{summary.nextEvent.title}</h2>
          <p className="mt-1 text-sm text-slate-200">
            {format(parseISO(summary.nextEvent.date), "EEEE d 'de' MMMM", { locale: es })} · {summary.nextEvent.startTime}
          </p>
        </section>
      ) : null}
    </section>
  );
}

function SummaryCard({ icon, label, value }: { icon: ReactNode; label: string; value: string }) {
  return (
    <article className="rounded-3xl border border-line bg-white p-4 shadow-sm">
      <div className="mb-3 grid size-9 place-items-center rounded-2xl bg-slate-100 text-slate-600">{icon}</div>
      <div className="text-2xl font-black text-ink">{value}</div>
      <div className="mt-1 text-[11px] font-bold text-slate-500">{label}</div>
    </article>
  );
}
