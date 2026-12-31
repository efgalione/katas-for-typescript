/*
 * Interfaces, Type Aliases & `readonly`
 *
 * Mental model:
 * - `interface` describes object shapes (supports `extends` and declaration merging).
 * - `type` can alias primitives, unions, tuples, intersections (`&`), and mapped types.
 * - `readonly` prevents reassignment at compile time (erased at runtime).
 *
 * Common interview pitfalls:
 * - `readonly` on an array (`readonly T[]`) blocks `.push()`/`.pop()`, but does
 *   NOT make nested objects immutable (shallow immutability).
 * - Excess property checks only apply to fresh object literals, not variables.
 */

export interface User {
  readonly id: string;
  name: string;
}

// TODO: extend `User` with `readonly roles: readonly string[]`
export type AdminUser = User & {
  roles: string[];
};

export function addTag(tags: readonly string[], tag: string): readonly string[] {
  // TODO: return a new array with `tag` appended (do not mutate `tags`, avoid duplicates)
  void tags;
  void tag;
  throw new Error('TODO');
}

export function renameUser(user: User, nextName: string): User {
  // TODO: return a new `User` object with `name: nextName` (keep `id` unchanged)
  void user;
  void nextName;
  throw new Error('TODO');
}
