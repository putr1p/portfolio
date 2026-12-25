export function formatMonthYear(date: Date): string {
  return new Intl.DateTimeFormat("en-US", {
    year: "numeric",
    month: "short",
    timeZone: "UTC",
  }).format(date);
}

export function formatIsoDate(date: Date): string {
  return date.toISOString().split("T")[0];
}
