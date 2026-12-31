export const HTTP_METHODS = ['GET', 'POST', 'PUT', 'DELETE'] as const;

export type HttpMethod = (typeof HTTP_METHODS)[number];

export function isMutationMethod(method: HttpMethod): boolean {
  // Literal union allows exact equality checks without magic strings drifting.
  return method !== 'GET';
}

export function createPoint(x: number, y: number): readonly [number, number] {
  // `as const` turns the array literal into a `readonly [number, number]` tuple.
  return [x, y] as const;
}
