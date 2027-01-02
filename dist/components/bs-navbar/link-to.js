import Component from '@glimmer/component';
import { action } from '@ember/object';
import LinkComponent from '../bs-link-to.js';
import { on } from '@ember/modifier';
import { precompileTemplate } from '@ember/template-compilation';
import { setComponentTemplate } from '@ember/component';
import { n } from 'decorator-transforms/runtime-esm';

class NavbarLinkTo extends Component {
  /**
  * @property collapseNavbar
  * @type {Boolean}
  * @default true
  * @public
  */
  onClick() {
    if (this.args.collapseNavbar ?? true) {
      this.args.onCollapse();
    }
  }
  static {
    n(this.prototype, "onClick", [action]);
  }
  static {
    setComponentTemplate(precompileTemplate("{{!-- @glint-nocheck --}}\n<BsLinkTo @route={{@route}} @model={{@model}} @models={{@models}} @query={{@query}} @disabled={{@disabled}} {{on \"click\" this.onClick}} class={{@attrClassInternal}} ...attributes>\n  {{yield}}\n</BsLinkTo>", {
      strictMode: true,
      scope: () => ({
        BsLinkTo: LinkComponent,
        on
      })
    }), this);
  }
}

export { NavbarLinkTo as default };
//# sourceMappingURL=link-to.js.map
