import Component from '@glimmer/component';
import { hash } from '@ember/helper';
import bsDefault from '../helpers/bs-default.js';
import NavItem from './bs-nav/item.js';
import LinkComponent from './bs-link-to.js';
import Dropdown from './bs-dropdown.js';
import { precompileTemplate } from '@ember/template-compilation';
import { setComponentTemplate } from '@ember/component';

class Nav extends Component {
  get typeClass() {
    let type = this.type;
    return type ? `nav-${type}` : undefined;
  }
  /**
  * Special type of nav, either "pills" or "tabs"
  *
  * @property type
  * @type String
  * @default null
  * @public
  */
  get type() {
    return this.args.type ?? null;
  }
  /**
  * Make the nav justified, see [bootstrap docs](http://getbootstrap.com/components/#nav-justified)
  *
  * @property justified
  * @type boolean
  * @default false
  * @public
  */
  get justified() {
    return this.args.justified ?? false;
  }
  /**
  * Make the nav pills stacked, see [bootstrap docs](http://getbootstrap.com/components/#nav-pills)
  *
  * @property stacked
  * @type boolean
  * @default false
  * @public
  */
  get stacked() {
    return this.args.stacked ?? false;
  }
  /**
  * Make the nav flex fill (BS4 only), see [bootstrap docs](http://getbootstrap.com/docs/4.1/components/navs/#fill-and-justify)
  *
  * @property fill
  * @type boolean
  * @default false
  * @public
  */
  get fill() {
    return this.args.fill ?? false;
  }
  /**
  * @property itemComponent
  * @type {String}
  * @private
  */ /**
     * @property linkToComponent
     * @type {String}
     * @private
     */ /**
        * @property dropdownComponent
        * @type {String}
        * @private
        */
  static {
    setComponentTemplate(precompileTemplate("{{!-- @glint-nocheck --}}\n<ul class=\"nav\n    {{this.typeClass}}\n    {{this.additionalClass}}\n    {{if this.justified \"nav-justified\"}}\n    {{if this.stacked \"flex-column\"}}\n    {{if this.fill \"nav-fill\"}}\" ...attributes>\n  {{yield (hash item=(bsDefault @itemComponent (component BsNavItem)) linkTo=(bsDefault @linkToComponent (component BsLinkTo attrClassInternal=\"nav-link\")) dropdown=(component (bsDefault @dropdownComponent (component BsDropdown)) inNav=true htmlTag=\"li\"))}}\n</ul>", {
      strictMode: true,
      scope: () => ({
        hash,
        bsDefault,
        BsNavItem: NavItem,
        BsLinkTo: LinkComponent,
        BsDropdown: Dropdown
      })
    }), this);
  }
}

export { Nav as default };
//# sourceMappingURL=bs-nav.js.map
