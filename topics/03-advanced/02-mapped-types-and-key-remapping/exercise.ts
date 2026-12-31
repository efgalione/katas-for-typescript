/*
 * Mapped Types & Key Remapping (`as`)
 *
 * Goals:
 * 1. Remove top-level `readonly` and optional modifiers from a type.
 * 2. Select properties based on their value types.
 * 3. Create getter types and implement getters for an object's own keys.
 *
 * Mental model:
 * - Mapped types iterate over keys: `{ [K in keyof T]: ... }`.
 * - Modifiers `+` / `-` add or remove `readonly` and `?` (e.g. `-readonly`, `-?`).
 * - Key remapping (`[K in keyof T as NewKey]`) filters keys by returning `never`
 *   or renames keys using template literals.
 *
 * Common interview pitfalls:
 * - Returning `never` in the `as` clause omits the key cleanly; returning
 *   `never` as the *value* type keeps the key with value type `never`.
 * - Mapped types preserve homomorphic modifiers (`readonly`, `?`) when
 *   iterating directly over `keyof T`.
 */

// TODO: 1. remove `readonly` and `?` from all top-level properties of `T`
export type MutableRequired<T> = T;

// TODO: 2. keep only properties of `T` whose values are assignable to `V`
export type PickByValue<T, V> = T;

// TODO: 3. rename each string key `K` of `T` to `get${Capitalize<K>}` returning `() => T[K]`
export type Getters<T> = T;

export function makeGetters<T extends Record<string, unknown>>(
  obj: T,
): Getters<T> {
  // TODO: 3. build an object with `get<Key>()` methods for each own key of `obj`
  void obj;
  throw new Error('TODO');
}
