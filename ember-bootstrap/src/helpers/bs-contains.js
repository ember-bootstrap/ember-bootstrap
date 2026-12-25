import { helper } from '@ember/component/helper';
import { isArray } from '@ember/array';

export function bsContains(params /* , hash*/) {
  return isArray(params[0]) ? params[0].includes(params[1]) : false;
}

export default helper(bsContains);
