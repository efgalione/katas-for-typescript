/*
 * Variance & Function Types
 *
 * Goals:
 * 1. Convert a union to an intersection using contravariant inference.
 * 2. Extract a function's parameter tuple.
 * 3. Invoke a handler with a value of its parameter type.
 *
 * Mental model:
 * - Return types are **covariant**: `() => Dog` is assignable to `() => Animal`.
 * - Function parameters are **contravariant** (under `strictFunctionTypes`):
 *   `(a: Animal) => void` is assignable to `(d: Dog) => void`, NOT vice versa.
 * - `UnionToIntersection<U>` uses contravariance in conditional `infer`
 *   positions to turn `A | B` into `A & B`.
 *
 * Common interview pitfalls:
 * - Method shorthand (`{ handle(x: Animal): void }`) is **bivariant** in TS;
 *   prefer property syntax (`{ handle: (x: Animal) => void }`) for strictness.
 */

// TODO: 1. convert a union `A | B` into an intersection `A & B` using contravariant `infer`
export type UnionToIntersection<U> = U;

// TODO: 2. extract the parameter tuple of a function type `F`, or `never`
export type ParamsOf<F> = never;

export interface Handler<in T> {
  handle: (value: T) => void;
}

export function runWithValue<T>(value: T, handler: Handler<T>): void {
  // TODO: 3. invoke `handler.handle(value)`
  void value;
  void handler;
  throw new Error('TODO');
}
