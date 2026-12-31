/*
 * Narrowing & Unions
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
  // TODO: null/undefined -> "N/A"; string -> trimmed or "(empty)"; number -> 2 decimals; boolean -> "yes"/"no"
  void value;
  throw new Error('TODO');
}

export function getContactLabel(contact: Contact): string {
  // TODO: "Email: <email>" or "Phone: <phone>" using `in`
  void contact;
  throw new Error('TODO');
}

export function firstOrDefault<T>(items: readonly T[], fallback: T): T {
  // TODO: return first item if present, otherwise `fallback`
  void items;
  void fallback;
  throw new Error('TODO');
}
