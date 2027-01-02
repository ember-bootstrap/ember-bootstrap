import { precompileTemplate } from '@ember/template-compilation';
import { setComponentTemplate } from '@ember/component';
import templateOnly from '@ember/component/template-only';

var BsDropdownMenuDivider = setComponentTemplate(precompileTemplate("{{!-- @glint-nocheck --}}\n<div class=\"dropdown-divider\" ...attributes>\n  {{yield}}\n</div>", {
  strictMode: true
}), templateOnly());

export { BsDropdownMenuDivider as default };
//# sourceMappingURL=divider.js.map
