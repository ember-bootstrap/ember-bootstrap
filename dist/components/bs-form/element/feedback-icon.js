import { precompileTemplate } from '@ember/template-compilation';
import { setComponentTemplate } from '@ember/component';
import templateOnly from '@ember/component/template-only';

var BsFormElementFeedbackIcon = setComponentTemplate(precompileTemplate("{{!-- @glint-nocheck --}}\n{{#if @show}}\n  <span class=\"form-control-feedback {{@iconName}}\" aria-hidden=\"true\"></span>\n{{/if}}", {
  strictMode: true
}), templateOnly());

export { BsFormElementFeedbackIcon as default };
//# sourceMappingURL=feedback-icon.js.map
