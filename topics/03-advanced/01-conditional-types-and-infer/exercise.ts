/*
 * Conditional Types & `infer`
 *
 * Goals:
 * 1. Recursively unwrap nested promise-like types.
 * 2. Extract an array or tuple's element type.
 * 3. Extract a function's return type.
 * 4. Detect unions, including the special case `never`.
 * 5. Resolve a value asynchronously.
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

// TODO: 1. recursively unwrap nested Promise / PromiseLike types
export type UnwrapPromise<T> = T;

// TODO: 2. extract element type of an array/tuple, or `never` otherwise
export type ElementType<T> = T;

// TODO: 3. extract return type of a function, or `never` otherwise
export type ReturnTypeOf<T> = T;

// TODO: 4. `true` if `T` is a union, `false` otherwise (including `never`)
export type IsUnion<T, Copy = T> = Copy extends T ? false : never;

export async function resolveDeep<T>(value: T): Promise<UnwrapPromise<T>> {
  // TODO: 5. await `value`
  void value;
  throw new Error('TODO');
}
