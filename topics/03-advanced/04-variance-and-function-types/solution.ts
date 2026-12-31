export type UnionToIntersection<U> =
  // Step 1: distribute `U` into contravariant function parameter positions.
  (U extends unknown ? (arg: U) => void : never) extends (
    arg: infer I,
  ) => void
    ? // Step 2: TypeScript intersects multiple candidates in a contravariant position.
      I
    : never;

export type ParamsOf<F> = F extends (...args: infer P) => unknown ? P : never;

export interface Handler<in T> {
  handle: (value: T) => void;
}

export function runWithValue<T>(value: T, handler: Handler<T>): void {
  handler.handle(value);
}
