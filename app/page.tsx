import { AppShell } from "@/components/app-shell";
import { getEvents } from "@/lib/services/events";

export default async function Home() {
  const events = await getEvents();

  return <AppShell initialEvents={events} />;
}
