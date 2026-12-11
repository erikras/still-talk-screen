/** The talk's local time zone. Change it to the venue's before the talk. */
const TIME_ZONE = "Europe/Madrid";

/** The time Still Cloud rendered this frame, such as "2:15 PM". */
export function formatTime(now: Date): string {
  return new Intl.DateTimeFormat("en-US", {
    hour: "numeric",
    minute: "2-digit",
    timeZone: TIME_ZONE,
  }).format(now);
}
