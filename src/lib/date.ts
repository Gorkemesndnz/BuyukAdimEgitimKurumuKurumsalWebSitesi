import {stegaClean} from '@sanity/client/stega'

const turkishDateFormatter = new Intl.DateTimeFormat("tr-TR", {
  day: "numeric",
  month: "long",
  year: "numeric",
  timeZone: "UTC",
});

export function formatTurkishDate(value: string) {
  const cleanValue = stegaClean(value)
  const normalizedValue = /^\d{4}-\d{2}-\d{2}$/.test(cleanValue)
    ? `${cleanValue}T00:00:00Z`
    : cleanValue
  const date = new Date(normalizedValue)

  return Number.isNaN(date.getTime()) ? '' : turkishDateFormatter.format(date)
}
