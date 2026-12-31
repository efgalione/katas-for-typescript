/*
 * Variance & Function Types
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

// TODO: convert a union `A | B` into an intersection `A & B` using contravariant `infer`
export type UnionToIntersection<U> = U;

// TODO: extract the parameter tuple of a function type `F`, or `never`
export type ParamsOf<F> = never;

export interface Handler<in T> {
  handle: (value: T) => void;
}

export function runWithValue<T>(value: T, handler: Handler<T>): void {
  // TODO: invoke `handler.handle(value)`
  void value;
  void handler;
  throw new Error('TODO');
}
