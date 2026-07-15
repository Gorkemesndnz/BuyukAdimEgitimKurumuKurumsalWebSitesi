const turkishDateFormatter = new Intl.DateTimeFormat("tr-TR", {
  day: "numeric",
  month: "long",
  year: "numeric",
  timeZone: "UTC",
});

export function formatTurkishDate(value: string) {
  return turkishDateFormatter.format(new Date(`${value}T00:00:00Z`));
}
