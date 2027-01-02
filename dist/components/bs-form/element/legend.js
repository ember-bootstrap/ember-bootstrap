import FormElementLabel from './label.js';
import bsSizeClass from '../../../helpers/bs-size-class.js';
import { precompileTemplate } from '@ember/template-compilation';
import { setComponentTemplate } from '@ember/component';

class FormElementLegend extends FormElementLabel {
  static {
    setComponentTemplate(precompileTemplate("{{!-- @glint-nocheck --}}\n<legend class=\"{{if @invisibleLabel (if (macroCondition (macroGetOwnConfig \"isBS4\")) \"sr-only\" \"visually-hidden\")}}\n    {{@labelClass}}\n    {{if this.isHorizontalAndNotCheckbox \"col-form-label\"}}\n    {{if this.isHorizontal (bsSizeClass \"col-form-label\" @size)}}\">\n  {{#if (has-block)}}\n    {{yield}}\n  {{/if}}\n  {{@label}}\n</legend>", {
      strictMode: true,
      scope: () => ({
        bsSizeClass
      })
    }), this);
  }
}

export { FormElementLegend as default };
//# sourceMappingURL=legend.js.map
