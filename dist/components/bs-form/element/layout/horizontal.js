import bsFormHorizInputClass from '../../../../helpers/bs-form-horiz-input-class.js';
import bsFormHorizOffsetClass from '../../../../helpers/bs-form-horiz-offset-class.js';
import { precompileTemplate } from '@ember/template-compilation';
import { setComponentTemplate } from '@ember/component';
import templateOnly from '@ember/component/template-only';

var BsFormElementLayoutHorizontal = setComponentTemplate(precompileTemplate("{{!-- @glint-nocheck --}}\n{{#if @hasLabel}}\n  <@labelComponent @labelClass={{@horizontalLabelGridClass}} />\n  <div class={{bsFormHorizInputClass @horizontalLabelGridClass}}>\n    {{yield}}\n    <@errorsComponent />\n    <@helpTextComponent />\n  </div>\n{{else}}\n  <div class=\"{{bsFormHorizInputClass @horizontalLabelGridClass}}\n      {{bsFormHorizOffsetClass @horizontalLabelGridClass}}\">\n    {{yield}}\n    <@errorsComponent />\n    <@helpTextComponent />\n  </div>\n{{/if}}", {
  strictMode: true,
  scope: () => ({
    bsFormHorizInputClass,
    bsFormHorizOffsetClass
  })
}), templateOnly());

export { BsFormElementLayoutHorizontal as default };
//# sourceMappingURL=horizontal.js.map
