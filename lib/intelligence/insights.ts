import {
  addDays,
  eachDayOfInterval,
  endOfMonth,
  endOfWeek,
  format,
  isSameDay,
  parseISO,
  startOfDay,
  startOfMonth,
  startOfWeek
} from "date-fns";
import { es } from "date-fns/locale";
import type { CalendarEvent, CalendarInsight } from "@/types/domain";

export function buildCalendarInsights(events: CalendarEvent[]): CalendarInsight[] {
  const today = startOfDay(new Date());
  const next21Days = eachDayOfInterval({ start: today, end: addDays(today, 21) });
  const upcoming = events.filter((event) => parseISO(event.date) >= today).sort(sortByDateTime);
  const next15 = upcoming.filter((event) => parseISO(event.date) <= addDays(today, 15));
  const insights: CalendarInsight[] = [];

  const freeFriday = next21Days.find((day) => isRecommendedFreeDay(day) && day.getDay() === 5 && !hasEventOn(events, day));
  if (freeFriday) {
    insights.push({
      id: "free-friday",
      tone: "success",
      title: "Este viernes esta libre",
      detail: `${format(freeFriday, "d 'de' MMMM", { locale: es })} no tiene eventos cargados.`,
      date: format(freeFriday, "yyyy-MM-dd")
    });
  }

  const freeSaturday = next21Days.find((day) => isRecommendedFreeDay(day) && day.getDay() === 6 && !hasEventOn(events, day));
  if (freeSaturday) {
    insights.push({
      id: "free-saturday",
      tone: "success",
      title: "Este sabado esta libre",
      detail: `${format(freeSaturday, "d 'de' MMMM", { locale: es })} no tiene eventos cargados.`,
      date: format(freeSaturday, "yyyy-MM-dd")
    });
  }

  const nextFreeDate = next21Days.find((day) => {
    const alreadyShown =
      (freeFriday && isSameDay(day, freeFriday)) ||
      (freeSaturday && isSameDay(day, freeSaturday));

    return isRecommendedFreeDay(day) && !alreadyShown && !hasEventOn(events, day);
  });
  if (nextFreeDate) {
    insights.push({
      id: "free-friday-saturday",
      tone: "success",
      title: "Viernes o sabado disponible",
      detail: `${format(nextFreeDate, "EEEE d", { locale: es })} puede ser una buena fecha.`,
      date: format(nextFreeDate, "yyyy-MM-dd")
    });
  }

  const emptyWeeks = findEmptyWeeks(events);
  if (emptyWeeks.length) {
    insights.push({
      id: "empty-week",
      tone: "warning",
      title: "La proxima semana no tiene eventos",
      detail: `Semana del ${format(emptyWeeks[0], "d MMM", { locale: es })} sin actividad cargada.`,
      date: format(emptyWeeks[0], "yyyy-MM-dd")
    });
  }

  if (next15.length <= 1) {
    insights.push({
      id: "few-events",
      tone: "info",
      title: "Hay pocos eventos en los proximos 15 dias",
      detail: "Conviene reservar una fecha para sostener el ritmo del calendario."
    });
  }

  return insights.slice(0, 4);
}

export function getRecommendedFreeDates(events: CalendarEvent[]) {
  const today = startOfDay(new Date());
  return eachDayOfInterval({ start: today, end: addDays(today, 21) })
    .filter((day) => isRecommendedFreeDay(day) && !hasEventOn(events, day))
    .slice(0, 6)
    .map((day) => ({
      date: format(day, "yyyy-MM-dd"),
      label: format(day, "EEEE d 'de' MMMM", { locale: es })
    }));
}

export function getMonthSummary(events: CalendarEvent[]) {
  const today = new Date();
  const monthEvents = events.filter((event) => {
    const date = parseISO(event.date);
    return date >= startOfMonth(today) && date <= endOfMonth(today);
  });
  const emptyWeeks = findEmptyWeeks(events).length;

  return {
    eventCount: monthEvents.length,
    emptyWeeks,
    nextEvent: events.filter((event) => parseISO(event.date) >= startOfDay(today)).sort(sortByDateTime)[0] ?? null
  };
}

export function sortByDateTime(a: CalendarEvent, b: CalendarEvent) {
  return `${a.date}T${a.startTime}`.localeCompare(`${b.date}T${b.startTime}`);
}

function hasEventOn(events: CalendarEvent[], day: Date) {
  return events.some((event) => isSameDay(parseISO(event.date), day));
}

export function isRecommendedFreeDay(day: Date) {
  const dayOfWeek = day.getDay();
  return dayOfWeek === 5 || dayOfWeek === 6;
}

function findEmptyWeeks(events: CalendarEvent[]) {
  const today = startOfDay(new Date());
  const weeks: Date[] = [];

  for (let offset = 0; offset <= 21; offset += 7) {
    const weekStart = startOfWeek(addDays(today, offset), { weekStartsOn: 1 });
    const weekEnd = endOfWeek(weekStart, { weekStartsOn: 1 });
    const hasEvents = events.some((event) => {
      const date = parseISO(event.date);
      return date >= weekStart && date <= weekEnd;
    });

    if (!hasEvents) {
      weeks.push(weekStart);
    }
  }

  return weeks;
}
