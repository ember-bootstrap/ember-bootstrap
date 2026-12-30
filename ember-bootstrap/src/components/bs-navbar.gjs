/* global macroGetOwnConfig */
import { action } from '@ember/object';
import Component from '@glimmer/component';
import { tracked } from '@glimmer/tracking';
import { assert } from '@ember/debug';
import { isBlank } from '@ember/utils';
import { hash } from '@ember/helper';
import bsDefault from '../helpers/bs-default.ts';
import BsDropdown from './bs-dropdown.gjs';
import BsDropdownMenu from './bs-dropdown/menu.gjs';
import BsNavbarToggle from './bs-navbar/toggle.gjs';
import BsNavbarContent from './bs-navbar/content.gjs';
import BsNavbarNav from './bs-navbar/nav.js';
import BsNavbarLinkTo from './bs-navbar/link-to.gjs';
import { macroCondition } from '@embroider/macros';

/**
  Component to generate [Bootstrap navbars](http://getbootstrap.com/components/#navbar).

  ### Usage

  Uses the following components by a contextual reference:

  ```hbs
  <BsNavbar as |navbar|>
    <a class="navbar-brand" href="#">Brand</a>
    <navbar.toggle />
    <navbar.content>
      <navbar.nav as |nav|>
        <nav.item>
          <nav.linkTo @route="home">Home</nav.linkTo>
        </nav.item>
        <nav.item>
          <nav.linkTo @route="navbars">Navbars</nav.linkTo>
        </nav.item>
      </navbar.nav>
    </navbar.content>
  </BsNavbar>
  ```

  The component yields references to the following contextual components:

  * [Components.NavbarContent](Components.NavbarContent.html)
  * [Components.NavbarToggle](Components.NavbarToggle.html)
  * [Components.NavbarNav](Components.NavbarNav.html)

  Furthermore, references to the following actions are yielded:

  * `collapse`: triggers the `onCollapse` action and collapses the navbar (mobile)
  * `expand`: triggers the `onExpand` action and expands the navbar (mobile)
  * `toggleNavbar`: triggers the `toggleNavbar` action and toggles the navbar (mobile)

  ### Responsive Design

  For the mobile breakpoint the Bootstrap styles will hide the navbar content (`{{navbar.content}}`). Clicking on the
  navbar toggle button (`{{navbar.toggle}}`) will expand the menu. By default, nav links (`<nav.linkTo>`) and dropdown menu links
  (`<menu.linkTo>`) are wired up to call the navbar's `collapse` action, so clicking any of them will collapse the navbar. To selectively
  prevent that, you can set its `collapseNavbar` property to false:

  ```hbs
  <nav.item>
    <nav.linkTo @route="index" @collapseNavbar={{false}}>Don't collapse</nav.linkTo>
  </nav.item>
  ```

  To collapse the navbar when clicking on some nav items that are not internal links, you can use the yielded `collapse`
  action:

  ```hbs
  <BsNavbar as |navbar|>
    <navbar.content>
      <navbar.nav as |nav|>
        <nav.item>
          <a {{on "click" navbar.collapse}}>Collapse</a>
        </nav.item>
      </navbar.nav>
    </navbar.content>
  </BsNavbar>
  ```

  ### Navbar styles

  The component supports the default bootstrap navbar styling options through the `type`
  property. Bootstrap navbars [do not currently support justified nav links](http://getbootstrap.com/components/#navbar-default),
  so those are explicitly disallowed.

  Other bootstrap navbar variations, such as forms, buttons, etc. can be supported through direct use of
  bootstrap styles applied through the `class` attribute on the components.

  *Note that only invoking the component in a template as shown above is considered part of its public API. Extending from it (subclassing) is generally not supported, and may break at any time.*

  @class Navbar
  @namespace Components
  @extends Component
  @public
*/
export default class Navbar extends Component {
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
  @tracked
  _toggledCollapse;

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
    const { container } = this.args;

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
    assert(
      'The value of `type` must be a string',
      typeof type === 'string' && type !== '',
    );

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
   */

  /**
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
   */

  /**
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
  @action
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
  @action
  collapse() {
    if (this.args.onCollapse?.() === false) {
      return;
    }

    this._toggledCollapse = true;
  }

  @action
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
   */

  /**
   * @property contentComponent
   * @type {String}
   * @private
   */

  /**
   * @property navComponent
   * @type {String}
   * @private
   */

  /**
   * @property linkToComponent
   * @type {String}
   * @private
   */

  <template>
    {{! @glint-nocheck }}
    {{! template-lint-disable no-duplicate-landmark-elements }}
    {{#let
      (hash
        toggle=(component
          (bsDefault @toggleComponent (component BsNavbarToggle))
          onClick=this.toggleNavbar
          collapsed=this.collapsed
        )
        content=(component
          (bsDefault @contentComponent (component BsNavbarContent))
          collapsed=this.collapsed
          onHidden=this.onCollapsed
          onShown=this.onExpanded
        )
        nav=(component
          (bsDefault @navComponent (component BsNavbarNav))
          dropdownComponent=(component
            BsDropdown
            menuComponent=(component
              BsDropdownMenu
              linkToComponent=(component
                BsNavbarLinkTo
                onCollapse=this.collapse
                attrClassInternal='dropdown-item'
              )
            )
          )
          linkToComponent=(component
            BsNavbarLinkTo onCollapse=this.collapse attrClassInternal='nav-link'
          )
        )
        collapse=this.collapse
        expand=this.expand
        toggleNavbar=this.toggleNavbar
      )
      as |yieldedHash|
    }}
      <nav
        class='navbar
          {{this.positionClass}}
          {{this.typeClass}}
          {{this.breakpointClass}}
          {{this.backgroundClass}}'
        ...attributes
      >
        {{#if (macroCondition (macroGetOwnConfig 'isBS4'))}}
          {{#if this.fluid}}
            {{yield yieldedHash}}
          {{else}}
            <div class='container'>
              {{yield yieldedHash}}
            </div>
          {{/if}}
        {{else}}
          <div class={{this.containerClass}}>
            {{yield yieldedHash}}
          </div>
        {{/if}}
      </nav>
    {{/let}}
  </template>
}
