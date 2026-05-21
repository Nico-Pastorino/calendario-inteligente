import { Clock3, MapPin } from "lucide-react";
import type { CalendarEvent } from "@/types/domain";
import { formatEventDate } from "@/components/calendar/event-calendar";

export function EventCard({ event, onClick }: { event: CalendarEvent; onClick: (event: CalendarEvent) => void }) {
  return (
    <button
      className="w-full rounded-3xl border border-line bg-white p-4 text-left shadow-sm transition hover:-translate-y-0.5 hover:shadow-soft"
      onClick={() => onClick(event)}
      type="button"
    >
      <div className="flex items-start gap-3">
        <span className="mt-1 size-3 shrink-0 rounded-full" style={{ backgroundColor: event.color }} />
        <div className="min-w-0 flex-1">
          <div className="flex items-start justify-between gap-3">
            <div>
              <p className="text-xs font-bold uppercase text-slate-400">{event.category || "Sin categoria"}</p>
              <h3 className="mt-1 text-lg font-black text-ink">{event.title}</h3>
            </div>
          </div>
          <div className="mt-3 grid gap-2 text-sm font-semibold text-slate-600">
            <span className="inline-flex items-center gap-2">
              <Clock3 size={16} className="text-brand" />
              {formatEventDate(event)} · {event.startTime} a {event.endTime}
            </span>
            {event.location ? (
              <span className="inline-flex items-center gap-2">
                <MapPin size={16} className="text-leaf" />
                {event.location}
              </span>
            ) : null}
          </div>
        </div>
      </div>
    </button>
  );
}
