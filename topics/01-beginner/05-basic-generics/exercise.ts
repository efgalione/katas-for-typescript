/*
 * Basic Generics
 *
 * Goals:
 * 1. Wrap a value in an array while preserving its type.
 * 2. Map a readonly array while inferring the result type.
 * 3. Pair two values while preserving each type in a tuple.
 *
 * Mental model:
 * - Generics (`<T>`) are type-level parameters that preserve the relationship
 *   between inputs and outputs without losing type information (unlike `any`).
 * - TypeScript usually infers `<T>` from arguments; you can also provide
 *   defaults (`<T = string>`) when `T` cannot be inferred.
 *
 * Common interview pitfalls:
 * - Using `any` instead of `<T>` erases type safety for callers.
 * - Introducing a type parameter `<T>` that is only used once (e.g. only in
 *   the return type) makes callers unsafe unless constrained or inferred.
 */

export function wrapInArray<T>(value: T): T[] {
  // TODO: 1. return `[value]`
  void value;
  throw new Error('TODO');
}

export function mapArray<T, U>(items: readonly T[], fn: (item: T) => U): U[] {
  // TODO: 2. map each item using `fn`
  void items;
  void fn;
  throw new Error('TODO');
}

export function pair<A, B>(first: A, second: B): [A, B] {
  // TODO: 3. return `[first, second]`
  void first;
  void second;
  throw new Error('TODO');
}
