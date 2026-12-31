/*
 * `keyof`, `typeof` & Indexed Access Types
 *
 * Mental model:
 * - `keyof T` produces the union of property keys of type `T`.
 * - `typeof value` lifts a runtime value into its TypeScript type.
 * - `T[K]` (indexed access) looks up the type of property `K` on `T`.
 *
 * Common interview pitfalls:
 * - `Object.keys(obj)` returns `string[]`, NOT `(keyof T)[]` (because objects
 *   can have extra properties at runtime due to structural typing).
 * - Constraining `<T, K extends keyof T>` lets `getProperty(obj, key)` return
 *   the exact `T[K]` type instead of a broad union.
 */

export function getProperty<T, K extends keyof T>(obj: T, key: K): T[K] {
  // TODO: return `obj[key]`
  void obj;
  void key;
  throw new Error('TODO');
}

export function pluck<T, K extends keyof T>(
  items: readonly T[],
  key: K,
): T[K][] {
  // TODO: extract `item[key]` for every item in `items`
  void items;
  void key;
  throw new Error('TODO');
}

export const ROLES = {
  admin: 3,
  editor: 2,
  viewer: 1,
} as const;

export type RoleName = keyof typeof ROLES;
export type RoleLevel = (typeof ROLES)[RoleName];

export function hasAtLeastRole(current: RoleName, required: RoleName): boolean {
  // TODO: compare `ROLES[current]` against `ROLES[required]`
  void current;
  void required;
  throw new Error('TODO');
}
