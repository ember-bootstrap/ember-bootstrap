import { helper } from '@ember/component/helper';
import isBlank from '../utils/is-blank.ts';

export function sizeClassHelper(
  [prefix, size]: [string, string | undefined | null],
  { default: defaultValue }: { default?: string },
) {
  size = size ?? defaultValue;
  return isBlank(size) ? null : `${prefix}-${size}`;
}

export default helper(sizeClassHelper);
