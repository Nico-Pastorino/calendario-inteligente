export type CalendarEvent = {
  id: string;
  title: string;
  date: string;
  startTime: string;
  endTime: string;
  location: string;
  description: string;
  category: string;
  color: string;
  createdAt?: string;
  updatedAt?: string;
};

export type CalendarInsight = {
  id: string;
  tone: "info" | "success" | "warning";
  title: string;
  detail: string;
  date?: string;
};

export type EventInput = {
  title: string;
  date: string;
  startTime: string;
  endTime: string;
  location: string;
  description: string;
  category: string;
  color: string;
};
