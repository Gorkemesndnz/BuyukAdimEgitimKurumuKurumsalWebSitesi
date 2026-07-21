type DeepPartial<T> = T extends readonly unknown[]
  ? T
  : T extends object
    ? {[K in keyof T]?: DeepPartial<T[K]>}
    : T

function isPlainObject(value: unknown): value is Record<string, unknown> {
  return Boolean(value) && typeof value === 'object' && !Array.isArray(value)
}

export function mergeContentWithFallback<T extends object>(
  fallback: T,
  value: DeepPartial<NoInfer<T>> | null | undefined,
): T {
  if (!value) return fallback
  return Object.fromEntries(Object.entries(fallback).map(([key, fallbackValue]) => {
    const nextValue = (value as Record<string, unknown>)[key]
    if (Array.isArray(fallbackValue)) {
      return [key, Array.isArray(nextValue) && nextValue.length ? nextValue : fallbackValue]
    }
    if (isPlainObject(fallbackValue) && isPlainObject(nextValue)) {
      return [key, mergeContentWithFallback(fallbackValue, nextValue)]
    }
    return [key, nextValue === undefined || nextValue === null || nextValue === '' ? fallbackValue : nextValue]
  })) as T
}
