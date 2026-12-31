export function getProperty<T, K extends keyof T>(obj: T, key: K): T[K] {
  return obj[key];
}

export function pluck<T, K extends keyof T>(
  items: readonly T[],
  key: K,
): T[K][] {
  // Indexed access `T[K]` preserves the exact property type for the chosen `key`.
  return items.map((item) => item[key]);
}

export const ROLES = {
  admin: 3,
  editor: 2,
  viewer: 1,
} as const;

export type RoleName = keyof typeof ROLES;
export type RoleLevel = (typeof ROLES)[RoleName];

export function hasAtLeastRole(current: RoleName, required: RoleName): boolean {
  return ROLES[current] >= ROLES[required];
}
