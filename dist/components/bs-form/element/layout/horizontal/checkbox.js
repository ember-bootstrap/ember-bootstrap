import bsFormHorizInputClass from '../../../../../helpers/bs-form-horiz-input-class.js';
import bsFormHorizOffsetClass from '../../../../../helpers/bs-form-horiz-offset-class.js';
import eq from '../../../../../helpers/bs-eq.js';
import { precompileTemplate } from '@ember/template-compilation';
import { setComponentTemplate } from '@ember/component';
import templateOnly from '@ember/component/template-only';

var BsFormElementLayoutHorizontalCheckbox = setComponentTemplate(precompileTemplate("{{!-- @glint-nocheck --}}\n<div class=\"{{bsFormHorizInputClass @horizontalLabelGridClass}}\n    {{bsFormHorizOffsetClass @horizontalLabelGridClass}}\">\n  <div class=\"{{if (bsEq \"switch\" @controlType) (if (macroCondition (macroGetOwnConfig \"isBS4\")) \"custom-control custom-switch\" \"form-check form-switch\") \"form-check\"}}\">\n    {{yield}}\n    <@labelComponent />\n    <@errorsComponent />\n    <@helpTextComponent />\n  </div>\n</div>", {
  strictMode: true,
  scope: () => ({
    bsFormHorizInputClass,
    bsFormHorizOffsetClass,
    bsEq: eq
  })
}), templateOnly());

export { BsFormElementLayoutHorizontalCheckbox as default };
//# sourceMappingURL=checkbox.js.map
