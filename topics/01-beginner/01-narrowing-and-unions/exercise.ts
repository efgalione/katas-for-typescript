/*
 * Narrowing & Unions
 *
 * Goals:
 * 1. Narrow a union with explicit null checks and `typeof`.
 * 2. Narrow an object union with the `in` operator.
 * 3. Handle an empty array safely without relying on truthiness.
 *
 * Mental model:
 * - A union (`A | B`) can hold any of its member types at runtime; TypeScript
 *   requires narrowing before accessing member-specific properties/methods.
 * - Common primitives: `typeof`, `'prop' in obj`, `Array.isArray`, `=== null`.
 *
 * Common interview pitfalls:
 * - `typeof null === 'object'` in JS: check `null` / `undefined` explicitly.
 * - Truthiness (`if (x)`) swallows `0`, `''`, and `false`.
 * - Empty arrays: `arr[0]` is `undefined` at runtime when `arr.length === 0`.
 */

export type Contact = { email: string } | { phone: string };

export function formatValue(
  value: string | number | boolean | null | undefined,
): string {
  // TODO: 1. null/undefined -> "N/A"; string -> trimmed or "(empty)"; number -> 2 decimals; boolean -> "yes"/"no"
  void value;
  throw new Error('TODO');
}

export function getContactLabel(contact: Contact): string {
  // TODO: 2. "Email: <email>" or "Phone: <phone>" using `in`
  void contact;
  throw new Error('TODO');
}

export function firstOrDefault<T>(items: readonly T[], fallback: T): T {
  // TODO: 3. return first item if present, otherwise `fallback`
  void items;
  void fallback;
  throw new Error('TODO');
}
