/*
 * Conditional Types & `infer`
 *
 * Mental model:
 * - `T extends U ? X : Y` is a type-level conditional based on assignability.
 * - Naked type parameters distribute over unions; wrap in tuples
 *   (`[T] extends [U]`) to opt out of distribution.
 * - `infer R` inside `extends` captures inner types (promises, arrays, returns).
 *
 * Common interview pitfalls:
 * - Accidental distribution over unions when checking `T` as a whole.
 * - `never` is the empty union, so distributive conditionals short-circuit to
 *   `never` unless guarded with `[T] extends [never]`.
 * - Function parameter matching should use `never[]` (not `any[]` / `unknown[]`)
 *   to avoid contravariance issues.
 */

// TODO: recursively unwrap nested Promise / PromiseLike types
export type UnwrapPromise<T> = T;

// TODO: extract element type of an array/tuple, or `never` otherwise
export type ElementType<T> = T;

// TODO: extract return type of a function, or `never` otherwise
export type ReturnTypeOf<T> = T;

// TODO: `true` if `T` is a union, `false` otherwise (including `never`)
export type IsUnion<T, Copy = T> = Copy extends T ? false : never;

export async function resolveDeep<T>(value: T): Promise<UnwrapPromise<T>> {
  // TODO: await `value`
  void value;
  throw new Error('TODO');
}
