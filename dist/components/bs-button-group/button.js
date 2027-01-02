import { isArray } from '@ember/array';
import Button from '../bs-button.js';
import { guidFor } from '@ember/object/internals';
import { macroCondition, getOwnConfig } from '@embroider/macros';
import { on } from '@ember/modifier';
import didUpdate from '@ember/render-modifiers/modifiers/did-update';
import bsSizeClass from '../../helpers/bs-size-class.js';
import bsTypeClass from '../../helpers/bs-type-class.js';
import { hash } from '@ember/helper';
import { precompileTemplate } from '@ember/template-compilation';
import { setComponentTemplate } from '@ember/component';

class ButtonGroupButton extends Button {
  formId = guidFor(this);
  /**
  * @property groupValue
  * @private
  */ /**
     * @property buttonGroupType
     * @type string
     * @private
     */ /**
        * @property active
        * @type boolean
        * @readonly
        * @private
        */
  get active() {
    let {
      value,
      groupValue
    } = this.args;
    if (this.args.buttonGroupType === 'radio') {
      return value === groupValue;
    } else {
      if (isArray(groupValue)) {
        return groupValue.indexOf(value) !== -1;
      }
    }
    return false;
  }
  get isBS5ToggleButton() {
    if (macroCondition(getOwnConfig()?.isBS4 ?? false)) {
      return false;
    }
    return this.args.buttonGroupType === 'radio' || this.args.buttonGroupType === 'checkbox';
  }
  static {
    setComponentTemplate(precompileTemplate("{{!-- @glint-nocheck --}}\n{{#if this.isBS5ToggleButton}}\n  <input type={{@buttonGroupType}} class=\"btn-check\" id={{this.formId}} autocomplete=\"off\" checked={{this.active}} ...attributes {{on \"click\" this.handleClick}} {{didUpdate this.resetState @reset}} />\n  <label class=\"btn\n      {{bsSizeClass \"btn\" @size}}\n      {{bsTypeClass \"btn\" @type default=\"secondary\" outline=@outline}}\" for={{this.formId}}>\n    {{#if this.icon}}\n      <i class={{this.icon}}></i>\n    {{/if}}\n    {{this.text}}\n    {{yield (hash isFulfilled=this.isFulfilled isPending=this.isPending isRejected=this.isRejected isSettled=this.isSettled)}}\n  </label>\n{{else}}\n  <button disabled={{this.__disabled}} type=\"button\" class=\"btn\n      {{if this.active \"active\"}}\n      {{if this.block \"btn-block\"}}\n      {{bsSizeClass \"btn\" @size}}\n      {{bsTypeClass \"btn\" @type default=\"secondary\" outline=@outline}}\" ...attributes {{on \"click\" this.handleClick}} {{didUpdate this.resetState @reset}}>\n    {{#if this.icon}}\n      <i class={{this.icon}}></i>\n    {{/if}}\n    {{this.text}}\n    {{yield (hash isFulfilled=this.isFulfilled isPending=this.isPending isRejected=this.isRejected isSettled=this.isSettled)}}\n  </button>\n{{/if}}", {
      strictMode: true,
      scope: () => ({
        on,
        didUpdate,
        bsSizeClass,
        bsTypeClass,
        hash
      })
    }), this);
  }
}

export { ButtonGroupButton as default };
//# sourceMappingURL=button.js.map
