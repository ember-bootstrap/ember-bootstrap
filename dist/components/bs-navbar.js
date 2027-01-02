import { action } from '@ember/object';
import Component from '@glimmer/component';
import { tracked } from '@glimmer/tracking';
import { assert } from '@ember/debug';
import { isBlank } from '@ember/utils';
import { hash } from '@ember/helper';
import bsDefault from '../helpers/bs-default.js';
import NavbarToggle from './bs-navbar/toggle.js';
import BsNavbarContent from './bs-navbar/content.js';
import NavbarNav from './bs-navbar/nav.js';
import NavbarLinkTo from './bs-navbar/link-to.js';
import { macroCondition } from '@embroider/macros';
import { precompileTemplate } from '@ember/template-compilation';
import { setComponentTemplate } from '@ember/component';
import { g, i, n } from 'decorator-transforms/runtime-esm';

class Navbar extends Component {
  /**
  * Manages the state for the responsive menu between the toggle and the content.
  *
  * @property collapsed
  * @type boolean
  * @default true
  * @public
  */
  get collapsed() {
    return this._toggledCollapse ?? this.args.collapsed ?? true;
  }
  /**
  * @property _toggledCollapse
  * @private
  */
  static {
    g(this.prototype, "_toggledCollapse", [tracked]);
  }
  #_toggledCollapse = (i(this, "_toggledCollapse"), void 0);
  /**
  * Controls whether the wrapping div is a fluid container or not.
  *
  * @property fluid
  * @type boolean
  * @default true
  * @public
  */
  get fluid() {
    return this.args.fluid ?? true;
  }
  /**
  * BS5 only: Allows to override the container layout, see https://getbootstrap.com/docs/5.0/components/navbar/#containers.
  * Allowed values: `'sm'`, `'md'`, `'lg'`, `'xl'`, `'xxl'`, `'fluid'`, see https://getbootstrap.com/docs/5.0/layout/containers/.
  * By default, it is `.container-fluid`, or `.container` if the `@fluid` argument is set to false.
  *
  * @property container
  * @type string
  * @public
  */
  get containerClass() {
    const {
      container
    } = this.args;
    if (container) {
      return `container-${container}`;
    }
    return this.fluid ? 'container-fluid' : 'container';
  }
  /**
  * Specifies the position classes for the navbar, currently supporting none, "fixed-top", "fixed-bottom", and
  * "sticky-top".
  * See the [bootstrap docs](http://getbootstrap.com/components/#navbar-fixed-top) for details.
  *
  * @property position
  * @type String
  * @default null
  * @public
  */
  get position() {
    return this.args.position ?? null;
  }
  get positionClass() {
    let position = this.position;
    let validPositions = ['fixed-top', 'fixed-bottom', 'sticky-top'];
    if (validPositions.indexOf(position) === -1) {
      return null;
    }
    return position;
  }
  /**
  * Property for type styling
  *
  * For the available types see the [Bootstrap docs](https://getbootstrap.com/docs/4.3/components/navbar/#color-schemes)
  *
  * @property type
  * @type String
  * @default 'light'
  * @public
  */
  get type() {
    return this.args.type ?? 'light';
  }
  get typeClass() {
    let type = this.type || 'light';
    assert('The value of `type` must be a string', typeof type === 'string' && type !== '');
    return `navbar-${type}`;
  }
  /**
  * The action to be sent when the navbar is about to be collapsed.
  *
  * You can return false to prevent collapsing the navbar automatically, and do that in your action by
  * setting `collapsed` to true.
  *
  * @event onCollapse
  * @public
  */ /**
     * The action to be sent after the navbar has been collapsed (including the CSS transition).
     *
     * @event onCollapsed
     * @public
     */
  get onCollapsed() {
    return this.args.onCollapsed ?? (() => {});
  }
  /**
  * The action to be sent when the navbar is about to be expanded.
  *
  * You can return false to prevent expanding the navbar automatically, and do that in your action by
  * setting `collapsed` to false.
  *
  * @event onExpand
  * @public
  */ /**
     * The action to be sent after the navbar has been expanded (including the CSS transition).
     *
     * @event onExpanded
     * @public
     */
  get onExpanded() {
    return this.args.onExpanded ?? (() => {});
  }
  /**
  * @method expand
  * @private
  */
  expand() {
    if (this.args.onExpand?.() === false) {
      return;
    }
    this._toggledCollapse = false;
  }
  /**
  * @method collapse
  * @private
  */
  static {
    n(this.prototype, "expand", [action]);
  }
  collapse() {
    if (this.args.onCollapse?.() === false) {
      return;
    }
    this._toggledCollapse = true;
  }
  static {
    n(this.prototype, "collapse", [action]);
  }
  toggleNavbar() {
    if (this.collapsed) {
      this.expand();
    } else {
      this.collapse();
    }
  }
  /**
  * Bootstrap 4 Only: Defines the responsive toggle breakpoint size. Options are the standard
  * two character Bootstrap size abbreviations. Used to set the `navbar-expand-*`
  * class. Set to `null` to disable collapsing.
  *
  * @property toggleBreakpoint
  * @type String
  * @default 'lg'
  * @public
  */
  static {
    n(this.prototype, "toggleNavbar", [action]);
  }
  get toggleBreakpoint() {
    if (this.args.toggleBreakpoint === undefined) {
      return 'lg';
    }
    return this.args.toggleBreakpoint;
  }
  /**
  * Bootstrap 4 Only: Sets the background color for the navbar. Can be any color
  * in the set that composes the `bg-*` classes and can be extended by creating your
  * own `bg-*` classes.
  *
  * @property backgroundColor
  * @type String
  * @default 'light'
  * @public
  */
  get backgroundColor() {
    return this.args.backgroundColor ?? 'light';
  }
  get breakpointClass() {
    let toggleBreakpoint = this.toggleBreakpoint;
    if (isBlank(toggleBreakpoint)) {
      return 'navbar-expand';
    } else {
      return `navbar-expand-${toggleBreakpoint}`;
    }
  }
  get backgroundClass() {
    return `bg-${this.backgroundColor}`;
  }
  /**
  * @property toggleComponent
  * @type {String}
  * @private
  */ /**
     * @property contentComponent
     * @type {String}
     * @private
     */ /**
        * @property navComponent
        * @type {String}
        * @private
        */ /**
           * @property linkToComponent
           * @type {String}
           * @private
           */
  static {
    setComponentTemplate(precompileTemplate("{{!-- @glint-nocheck --}}\n{{!-- template-lint-disable no-duplicate-landmark-elements --}}\n{{#let (hash toggle=(component (bsDefault @toggleComponent (component BsNavbarToggle)) onClick=this.toggleNavbar collapsed=this.collapsed) content=(component (bsDefault @contentComponent (component BsNavbarContent)) collapsed=this.collapsed onHidden=this.onCollapsed onShown=this.onExpanded) nav=(component (bsDefault @navComponent (component BsNavbarNav)) linkToComponent=(component BsNavbarLinkTo onCollapse=this.collapse attrClassInternal=\"nav-link\")) collapse=this.collapse expand=this.expand toggleNavbar=this.toggleNavbar) as |yieldedHash|}}\n  <nav class=\"navbar\n      {{this.positionClass}}\n      {{this.typeClass}}\n      {{this.breakpointClass}}\n      {{this.backgroundClass}}\" ...attributes>\n    {{#if (macroCondition (macroGetOwnConfig \"isBS4\"))}}\n      {{#if this.fluid}}\n        {{yield yieldedHash}}\n      {{else}}\n        <div class=\"container\">\n          {{yield yieldedHash}}\n        </div>\n      {{/if}}\n    {{else}}\n      <div class={{this.containerClass}}>\n        {{yield yieldedHash}}\n      </div>\n    {{/if}}\n  </nav>\n{{/let}}", {
      strictMode: true,
      scope: () => ({
        hash,
        bsDefault,
        BsNavbarToggle: NavbarToggle,
        BsNavbarContent,
        BsNavbarNav: NavbarNav,
        BsNavbarLinkTo: NavbarLinkTo,
        macroCondition
      })
    }), this);
  }
}

export { Navbar as default };
//# sourceMappingURL=bs-navbar.js.map
