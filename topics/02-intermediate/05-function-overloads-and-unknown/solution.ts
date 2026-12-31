export function parseJsonSafe(raw: string): unknown {
  // Returning `unknown` (never `any`) forces callers to narrow before reading properties.
  try {
    return JSON.parse(raw) as unknown;
  } catch {
    return undefined;
  }
}

export function toArray(value: string): string[];
export function toArray<T>(value: T | readonly T[]): T[];
export function toArray<T>(value: string | T | readonly T[]): (string | T)[] {
  if (typeof value === 'string') {
    return value.split('');
  }
  if (Array.isArray(value)) {
    return [...value];
  }
  // `Array.isArray` does not subtract `readonly T[]` in the else branch, so narrow to `T`.
  return [value as T];
}
