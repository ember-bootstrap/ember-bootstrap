import { precompileTemplate } from '@ember/template-compilation';
import { setComponentTemplate } from '@ember/component';
import templateOnly from '@ember/component/template-only';

var BsModalHeaderTitle = setComponentTemplate(precompileTemplate("<h5 class=\"modal-title\" ...attributes>\n  {{yield}}\n</h5>", {
  strictMode: true
}), templateOnly());

export { BsModalHeaderTitle as default };
//# sourceMappingURL=title.js.map
