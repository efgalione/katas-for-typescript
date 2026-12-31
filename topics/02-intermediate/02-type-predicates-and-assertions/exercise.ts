/*
 * Type Predicates (`is`) & Assertion Functions (`asserts`)
 *
 * Goals:
 * 1. Narrow away null and undefined with a type predicate.
 * 2. Validate an unknown value as an API error.
 * 3. Assert that an unknown value is a non-empty string.
 *
 * Mental model:
 * - A type predicate `fn(x: unknown): x is T` narrows `x` in the `if` branch
 *   when `fn(x)` returns `true` (and narrows the `else` branch too).
 * - An assertion function `assertX(x: unknown): asserts x is T` narrows `x`
 *   for the rest of the enclosing scope by throwing if the check fails.
 *
 * Common interview pitfalls:
 * - TypeScript trusts your predicate's boolean return; a buggy `is` guard
 *   causes unsound runtime behavior.
 * - `[1, null, 2].filter(Boolean)` does NOT narrow out `null` in older TS or
 *   complex unions as reliably as `.filter(isDefined)`.
 * - Assertion functions MUST be declared with `function` (or explicit type
 *   annotation on a `const`), not inferred arrow functions.
 */

export interface ApiError {
  code: number;
  message: string;
}

export function isDefined<T>(value: T | null | undefined): value is T {
  // TODO: 1. return true when value is neither null nor undefined
  void value;
  throw new Error('TODO');
}

export function isApiError(value: unknown): value is ApiError {
  // TODO: 2. safely check that `value` is a non-null object with numeric `code` and string `message`
  void value;
  throw new Error('TODO');
}

export function assertNonEmptyString(
  value: unknown,
  label = 'value',
): asserts value is string {
  // TODO: 3. throw an Error(`${label} must be a non-empty string`) if invalid
  void value;
  void label;
  throw new Error('TODO');
}
