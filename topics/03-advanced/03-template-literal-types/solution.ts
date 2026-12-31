export type EventKey<
  Entity extends string,
  Action extends string,
> = `${Entity}:${Action}`;

export type ExtractRouteParams<Path extends string> =
  // Match `:param` before a `/` and recurse on the remainder of the path.
  Path extends `${string}:${infer Param}/${infer Rest}`
    ? Param | ExtractRouteParams<`/${Rest}`>
    : // Base case: trailing `:param` at the end of the path.
      Path extends `${string}:${infer Param}`
      ? Param
      : never;

export type EventNameFromHandler<Handler extends string> =
  Handler extends `on${infer Name}` ? Uncapitalize<Name> : never;

export function emitEvent<E extends string, A extends string>(
  entity: E,
  action: A,
): EventKey<E, A> {
  return `${entity}:${action}`;
}
