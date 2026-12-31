/*
 * Recursive & Branded Types
 *
 * Goals:
 * 1. Recursively make objects and arrays readonly while preserving primitives and functions.
 * 2. Validate and brand a user ID.
 * 3. Validate and brand an order ID.
 * 4. Build an order lookup string from a branded user ID.
 *
 * Mental model:
 * - Recursive types (`DeepReadonly<T>`) apply a transformation down nested
 *   objects/arrays while stopping at primitives and functions.
 * - **Branded types** (`Brand<T, B>`) simulate nominal typing inside TS's
 *   structural type system using a phantom `unique symbol` property.
 *
 * Common interview pitfalls:
 * - Applying `DeepReadonly` to functions (`(...args) => unknown`) without a
 *   base-case guard turns functions into `{}`-like objects!
 * - A string-key brand (`{ __brand: 'UserId' }`) can collide or show up in
 *   autocomplete; `unique symbol` keeps the brand private and unforgeable.
 */

declare const brandSymbol: unique symbol;

export type Brand<T, Name extends string> = T & {
  readonly [brandSymbol]: Name;
};

export type UserId = Brand<string, 'UserId'>;
export type OrderId = Brand<string, 'OrderId'>;

// TODO: 1. recursively mark objects and arrays `readonly`, leaving primitives and functions untouched
export type DeepReadonly<T> = T;

export function createUserId(raw: string): UserId {
  // TODO: 2. validate non-empty string (throw if empty) and return as `UserId`
  void raw;
  throw new Error('TODO');
}

export function createOrderId(raw: string): OrderId {
  // TODO: 3. validate non-empty string (throw if empty) and return as `OrderId`
  void raw;
  throw new Error('TODO');
}

export function getUserOrders(userId: UserId): string {
  // TODO: 4. return `orders:${userId}`
  void userId;
  throw new Error('TODO');
}
