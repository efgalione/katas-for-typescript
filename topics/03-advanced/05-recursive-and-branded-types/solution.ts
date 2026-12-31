declare const brandSymbol: unique symbol;

export type Brand<T, Name extends string> = T & {
  readonly [brandSymbol]: Name;
};

export type UserId = Brand<string, 'UserId'>;
export type OrderId = Brand<string, 'OrderId'>;

export type DeepReadonly<T> =
  // Stop recursion on functions so their call signatures are preserved.
  T extends (...args: never[]) => unknown
    ? T
    : T extends readonly (infer U)[]
      ? readonly DeepReadonly<U>[]
      : T extends object
        ? { readonly [K in keyof T]: DeepReadonly<T[K]> }
        : T;

export function createUserId(raw: string): UserId {
  if (raw.trim().length === 0) {
    throw new Error('UserId cannot be empty');
  }
  return raw as UserId;
}

export function createOrderId(raw: string): OrderId {
  if (raw.trim().length === 0) {
    throw new Error('OrderId cannot be empty');
  }
  return raw as OrderId;
}

export function getUserOrders(userId: UserId): string {
  return `orders:${userId}`;
}
