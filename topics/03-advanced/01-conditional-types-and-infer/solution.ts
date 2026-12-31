export type UnwrapPromise<T> = T extends PromiseLike<infer U>
  ? UnwrapPromise<U>
  : T;

export type ElementType<T> = T extends readonly (infer U)[] ? U : never;

// Using `never[]` for parameters avoids contravariance issues with strict function types.
export type ReturnTypeOf<T> = T extends (...args: never[]) => infer R
  ? R
  : never;

export type IsUnion<T, Copy = T> =
  // Guard `never` first: a naked `never` short-circuits distributive conditionals to `never`.
  [T] extends [never]
    ? false
    : // Distribute over `T`; for each member, compare against the full `Copy` via tuple wrapping.
      T extends unknown
      ? [Copy] extends [T]
        ? false
        : true
      : never;

export async function resolveDeep<T>(value: T): Promise<UnwrapPromise<T>> {
  // JavaScript's `await` recursively unwraps thenables at runtime, matching `UnwrapPromise<T>`.
  return (await value) as UnwrapPromise<T>;
}
