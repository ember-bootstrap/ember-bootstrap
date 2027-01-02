import { action } from '@ember/object';
import Component from '@glimmer/component';
import { assert } from '@ember/debug';
import { macroCondition, getOwnConfig } from '@embroider/macros';
import { tracked } from '@glimmer/tracking';
import { next } from '@ember/runloop';
import element_ from 'ember-element-helper/helpers/element';
import { hash } from '@ember/helper';
import bsDefault from '../helpers/bs-default.js';
import DropdownToggle from './bs-dropdown/toggle.js';
import DropdownMenu from './bs-dropdown/menu.js';
import BsOnDocumentHelper from '../helpers/bs-on-document.js';
import { precompileTemplate } from '@ember/template-compilation';
import { setComponentTemplate } from '@ember/component';
import { g, i, n } from 'decorator-transforms/runtime-esm';

const ESCAPE_KEYCODE = 27; // KeyboardEvent.which value for Escape (Esc) key
const SPACE_KEYCODE = 32; // KeyboardEvent.which value for space key
const TAB_KEYCODE = 9; // KeyboardEvent.which value for tab key
const ARROW_UP_KEYCODE = 38; // KeyboardEvent.which value for up arrow key
const ARROW_DOWN_KEYCODE = 40; // KeyboardEvent.which value for down arrow key
const SUPPORTED_KEYCODES = [ESCAPE_KEYCODE, ARROW_DOWN_KEYCODE, ARROW_UP_KEYCODE];
/**
  Bootstrap style [dropdown menus](http://getbootstrap.com/components/#dropdowns), consisting
  of a toggle element, and the dropdown menu itself.

  ### Usage

  Use this component together with the yielded contextual components:
  * [Components.DropdownToggle](Components.DropdownToggle.html)
  * [Components.DropdownMenu](Components.DropdownMenu.html)
    * [Components.DropdownMenuItem](Components.DropdownMenuItem.html)
    * [Components.DropdownMenuDivider](Components.DropdownMenuDivider.html)
    * [Components.DropdownMenuLinkTo](Components.DropdownMenuLinkTo.html)

  Furthermore references to the following actions are yielded:

  * `toggleDropdown`
  * `openDropdown`
  * `closeDropdown`

  ```hbs
  <BsDropdown as |dd|>
    <dd.toggle>Dropdown <span class="caret"></span></dd.toggle>
    <dd.menu as |ddm|>
      <ddm.item>
        <ddm.linkTo @route="index">Something</ddm.linkTo>
      </ddm.item>
      <ddm.item>
        <ddm.linkTo @route="index">Something different</ddm.linkTo>
      </ddm.item>
    </dd.menu>
  </BsDropdown>
  ```

  If you need to use dropdowns in a [nav](Components.Nav.html), use the `bs-nav.dropdown`
  contextual component rather than a standalone dropdown to ensure the correct styling
  regardless of your Bootstrap version.

  ### Toggle element

  The toggle renders a button with all the functionality of a [Components.Button](Components.Button.html)
  (see https://getbootstrap.com/docs/5.3/components/dropdowns/#single-button). It supports its `type`, `size`,
  `outline`, `active` and `block` arguments:

  ```hbs
  <BsDropdown as |dd|>
    <dd.toggle @type="primary">Dropdown <span class="caret"></span></dd.toggle>
    <dd.menu as |ddm|>
      ...
    </dd.menu>
  </BsDropdown>
  ```

  If you need an anchor element as toggle instead, set `@htmlTag="a"`:

  ```hbs
  <BsDropdown as |dd|>
    <dd.toggle @htmlTag="a">Dropdown <span class="caret"></span></dd.toggle>
    <dd.menu as |ddm|>
      ...
    </dd.menu>
  </BsDropdown>
  ```

  The anchor is styled as a button as well and supports the same arguments, matching Bootstrap's markup for dropdown
  links. Use `@type="link"` to make it look like a link.

  Within a [nav](Components.Nav.html) the toggle renders an anchor element with `nav-link` class by default.

  ### Split button dropdowns

  To have a regular button with a dropdown button as in http://getbootstrap.com/components/#btn-dropdowns-split, use a
  `Components.Button` component and the dropdown toggle:

  ```hbs
  <BsDropdown as |dd|>
    <BsButton>Dropdown</BsButton>
    <dd.toggle>Dropdown <span class="caret"></span></dd.toggle>
    <dd.menu as |ddm|>
      <ddm.item>
        <ddm.linkTo @route="index">Something</ddm.linkTo>
      </ddm.item>
      <ddm.item>
        <ddm.linkTo @route="index">Something different</ddm.linkTo>
      </ddm.item>
    </dd.menu>
  </BsDropdown>
  ```

  ### Dropup style

  Set the `direction` property to "up" to switch to a "dropup" style:

  ```hbs
  <BsDropdown @direction="up" as |dd|>
    ...
  </BsDropdown>
  ```

  ### Open, close or toggle the dropdown programmatically

  If you wanted to control when the dropdown opens and closes programmatically, the `bs-dropdown` component yields the
  `openDropdown`, `closeDropdown` and `toggleDropdown` actions which you can then pass to your own handlers. For example:

  ```hbs
  <BsDropdown @closeOnMenuClick={{false}} as |dd|>
    <BsButton>Dropdown</BsButton>
    <dd.toggle>Dropdown <span class="caret"></span></dd.toggle>
    <dd.menu as |ddm|>
      {{#each this.items as |item|}}
        <ddm.item>
          <a href {{on "click" (fn this.changeItems item dd.closeDropdown)}}>
            {{item.text}}
          </a>
        </ddm.item>
      {{/each}}
    </dd.menu>
  </BsDropdown>
  ```

  Then in your controller or component, optionally close the dropdown:

  ```js
  ...
  actions: {
    handleDropdownClicked(item, closeDropdown) {
      if(item.isTheRightOne) {
        this.chosenItems.pushObject(item);
        closeDropdown();
      } else {
        this.set('item', this.getRandomItems());
      }
    },
  }
  ```


  ### Bootstrap 3/4 Notes

  If you need to use dropdowns in a [nav](Components.Nav.html), use the `bs-nav.dropdown`
  contextual component rather than a standalone dropdown to ensure the correct styling
  regardless of your Bootstrap version.

  If you use the [dropdown divider](Components.DropdownMenuDivider), you don't have to worry
  about differences in the markup between versions.

  Be sure to use the [dropdown menu `linkTo`](Component.DropdownMenuLinkTo), for in-application
  links as dropdown menu items. This is essential for proper styling regardless of Bootstrap
  version and will also provide automatic `active` highlighting on dropdown menu items. If you
  wish to have a dropdown menu item refer to an external link, be sure to apply the `dropdown-item`
  class to the `<a>` tag for Bootstrap 4 compatibility.

  The dropdown menu will be positioned using the `popper.js` library, just as the original Bootstrap
  version does. This also allows you to set `renderInPlace=false` on the menu component to render it in a wormhole,
  which you might want to do if you experience clipping issues by an outer `overflow: hidden` element.

  *Note that only invoking the component in a template as shown above is considered part of its public API. Extending from it (subclassing) is generally not supported, and may break at any time.*

  @class Dropdown
  @namespace Components
  @extends Component
  @public
s*/
class Dropdown extends Component {
  /**
  * The tag name used for the dropdown element.
  *
  * @property htmlTag
  * @default 'div'
  * @type {string}
  * @public
  */
  get htmlTag() {
    return this.args.htmlTag ?? 'div';
  }
  /**
  * This property reflects the state of the dropdown, whether it is open or closed.
  *
  * @property isOpen
  * @default false
  * @type boolean
  * @private
  */
  static {
    g(this.prototype, "isOpen", [tracked], function () {
      return false;
    });
  }
  #isOpen = (i(this, "isOpen"), void 0);
  /**
  * By default, clicking on an open dropdown menu will close it. Set this property to false for the menu to stay open.
  *
  * @property closeOnMenuClick
  * @default true
  * @type boolean
  * @public
  */
  get closeOnMenuClick() {
    return this.args.closeOnMenuClick ?? true;
  }
  /**
  * By default, the dropdown menu will expand downwards. Other options include, 'up', 'left' and 'right'
  *
  * @property direction
  * @type string
  * @default 'down'
  * @public
  */
  get direction() {
    return this.args.direction ?? 'down';
  }
  /**
  * Indicates the dropdown is being used as a navigation item dropdown.
  *
  * @property inNav
  * @type boolean
  * @default false
  * @private
  */ /**
     * A computed property to generate the suiting class for the dropdown container, either
     *
     * - "dropdown"
     * - "dropup"
     * - "dropstart" (BS5) or "dropleft" (BS4)
     * - "dropend" (BS5) or "dropright" (BS4)
     *
     * @property containerClass
     * @type string
     * @readonly
     * @private
     */
  get containerClass() {
    if (macroCondition(getOwnConfig()?.isBS4 ?? false)) ; else {
      if (this.direction === 'left') {
        return 'dropstart';
      } else if (this.direction === 'right') {
        return 'dropend';
      }
    }
    return `drop${this.direction}`;
  }
  /**
  * @property toggleElement
  * @private
  */
  static {
    g(this.prototype, "toggleElement", [tracked], function () {
      return null;
    });
  }
  #toggleElement = (i(this, "toggleElement"), void 0);
  static {
    g(this.prototype, "menuElement", [tracked], function () {
      return null;
    });
  }
  #menuElement = (i(this, "menuElement"), void 0);
  /**
  * The DOM element of the `.dropdown-menu` element
  * @type object
  * @readonly
  * @private
  */
  /**
  * Action is called when dropdown is about to be shown
  *
  * @event onShow
  * @param {*} value
  * @public
  */ /**
     * Action is called when dropdown is about to be hidden
     * Returning `false` will block closing the dropdown
     *
     * @event onHide
     * @param {*} value
     * @public
     */
  toggleDropdown() {
    if (this.isOpen) {
      this.closeDropdown();
    } else {
      this.openDropdown();
    }
  }
  static {
    n(this.prototype, "toggleDropdown", [action]);
  }
  openDropdown() {
    this.isOpen = true;
    this.args.onShow?.();
  }
  static {
    n(this.prototype, "openDropdown", [action]);
  }
  closeDropdown() {
    if (this.args.onHide?.() === false) return;
    // When closing the dropdown immediately, any click event from dropdown items will be discarded.
    // By deferring the close action to the next render cycle, we ensure that no events get lost.
    next(this, () => {
      this.isOpen = false;
    });
  }
  /**
  * Handler for click events to close the dropdown
  *
  * @method closeOnClickHandler
  * @param e
  * @protected
  */
  static {
    n(this.prototype, "closeDropdown", [action]);
  }
  closeHandler(e) {
    let {
      target
    } = e;
    let {
      toggleElement,
      menuElement
    } = this;
    if (!this.isDestroyed && (e.type === 'keyup' && e.which === TAB_KEYCODE && menuElement && !menuElement.contains(target) || e.type === 'click' && toggleElement && !toggleElement.contains(target) && (menuElement && !menuElement.contains(target) || this.closeOnMenuClick))) {
      this.closeDropdown();
    }
  }
  static {
    n(this.prototype, "closeHandler", [action]);
  }
  handleKeyEvent(event) {
    // If not input/textarea:
    //  - And not a key in REGEXP_KEYDOWN => not a dropdown command
    // If input/textarea:
    //  - If space key => not a dropdown command
    //  - If key is other than escape
    //    - If key is not up or down => not a dropdown command
    //    - If trigger inside the menu => not a dropdown command
    if (['input', 'textarea'].includes(event.target.tagName.toLowerCase()) ? event.which === SPACE_KEYCODE || event.which !== ESCAPE_KEYCODE && (event.which !== ARROW_DOWN_KEYCODE && event.which !== ARROW_UP_KEYCODE || this.menuElement.contains(event.target)) : !SUPPORTED_KEYCODES.includes(event.which)) {
      return;
    }
    event.preventDefault();
    event.stopPropagation();
    if (!this.isOpen) {
      this.openDropdown();
      return;
    } else if (event.which === ESCAPE_KEYCODE || event.which === SPACE_KEYCODE) {
      this.closeDropdown();
      this.toggleElement.focus();
      return;
    }
    let items = [].slice.call(this.menuElement.querySelectorAll('.dropdown-item:not(.disabled):not(:disabled)'));
    if (items.length === 0) {
      return;
    }
    let index = items.indexOf(event.target);
    if (event.which === ARROW_UP_KEYCODE && index > 0) {
      // Up
      index--;
    }
    if (event.which === ARROW_DOWN_KEYCODE && index < items.length - 1) {
      // Down
      index++;
    }
    if (index < 0) {
      index = 0;
    }
    items[index].focus();
  }
  static {
    n(this.prototype, "handleKeyEvent", [action]);
  }
  registerChildElement(element, [type]) {
    assert(`Unknown child element type "${type}"`, type === 'toggle' || type === 'menu');
    assert(`Registered ${type} element must be an HTMLElement`, element instanceof HTMLElement);
    this[`${type}Element`] = element;
  }
  static {
    n(this.prototype, "registerChildElement", [action]);
  }
  unregisterChildElement(element, [type]) {
    assert(`Unknown child element type "${type}"`, type === 'toggle' || type === 'menu');
    // A child may swap its element, e.g. the toggle switching between `<button>` and `<a>`. The new element may be
    // registered before the old one is unregistered. Only clear the reference if it still points to this element.
    if (this[`${type}Element`] === element) {
      this[`${type}Element`] = null;
    }
  }
  /**
  * @property toggleComponent
  * @type {String}
  * @private
  */ /**
     * @property menuComponent
     * @type {String}
     * @private
     */
  static {
    n(this.prototype, "unregisterChildElement", [action]);
  }
  static {
    setComponentTemplate(precompileTemplate("{{!-- @glint-nocheck --}}\n{{#let (element_ this.htmlTag) as |Tag|}}\n  <Tag class=\"{{this.containerClass}}\n      {{if @inNav \"nav-item\"}}\n      {{if this.isOpen \"show\"}}\" ...attributes>\n    {{yield (hash toggle=(component (bsDefault @toggleComponent (component BsDropdownToggle)) isOpen=this.isOpen inNav=@inNav onClick=this.toggleDropdown onKeyDown=this.handleKeyEvent registerChildElement=this.registerChildElement unregisterChildElement=this.unregisterChildElement) menu=(component (bsDefault @menuComponent (component BsDropdownMenu)) isOpen=this.isOpen inNav=@inNav direction=this.direction toggleElement=this.toggleElement registerChildElement=this.registerChildElement unregisterChildElement=this.unregisterChildElement) toggleDropdown=this.toggleDropdown openDropdown=this.openDropdown closeDropdown=this.closeDropdown isOpen=this.isOpen)}}\n    {{#if this.isOpen}}\n      {{bsOnDocument \"keydown\" this.handleKeyEvent}}\n      {{bsOnDocument \"click\" this.closeHandler capture=true}}\n      {{bsOnDocument \"keyup\" this.closeHandler}}\n    {{/if}}\n\n  </Tag>\n{{/let}}", {
      strictMode: true,
      scope: () => ({
        element_,
        hash,
        bsDefault,
        BsDropdownToggle: DropdownToggle,
        BsDropdownMenu: DropdownMenu,
        bsOnDocument: BsOnDocumentHelper
      })
    }), this);
  }
}

export { Dropdown as default };
//# sourceMappingURL=bs-dropdown.js.map
