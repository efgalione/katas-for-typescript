export interface User {
  readonly id: string;
  name: string;
}

export type AdminUser = User & {
  readonly roles: readonly string[];
};

export function addTag(tags: readonly string[], tag: string): readonly string[] {
  // Spread creates a new array without mutating the `readonly` input.
  return tags.includes(tag) ? tags : [...tags, tag];
}

export function renameUser(user: User, nextName: string): User {
  // Return a new object instead of mutating `user` in place.
  return { ...user, name: nextName };
}
