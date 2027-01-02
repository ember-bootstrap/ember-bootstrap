import Collapse from '../bs-collapse.js';
import { precompileTemplate } from '@ember/template-compilation';
import { setComponentTemplate } from '@ember/component';
import templateOnly from '@ember/component/template-only';

var BsNavbarContent = setComponentTemplate(precompileTemplate("{{!-- @glint-nocheck --}}\n<BsCollapse @collapsed={{@collapsed}} @onHidden={{@onHidden}} @onShown={{@onShown}} class=\"navbar-collapse\" ...attributes>\n  {{yield}}\n</BsCollapse>", {
  strictMode: true,
  scope: () => ({
    BsCollapse: Collapse
  })
}), templateOnly());

export { BsNavbarContent as default };
//# sourceMappingURL=content.js.map
