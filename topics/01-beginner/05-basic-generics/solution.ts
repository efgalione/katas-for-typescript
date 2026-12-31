export function wrapInArray<T>(value: T): T[] {
  return [value];
}

export function mapArray<T, U>(items: readonly T[], fn: (item: T) => U): U[] {
  // Preserving separate `T` and `U` parameters lets callers transform types safely.
  return items.map(fn);
}

export function pair<A, B>(first: A, second: B): [A, B] {
  return [first, second];
}
