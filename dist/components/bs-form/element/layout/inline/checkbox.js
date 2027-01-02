import eq from '../../../../../helpers/bs-eq.js';
import { precompileTemplate } from '@ember/template-compilation';
import { setComponentTemplate } from '@ember/component';
import templateOnly from '@ember/component/template-only';

var BsFormElementLayoutInlineCheckbox = setComponentTemplate(precompileTemplate("{{!-- @glint-nocheck --}}\n<div class=\"{{if (bsEq \"switch\" @controlType) (if (macroCondition (macroGetOwnConfig \"isBS4\")) \"custom-control custom-switch\" \"form-check form-switch\") \"form-check\"}}\">\n  {{yield}}\n  <@labelComponent />\n  <@errorsComponent />\n  <@helpTextComponent />\n</div>", {
  strictMode: true,
  scope: () => ({
    bsEq: eq
  })
}), templateOnly());

export { BsFormElementLayoutInlineCheckbox as default };
//# sourceMappingURL=checkbox.js.map
