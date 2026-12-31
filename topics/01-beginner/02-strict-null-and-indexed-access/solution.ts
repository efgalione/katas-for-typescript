export function getOrDefault<T>(
  record: Readonly<Record<string, T>>,
  key: string,
  fallback: T,
): T {
  // `Object.hasOwn` avoids prototype keys like `toString` while `??` preserves falsy values if needed.
  if (!Object.hasOwn(record, key)) {
    return fallback;
  }
  const value = record[key];
  return value !== undefined ? value : fallback;
}

export function getNestedPort(
  config: { server?: { port?: number } } | null | undefined,
): number {
  // Use `??` instead of `||` so port `0` (ephemeral port) is not replaced by 3000.
  return config?.server?.port ?? 3000;
}

export function sumDefined(values: readonly (number | null | undefined)[]): number {
  let total = 0;
  for (const value of values) {
    if (value != null) {
      total += value;
    }
  }
  return total;
}
