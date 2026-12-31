/*
 * Template Literal Types
 *
 * Goals:
 * 1. Combine entity and action unions into event keys.
 * 2. Extract route parameter names from a path.
 * 3. Parse event names from handler names.
 * 4. Build an event key from an entity and action.
 *
 * Mental model:
 * - Template literal types (`\`prefix:${T}\``) build string literal unions by
 *   distributing over union type arguments.
 * - Built-in intrinsic helpers: `Uppercase<S>`, `Lowercase<S>`,
 *   `Capitalize<S>`, `Uncapitalize<S>`.
 * - Combined with `infer`, template literals can parse structured strings
 *   (route params, event names, dot-paths).
 *
 * Common interview pitfalls:
 * - Combinatorial explosion: interpolating multiple large unions (`${A}-${B}`)
 *   generates `|A| * |B|` members and can hit TS union size limits.
 */

// TODO: 1. convert `'user' | 'post'` + `'created' | 'deleted'` -> `'user:created' | 'user:deleted' | ...`
export type EventKey<Entity extends string, Action extends string> = string;

// TODO: 2. extract route param names from paths like `'/users/:id/posts/:postId'` -> `'id' | 'postId'`
export type ExtractRouteParams<Path extends string> = string;

// TODO: 3. convert `'onClick'` -> `'click'`, `'onMouseEnter'` -> `'mouseEnter'`, else `never`
export type EventNameFromHandler<Handler extends string> = string;

export function emitEvent<E extends string, A extends string>(
  entity: E,
  action: A,
): EventKey<E, A> {
  // TODO: 4. return `${entity}:${action}`
  void entity;
  void action;
  throw new Error('TODO');
}
