import Component from '@glimmer/component';
import arg from '../../../utils/decorators/arg.js';
import eq from '../../../helpers/bs-eq.js';
import bsSizeClass from '../../../helpers/bs-size-class.js';
import { precompileTemplate } from '@ember/template-compilation';
import { setComponentTemplate } from '@ember/component';
import { g, i } from 'decorator-transforms/runtime-esm';

class FormElementLabel extends Component {
  /**
  * @property label
  * @type string
  * @public
  */ /**
     * @property invisibleLabel
     * @type boolean
     * @public
     */
  get isHorizontalAndNotCheckbox() {
    return this.isHorizontal && !this.isCheckbox;
  }
  /**
  * Property for size styling, set to 'lg' or 'sm'
  *
  * @property size
  * @type String
  * @public
  */ /**
     * @property formElementId
     * @type {String}
     * @public
     */ /**
        * @property labelClass
        * @type {String}
        * @public
        */ /**
           * The form layout used for the markup generation (see http://getbootstrap.com/css/#forms):
           *
           * * 'horizontal'
           * * 'vertical'
           * * 'inline'
           *
           * Defaults to the parent `form`'s `formLayout` property.
           *
           * @property formLayout
           * @type string
           * @default 'vertical'
           * @public
           */
  static {
    g(this.prototype, "formLayout", [arg], function () {
      return 'vertical';
    });
  }
  #formLayout = (i(this, "formLayout"), void 0);
  static {
    g(this.prototype, "controlType", [arg], function () {
      return 'text';
    });
  }
  #controlType = (i(this, "controlType"), void 0);
  /**
  * The type of the control widget.
  * Supported types:
  *
  * * 'text'
  * * 'checkbox'
  * * 'textarea'
  * * any other type will use an input tag with the `controlType` value as the type attribute (for e.g. HTML5 input
  * types like 'email'), and the same layout as the 'text' type
  *
  * @property controlType
  * @type string
  * @default 'text'
  * @public
  */
  /**
  * Indicates whether the type of the control widget equals `checkbox`
  *
  * @property isCheckbox
  * @type boolean
  * @private
  */
  get isCheckbox() {
    return this.args.controlType === 'checkbox';
  }
  /**
  * Indicates whether the form type equals `horizontal`
  *
  * @property isHorizontal
  * @type boolean
  * @private
  */
  get isHorizontal() {
    return this.args.formLayout === 'horizontal';
  }
  static {
    setComponentTemplate(precompileTemplate("{{!-- @glint-nocheck --}}\n<label {{!-- template-lint-disable simple-unless --}} class=\"{{unless (macroCondition (macroGetOwnConfig \"isBS4\")) \"form-label\"}}\n    {{if @invisibleLabel (if (macroCondition (macroGetOwnConfig \"isBS4\")) \"sr-only\" \"visually-hidden\")}}\n    {{@labelClass}}\n    {{if this.isHorizontalAndNotCheckbox \"col-form-label\"}}\n    {{if this.isCheckbox \"form-check-label\"}}\n    {{if (bsEq \"switch\" @controlType) (if (macroCondition (macroGetOwnConfig \"isBS4\")) \"custom-control-label\" \"form-check-label\")}}\n    {{if this.isHorizontal (bsSizeClass \"col-form-label\" @size)}}\" for={{@formElementId}} ...attributes>\n  {{#if (has-block)}}\n    {{yield}}\n  {{/if}}\n  {{@label}}\n</label>", {
      strictMode: true,
      scope: () => ({
        bsEq: eq,
        bsSizeClass
      })
    }), this);
  }
}

export { FormElementLabel as default };
//# sourceMappingURL=label.js.map
