/*
 * Discriminated Unions & Exhaustiveness
 *
 * Goals:
 * 1. Create an `assertNever` helper for exhaustive checks.
 * 2. Describe every request state using its discriminant.
 * 3. Calculate every shape's area and handle variants exhaustively.
 *
 * Mental model:
 * - A discriminated union shares a literal tag property (e.g. `status`, `kind`)
 *   so switching on the tag narrows the entire object to the matching variant.
 * - Pairing `switch` with `assertNever(x: never): never` in `default` catches
 *   unhandled union members at compile time.
 *
 * Common interview pitfalls:
 * - Boolean flag bags (`isLoading`, `isError`) allow impossible states; tagged
 *   unions make invalid states unrepresentable.
 * - A non-literal discriminant (`status: string`) prevents narrowing.
 */

export type RequestState<T> =
  | { status: 'idle' }
  | { status: 'loading' }
  | { status: 'success'; data: T }
  | { status: 'error'; error: string };

export type Shape =
  | { kind: 'circle'; radius: number }
  | { kind: 'rectangle'; width: number; height: number }
  | { kind: 'triangle'; base: number; height: number };

export function assertNever(value: never): never {
  // TODO: 1. throw an Error for any unexpected value
  void value;
  throw new Error('TODO');
}

export function describeRequest<T>(state: RequestState<T>): string {
  // TODO: 2. 'idle' -> 'Not started', 'loading' -> 'Loading...', 'success' -> 'Loaded', 'error' -> 'Error: <error>' + assertNever
  void state;
  throw new Error('TODO');
}

export function area(shape: Shape): number {
  // TODO: 3. compute area for circle, rectangle, triangle + assertNever
  void shape;
  throw new Error('TODO');
}
