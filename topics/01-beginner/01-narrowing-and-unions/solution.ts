export type Contact = { email: string } | { phone: string };

export function formatValue(
  value: string | number | boolean | null | undefined,
): string {
  // Check nullish first so `0`, `""`, and `false` are not swallowed by truthiness.
  if (value === null || value === undefined) {
    return 'N/A';
  }
  if (typeof value === 'string') {
    const trimmed = value.trim();
    return trimmed.length > 0 ? trimmed : '(empty)';
  }
  if (typeof value === 'number') {
    return value.toFixed(2);
  }
  // TypeScript narrows the remaining branch to `boolean`.
  return value ? 'yes' : 'no';
}

export function getContactLabel(contact: Contact): string {
  // `'email' in contact` narrows the object union to `{ email: string }`.
  if ('email' in contact) {
    return `Email: ${contact.email}`;
  }
  return `Phone: ${contact.phone}`;
}

export function firstOrDefault<T>(items: readonly T[], fallback: T): T {
  // Check explicitly against `undefined` (or `items.length === 0`) to handle empty arrays safely.
  const first = items[0];
  return first !== undefined ? first : fallback;
}
