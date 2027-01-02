import { action } from '@ember/object';
import FormElementControl from '../control.js';
import { on } from '@ember/modifier';
import { precompileTemplate } from '@ember/template-compilation';
import { setComponentTemplate } from '@ember/component';
import { n } from 'decorator-transforms/runtime-esm';

class FormElementControlTextarea extends FormElementControl {
  handleChange(event) {
    this.args.onChange(event.target.value);
  }
  static {
    n(this.prototype, "handleChange", [action]);
  }
  handleInput(event) {
    this.args.onChange(event.target.value);
  }
  static {
    n(this.prototype, "handleInput", [action]);
  }
  static {
    setComponentTemplate(precompileTemplate("{{!-- @glint-nocheck --}}\n<textarea id={{@id}} disabled={{@disabled}} readonly={{@readonly}} aria-describedby={{@ariaDescribedBy}} value={{@value}} class=\"form-control {{this.formValidationClass}}\" ...attributes {{on \"change\" this.handleChange}} {{on \"input\" this.handleInput}}>\n</textarea>", {
      strictMode: true,
      scope: () => ({
        on
      })
    }), this);
  }
}

export { FormElementControlTextarea as default };
//# sourceMappingURL=textarea.js.map
