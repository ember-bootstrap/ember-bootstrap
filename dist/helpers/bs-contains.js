import { helper } from '@ember/component/helper';
import { isArray, A } from '@ember/array';

function bsContains(params /* , hash*/) {
  return isArray(params[0]) ? A(params[0]).includes(params[1]) : false;
}
var bsContains$1 = helper(bsContains);

export { bsContains, bsContains$1 as default };
//# sourceMappingURL=bs-contains.js.map
