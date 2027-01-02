import { action } from '@ember/object';
import FormElementControl from '../control.js';
import sizeClass from '../../../../utils/size-class.js';
import bsDefault from '../../../../helpers/bs-default.js';
import { on } from '@ember/modifier';
import { precompileTemplate } from '@ember/template-compilation';
import { setComponentTemplate } from '@ember/component';
import { n } from 'decorator-transforms/runtime-esm';

class FormElementControlInput extends FormElementControl {
  /**
  * @property type
  * @type {String}
  * @public
  */
  handleChange(event) {
    this.args.onChange(event.target.value);
  }
  static {
    n(this.prototype, "handleChange", [action]);
  }
  handleInput(event) {
    this.args.onChange(event.target.value);
  }
  /**
  * Property for size styling, set to 'lg' or 'sm'
  *
  * Also see the [Bootstrap docs](https://getbootstrap.com/docs/4.3/components/forms/#sizing)
  *
  * @property size
  * @type String
  * @public
  */
  static {
    n(this.prototype, "handleInput", [action]);
  }
  get sizeClass() {
    return sizeClass('form-control', this.args.size);
  }
  static {
    setComponentTemplate(precompileTemplate("{{!-- @glint-nocheck --}}\n<input type={{bsDefault @type \"text\"}} id={{@id}} disabled={{@disabled}} readonly={{@readonly}} aria-describedby={{@ariaDescribedBy}} value={{@value}} class=\"form-control {{this.formValidationClass}} {{this.sizeClass}}\" ...attributes {{on \"change\" this.handleChange}} {{on \"input\" this.handleInput}} />", {
      strictMode: true,
      scope: () => ({
        bsDefault,
        on
      })
    }), this);
  }
}

export { FormElementControlInput as default };
//# sourceMappingURL=input.js.map
