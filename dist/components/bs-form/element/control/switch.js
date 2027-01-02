import { action } from '@ember/object';
import FormElementControl from '../control.js';
import { on } from '@ember/modifier';
import { precompileTemplate } from '@ember/template-compilation';
import { setComponentTemplate } from '@ember/component';
import { n } from 'decorator-transforms/runtime-esm';

class FormElementControlSwitch extends FormElementControl {
  handleClick(event) {
    this.args.onChange(event.target.checked);
  }
  static {
    n(this.prototype, "handleClick", [action]);
  }
  static {
    setComponentTemplate(precompileTemplate("{{!-- @glint-nocheck --}}\n<input type=\"checkbox\" id={{@id}} disabled={{@disabled}} readonly={{@readonly}} aria-describedby={{@ariaDescribedBy}} checked={{@value}} class=\"{{if (macroCondition (macroGetOwnConfig \"isBS4\")) \"custom-control-input\" \"form-check-input\"}}\n    {{this.formValidationClass}}\" ...attributes {{on \"click\" this.handleClick}} />", {
      strictMode: true,
      scope: () => ({
        on
      })
    }), this);
  }
}

export { FormElementControlSwitch as default };
//# sourceMappingURL=switch.js.map
