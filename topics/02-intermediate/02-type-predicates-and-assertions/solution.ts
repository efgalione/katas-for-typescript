export interface ApiError {
  code: number;
  message: string;
}

export function isDefined<T>(value: T | null | undefined): value is T {
  // Returning `x is T` allows `arr.filter(isDefined)` to narrow `(T | null | undefined)[]` to `T[]`.
  return value !== null && value !== undefined;
}

export function isApiError(value: unknown): value is ApiError {
  // Narrow `unknown` step by step; `typeof null === 'object'` requires `value !== null`.
  return (
    typeof value === 'object' &&
    value !== null &&
    'code' in value &&
    'message' in value &&
    typeof value.code === 'number' &&
    typeof value.message === 'string'
  );
}

export function assertNonEmptyString(
  value: unknown,
  label = 'value',
): asserts value is string {
  if (typeof value !== 'string' || value.trim().length === 0) {
    throw new Error(`${label} must be a non-empty string`);
  }
}
