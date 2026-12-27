export function hasErrorType(
  value: unknown,
): value is { errors: { message: string }[] } {
  return (
    !!value &&
    typeof value === 'object' &&
    'errors' in value &&
    Array.isArray(value.errors) &&
    value.errors.length > 0
  )
}
