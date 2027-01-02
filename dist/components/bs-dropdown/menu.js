import { action } from '@ember/object';
import Component from '@glimmer/component';
import { getDestinationElement } from '../../utils/dom.js';
import { macroCondition, getOwnConfig } from '@embroider/macros';
import { modifier } from 'ember-modifier';
import popperTooltip from 'ember-popper-modifier/modifiers/popper-tooltip';
import didInsert from '@ember/render-modifiers/modifiers/did-insert';
import willDestroy from '@ember/render-modifiers/modifiers/will-destroy';
import { hash } from '@ember/helper';
import bsDefault from '../../helpers/bs-default.js';
import BsDropdownMenuItem from './menu/item.js';
import LinkComponent from '../bs-link-to.js';
import BsDropdownMenuDivider from './menu/divider.js';
import { precompileTemplate } from '@ember/template-compilation';
import { setComponentTemplate } from '@ember/component';
import { n } from 'decorator-transforms/runtime-esm';

class DropdownMenu extends Component {
  /**
  * @property _element
  * @type null | HTMLElement
  * @private
  */
  menuElement = null;
  trackMenuElement = modifier(menuElement => {
    this.menuElement = menuElement;
  });
  /**
  * Alignment of the menu, either "left" or "right"
  *
  * @property align
  * @type string
  * @default left
  * @public
  */
  get align() {
    return this.args.align ?? 'left';
  }
  /**
  * @property direction
  * @default 'down'
  * @type string
  * @private
  */
  get direction() {
    return this.args.direction ?? 'down';
  }
  /**
  * By default, the menu is rendered in the same place as the dropdown. If you experience clipping
  * issues, you can set this to false to render the menu in a wormhole at the top of the DOM.
  *
  * @property renderInPlace
  * @type boolean
  * @default true
  * @public
  */
  get renderInPlace() {
    return this.args.renderInPlace ?? true;
  }
  /**
  * @property inNav
  * @type {boolean}
  * @private
  */
  get inNav() {
    return this.args.inNav ?? false;
  }
  /**
  * @property _renderInPlace
  * @type boolean
  * @private
  */
  get _renderInPlace() {
    return this.renderInPlace || !this.destinationElement;
  }
  /**
  * The wormhole destinationElement
  *
  * @property destinationElement
  * @type object
  * @readonly
  * @private
  */
  get destinationElement() {
    return getDestinationElement(this);
  }
  get alignClass() {
    if (this.align === 'right') {
      const alignClass = macroCondition(getOwnConfig()?.isBS4 ?? false) ? 'right' : 'end';
      return `dropdown-menu-${alignClass}`;
    }
    return undefined;
  }
  flip = true;
  get popperPlacement() {
    let placement = 'bottom-start';
    let {
      direction,
      align
    } = this;
    if (direction === 'up') {
      placement = 'top-start';
      if (align === 'right') {
        placement = 'top-end';
      }
    } else if (direction === 'left') {
      placement = 'left-start';
    } else if (direction === 'right') {
      placement = 'right-start';
    } else if (align === 'right') {
      placement = 'bottom-end';
    }
    return placement;
  }
  setFocus() {
    // when the dropdown menu is rendered in place, focus can stay on the toggle element
    if (this._renderInPlace) {
      return;
    }
    if (this.menuElement) {
      this.menuElement.focus();
    }
  }
  static {
    n(this.prototype, "setFocus", [action]);
  }
  get popperOptions() {
    return {
      placement: this.popperPlacement,
      onFirstUpdate: () => this.setFocus(),
      modifiers: [{
        name: 'flip',
        enabled: this.flip
      }, {
        name: 'applyStyles',
        enabled: !this.inNav
      }]
    };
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
        * @property dividerComponent
        * @type {String}
        * @private
        */
  static {
    setComponentTemplate(precompileTemplate("{{!-- @glint-nocheck --}}\n{{#if @isOpen}}\n  {{#if this._renderInPlace}}\n    <div data-bs-popper class=\"dropdown-menu {{this.alignClass}} show\" tabindex=\"-1\" ...attributes {{popperTooltip @toggleElement this.popperOptions}} {{didInsert @registerChildElement \"menu\"}} {{willDestroy @unregisterChildElement \"menu\"}} {{this.trackMenuElement}}>\n      {{yield (hash item=(bsDefault @itemComponent (component BsDropdownMenuItem)) linkTo=(bsDefault @linkToComponent (component BsLinkTo attrClassInternal=\"dropdown-item\")) divider=(bsDefault @dividerComponent (component BsDropdownMenuDivider)))}}\n    </div>\n  {{else}}\n    {{#in-element this.destinationElement insertBefore=null}}\n      <div data-bs-popper class=\"dropdown-menu {{this.alignClass}} show\" tabindex=\"-1\" ...attributes {{popperTooltip @toggleElement this.popperOptions}} {{didInsert @registerChildElement \"menu\"}} {{willDestroy @unregisterChildElement \"menu\"}} {{this.trackMenuElement}}>\n        {{yield (hash item=(bsDefault @itemComponent (component BsDropdownMenuItem)) linkTo=(bsDefault @linkToComponent (component BsLinkTo attrClassInternal=\"dropdown-item\")) divider=(bsDefault @dividerComponent (component BsDropdownMenuDivider)))}}\n      </div>\n    {{/in-element}}\n  {{/if}}\n{{/if}}", {
      strictMode: true,
      scope: () => ({
        popperTooltip,
        didInsert,
        willDestroy,
        hash,
        bsDefault,
        BsDropdownMenuItem,
        BsLinkTo: LinkComponent,
        BsDropdownMenuDivider
      })
    }), this);
  }
}

export { DropdownMenu as default };
//# sourceMappingURL=menu.js.map
