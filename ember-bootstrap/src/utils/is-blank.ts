/**
 * Whether a value is `null`, `undefined`, an empty array, or a string without
 * any visible characters.
 *
 * Replaces `isBlank` from `@ember/utils`, which is deprecated since Ember 7.5.
 *
 * @internal
 */
export default function isBlank(
  value: unknown,
): value is null | undefined | '' {
  if (typeof value === 'string') {
    return value.trim() === '';
  }

  if (Array.isArray(value)) {
    return value.length === 0;
  }

  return value === null || value === undefined;
}
