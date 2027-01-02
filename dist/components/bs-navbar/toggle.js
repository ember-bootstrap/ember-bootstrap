import Component from '@glimmer/component';
import { on } from '@ember/modifier';
import bsDefault from '../../helpers/bs-default.js';
import { precompileTemplate } from '@ember/template-compilation';
import { setComponentTemplate } from '@ember/component';

class NavbarToggle extends Component {
  on = on;
  static {
    setComponentTemplate(precompileTemplate("{{!-- @glint-nocheck --}}\n<button type=\"button\" class=\"navbar-toggler {{if (bsDefault @collapsed true) \"collapsed\"}}\" ...attributes {{(if @onClick (modifier this.on \"click\" @onClick))}}>\n  {{#if (has-block)}}\n    {{yield}}\n  {{else}}\n    <span class=\"navbar-toggler-icon\"></span>\n  {{/if}}\n</button>", {
      strictMode: true,
      scope: () => ({
        bsDefault
      })
    }), this);
  }
}

export { NavbarToggle as default };
//# sourceMappingURL=toggle.js.map
