export type MutableRequired<T> = {
  -readonly [K in keyof T]-?: T[K];
};

export type PickByValue<T, V> = {
  // Remapping to `never` drops the key from the resulting object type.
  [K in keyof T as T[K] extends V ? K : never]: T[K];
};

export type Getters<T> = {
  [K in keyof T as K extends string
    ? `get${Capitalize<K>}`
    : never]: () => T[K];
};

export function makeGetters<T extends Record<string, unknown>>(
  obj: T,
): Getters<T> {
  const result: Record<string, () => unknown> = {};
  for (const key of Object.keys(obj)) {
    const capitalized = key.charAt(0).toUpperCase() + key.slice(1);
    result[`get${capitalized}`] = () => obj[key];
  }
  return result as Getters<T>;
}
