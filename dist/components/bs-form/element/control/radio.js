import FormElementControl from '../control.js';
import { get, fn, concat } from '@ember/helper';
import eq from '../../../../helpers/bs-eq.js';
import { precompileTemplate } from '@ember/template-compilation';
import { setComponentTemplate } from '@ember/component';

class FormElementControlRadio extends FormElementControl {
  /**
  * @property inline
  * @type {Boolean}
  * @default false
  * @public
  */
  static {
    setComponentTemplate(precompileTemplate("{{!-- @glint-nocheck --}}\n{{!-- template-lint-disable no-positive-tabindex no-autofocus-attribute --}}\n{{#each @options as |option index|}}\n  {{#let (concat @id \"-\" index) as |id|}}\n    <div class=\"form-check{{if @inline \" form-check-inline\"}}\">\n      <input type=\"radio\" class=\"form-check-input\" id={{id}} checked={{bsEq option @value}} onclick={{fn @onChange option}} name={{@name}} required={{@required}} disabled={{@disabled}} autofocus={{@autofocus}} tabindex={{@tabindex}} form={{@form}} title={{@title}} ...attributes />\n      <label for={{id}} class=\"form-check-label\">\n        {{#if (has-block)}}\n          {{yield option index}}\n        {{else}}\n          {{#if @optionLabelPath}}\n            {{get option @optionLabelPath}}\n          {{else}}\n            {{option}}\n          {{/if}}\n        {{/if}}\n      </label>\n    </div>\n  {{/let}}\n{{/each}}", {
      strictMode: true,
      scope: () => ({
        concat,
        bsEq: eq,
        fn,
        get
      })
    }), this);
  }
}

export { FormElementControlRadio as default };
//# sourceMappingURL=radio.js.map
