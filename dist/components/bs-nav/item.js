import Component from '@glimmer/component';
import { action } from '@ember/object';
import { assert } from '@ember/debug';
import { on } from '@ember/modifier';
import { precompileTemplate } from '@ember/template-compilation';
import { setComponentTemplate } from '@ember/component';
import { n } from 'decorator-transforms/runtime-esm';

class NavItem extends Component {
  /**
  * Called when clicking the nav item
  *
  * @event onClick
  * @public
  */
  handleClick() {
    this.args.onClick?.();
  }
  static {
    n(this.prototype, "handleClick", [action]);
  }
  constructor(owner, args) {
    super(owner, args);
    let {
      model,
      models
    } = this;
    assert('You cannot pass both `@model` and `@models` to a nav item component!', !model || !models);
  }
  static {
    setComponentTemplate(precompileTemplate("{{!-- @glint-nocheck --}}\n{{!-- template-lint-disable no-invalid-interactive --}}\n<li class=\"nav-item\" ...attributes {{on \"click\" this.handleClick}}>\n  {{yield}}\n</li>", {
      strictMode: true,
      scope: () => ({
        on
      })
    }), this);
  }
}

export { NavItem as default };
//# sourceMappingURL=item.js.map
