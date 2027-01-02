import Component from '@glimmer/component';
import arg from '../../utils/decorators/arg.js';
import element_ from 'ember-element-helper/helpers/element';
import bsTypeClass from '../../helpers/bs-type-class.js';
import eq from '../../helpers/bs-eq.js';
import { precompileTemplate } from '@ember/template-compilation';
import { setComponentTemplate } from '@ember/component';
import { g, i } from 'decorator-transforms/runtime-esm';

class BsListGroupItemComponent extends Component {
  static {
    g(this.prototype, "type", [arg], function () {
      return '';
    });
  }
  #type = (i(this, "type"), void 0);
  /**
  * On of the allowed bs-types, e.g. `primary`, `secondary` etc.
  *
  * Used to add contextual classes to style list items with a stateful background and color.
  *
  * Also see the [Bootstrap Docs](https://getbootstrap.com/docs/5.2/components/list-group/#contextual-classes)
  *
  * @default ''
  * @type string
  * @public
  */
  static {
    g(this.prototype, "actionable", [arg], function () {
      return false;
    });
  }
  #actionable = (i(this, "actionable"), void 0);
  /**
  * Used to create actionable list group items with hover, disabled, and active states.
  *
  * Also see the [Bootstrap Docs](https://getbootstrap.com/docs/5.2/components/list-group/#links-and-buttons)
  *
  * @default false
  * @type boolean
  * @public
  */
  static {
    g(this.prototype, "active", [arg], function () {
      return false;
    });
  }
  #active = (i(this, "active"), void 0);
  /**
  * Indicate the current active selection.
  *
  * Also see the [Bootstrap Docs](https://getbootstrap.com/docs/5.2/components/list-group/#active-items)
  *
  * @default false
  * @type boolean
  * @public
  */
  static {
    g(this.prototype, "disabled", [arg], function () {
      return false;
    });
  }
  #disabled = (i(this, "disabled"), void 0);
  /**
  * Set `true` to make list group item appear disabled.
  *
  * Also see the [Bootstrap Docs](https://getbootstrap.com/docs/5.2/components/list-group/#disabled-items)
  *
  * @default false
  * @type boolean
  * @public
  */
  /**
  * HTML-tag used for list-group item
  *
  * It depends on `actionable`.
  *
  * @type string
  * @default 'li'
  * @public
  */
  get htmlTag() {
    return this.args.actionable ? 'button' : 'li';
  }
  static {
    setComponentTemplate(precompileTemplate("{{!-- @glint-nocheck --}}\n{{#let (element_ this.htmlTag) as |Tag|}}\n  <Tag class=\"list-group-item\n      {{if @type (bsTypeClass \"list-group-item\" @type default=\"\")}}\n      {{if @actionable \"list-group-item-action\"}}\n      {{if @disabled \"disabled\"}}\n      {{if @active \"active\"}}\" aria-current=\"{{if @active true}}\" aria-disabled=\"{{if @disabled true}}\" type=\"{{if (bsEq this.htmlTag \"button\") \"button\"}}\" ...attributes>\n    {{yield}}\n  </Tag>\n{{/let}}", {
      strictMode: true,
      scope: () => ({
        element_,
        bsTypeClass,
        bsEq: eq
      })
    }), this);
  }
}

export { BsListGroupItemComponent as default };
//# sourceMappingURL=item.js.map
