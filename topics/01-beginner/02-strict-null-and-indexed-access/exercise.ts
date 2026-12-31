/*
 * Strict Null Checks & Indexed Access
 *
 * Goals:
 * 1. Safely read a record value and use a fallback when the key is missing.
 * 2. Read an optional nested port while preserving valid `0` values.
 * 3. Sum only numbers that are not null or undefined.
 *
 * Mental model:
 * - `strictNullChecks` removes `null` and `undefined` from every type unless
 *   explicitly included (`T | null | undefined`).
 * - Without `noUncheckedIndexedAccess`, TypeScript types `arr[i]` and
 *   `dict[key]` as `T` even though they can be `undefined` at runtime.
 *
 * Common interview pitfalls:
 * - Using `||` instead of `??` accidentally treats `0`, `''`, and `false` as
 *   missing values.
 * - `Object.prototype` keys (like `toString`) or missing keys on `Record<string, T>`
 *   can surprise naive `record[key]` lookups at runtime.
 */

export function getOrDefault<T>(
  record: Readonly<Record<string, T>>,
  key: string,
  fallback: T,
): T {
  // TODO: 1. safely read `record[key]` (watch out for missing keys and `Object.hasOwn`)
  void record;
  void key;
  void fallback;
  throw new Error('TODO');
}

export function getNestedPort(
  config: { server?: { port?: number } } | null | undefined,
): number {
  // TODO: 2. return `config.server.port` if defined, otherwise `3000` (preserve `0`!)
  void config;
  throw new Error('TODO');
}

export function sumDefined(values: readonly (number | null | undefined)[]): number {
  // TODO: 3. sum only non-nullish numbers
  void values;
  throw new Error('TODO');
}
