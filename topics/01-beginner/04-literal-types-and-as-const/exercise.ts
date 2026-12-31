/*
 * Literal Types, `as const` & `satisfies`
 *
 * Goals:
 * 1. Check a literal union and identify mutation methods.
 * 2. Return coordinates as a readonly tuple.
 *
 * Mental model:
 * - `let x = 'GET'` widens to `string`; `const x = 'GET'` narrows to `'GET'`.
 * - `as const` recursively marks objects/arrays `readonly` and narrows values
 *   to their literal types.
 * - `expr satisfies Type` validates `expr` against `Type` WITHOUT widening away
 *   the inferred literal/narrow shape.
 *
 * Common interview pitfalls:
 * - Annotating `const routes: Record<string, string> = { ... }` erases the
 *   exact keys; using `satisfies` keeps autocomplete and literal keys.
 * - Passing an array `[1, 2]` where a tuple `[number, number]` is expected fails
 *   unless typed as a tuple or `as const`.
 */

export const HTTP_METHODS = ['GET', 'POST', 'PUT', 'DELETE'] as const;

export type HttpMethod = (typeof HTTP_METHODS)[number];

export function isMutationMethod(method: HttpMethod): boolean {
  // TODO: 1. return true for 'POST', 'PUT', 'DELETE'; false for 'GET'
  void method;
  throw new Error('TODO');
}

export function createPoint(x: number, y: number): readonly [number, number] {
  // TODO: 2. return a readonly tuple `[x, y]`
  void x;
  void y;
  throw new Error('TODO');
}
