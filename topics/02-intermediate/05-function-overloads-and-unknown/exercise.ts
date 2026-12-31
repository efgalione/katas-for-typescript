/*
 * Function Overloads & `unknown`
 *
 * Goals:
 * 1. Parse JSON safely and represent the result as `unknown`.
 * 2. Use overloads and narrowing to convert a value into an array.
 *
 * Mental model:
 * - `unknown` is the type-safe counterpart of `any`: you can assign anything
 *   to `unknown`, but you cannot use it until you narrow it.
 * - Function overloads let a single implementation expose multiple precise
 *   call signatures when return types depend on input types.
 *
 * Common interview pitfalls:
 * - The implementation signature of an overloaded function is NOT callable
 *   from outside; callers only see the overload signatures.
 * - Prefer union parameters over overloads when the return type does not
 *   depend on which input variant was passed.
 */

export function parseJsonSafe(raw: string): unknown {
  // TODO: 1. parse JSON and return `null` (or `undefined`? return `undefined`) if invalid JSON
  void raw;
  throw new Error('TODO');
}

export function toArray(value: string): string[];
export function toArray<T>(value: T | readonly T[]): T[];
export function toArray<T>(value: string | T | readonly T[]): (string | T)[] {
  // TODO: 2. if `typeof value === 'string'` return `value.split('')`,
  //       if `Array.isArray(value)` return a shallow copy `[...value]`,
  //       otherwise return `[value]`
  void value;
  throw new Error('TODO');
}
