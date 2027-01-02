import Component from '@glimmer/component';
import arg from '../utils/decorators/arg.js';
import element_ from 'ember-element-helper/helpers/element';
import { hash } from '@ember/helper';
import bsDefault from '../helpers/bs-default.js';
import BsListGroupItemComponent from './bs-list-group/item.js';
import { precompileTemplate } from '@ember/template-compilation';
import { setComponentTemplate } from '@ember/component';
import { g, i } from 'decorator-transforms/runtime-esm';

class BsListGroupComponent extends Component {
  static {
    g(this.prototype, "numbered", [arg], function () {
      return false;
    });
  }
  #numbered = (i(this, "numbered"), void 0);
  /**
  * Determines if list should be numbered (e.g. `ol` or `ul` should be used)
  *
  * Also see the [Bootstrap Docs](https://getbootstrap.com/docs/5.2/components/list-group/#numbered)
  *
  * @default false
  * @type boolean
  * @public
  */
  static {
    g(this.prototype, "flush", [arg], function () {
      return false;
    });
  }
  #flush = (i(this, "flush"), void 0);
  /**
  * If `true` then some borders and rounded corners are removed
  *
  * Also see the [Bootstrap Docs](https://getbootstrap.com/docs/5.2/components/list-group/#flush)
  *
  * @default false
  * @type boolean
  * @public
  */
  static {
    g(this.prototype, "horizontal", [arg], function () {
      return false;
    });
  }
  #horizontal = (i(this, "horizontal"), void 0);
  /**
  * If `true` list group layout will be horizontal
  *
  * Also see the [Bootstrap Docs](https://getbootstrap.com/docs/5.2/components/list-group/#horizontal)
  *
  * @default false
  * @type boolean
  * @public
  */
  static {
    g(this.prototype, "horizontalSize", [arg], function () {
      return '';
    });
  }
  #horizontalSize = (i(this, "horizontalSize"), void 0);
  /**
  * Determines the responsive variant to make a list group horizontal starting at that breakpoint’s `min-width`.
  *
  * Supported values are `{sm|md|lg|xl|xxl}`
  *
  * Live this property empty to change the layout of list group items to horizontal across all breakpoints.
  *
  * Also see the [Bootstrap Docs](https://getbootstrap.com/docs/5.2/components/list-group/#horizontal)
  *
  * @default ''
  * @type string
  * @public
  */
  htmlTag = this.numbered ? 'ol' : 'ul';
  get horizontalClass() {
    if (this.horizontal) {
      return this.horizontalSize ? `list-group-horizontal-${this.horizontalSize}` : 'list-group-horizontal';
    }
    return '';
  }
  static {
    setComponentTemplate(precompileTemplate("{{!-- @glint-nocheck --}}\n{{#let (element_ this.htmlTag) as |Tag|}}\n  <Tag class=\"list-group\n      {{this.horizontalClass}}\n      {{if this.numbered \"list-group-numbered\"}}\n      {{if this.flush \"list-group-flush\"}}\" ...attributes>\n    {{yield (hash item=(component (bsDefault @listGroupItemComponent (component BsListGroupItem))))}}\n  </Tag>\n{{/let}}", {
      strictMode: true,
      scope: () => ({
        element_,
        hash,
        bsDefault,
        BsListGroupItem: BsListGroupItemComponent
      })
    }), this);
  }
}

export { BsListGroupComponent as default };
//# sourceMappingURL=bs-list-group.js.map
