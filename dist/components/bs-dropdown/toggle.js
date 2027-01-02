import Component from '@glimmer/component';
import { action } from '@ember/object';
import { assert } from '@ember/debug';
import { on } from '@ember/modifier';
import didInsert from '@ember/render-modifiers/modifiers/did-insert';
import willDestroy from '@ember/render-modifiers/modifiers/will-destroy';
import { macroCondition, getOwnConfig } from '@embroider/macros';
import Button from '../bs-button.js';
import { sizeClassHelper } from '../../helpers/bs-size-class.js';
import { typeClassHelper } from '../../helpers/bs-type-class.js';
import { precompileTemplate } from '@ember/template-compilation';
import { setComponentTemplate } from '@ember/component';
import { n } from 'decorator-transforms/runtime-esm';

const SUPPORTED_HTML_TAGS = ['button', 'a'];
/**
 Element that triggers the parent dropdown to open.

 It renders a [Components.Button](Components.Button.html) by default, as recommended by Bootstrap. Set `@htmlTag="a"`
 to render an anchor element instead. The anchor is styled as a button as well, and supports the same `type`, `size`,
 `outline`, `active` and `block` arguments. Use `@type="link"` for an anchor, which looks like a link.

 Within a [nav](Components.Nav.html) it renders an anchor element with `nav-link` class by default.

 See [Components.Dropdown](Components.Dropdown.html) for examples.

 @class DropdownToggle
 @namespace Components
 @extends Component
 @public
 */
class DropdownToggle extends Component {
  /**
  * The HTML tag used for the toggle element. Either `"button"` or `"a"`.
  *
  * Defaults to `"a"` if used within a nav, and to `"button"` otherwise.
  *
  * Outside of a nav, the toggle is styled as a button, whether it is rendered as a `<button>` or an `<a>`. It
  * supports the `type`, `size`, `outline`, `active` and `block` arguments of
  * [Components.Button](Components.Button.html).
  *
  * @property htmlTag
  * @type {string}
  * @default 'button'
  * @public
  */
  get htmlTag() {
    const htmlTag = this.args.htmlTag ?? (this.inNav ? 'a' : 'button');
    assert(`<BsDropdown> toggle only supports ${SUPPORTED_HTML_TAGS.map(tag => `"${tag}"`).join(' and ')} as @htmlTag, got "${htmlTag}"`, SUPPORTED_HTML_TAGS.includes(htmlTag));
    return htmlTag;
  }
  get isButton() {
    return this.htmlTag === 'button';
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
  * CSS classes of the anchor element. Within a nav it is styled as nav link, otherwise as a button.
  *
  * @property anchorClass
  * @type {string}
  * @private
  */
  get anchorClass() {
    if (this.inNav) {
      return 'nav-link';
    }
    const {
      active,
      block,
      outline,
      size,
      type
    } = this.args;
    const classes = ['btn'];
    if (active) {
      classes.push('active');
    }
    if (macroCondition(getOwnConfig()?.isBS4 ?? false)) {
      if (block) {
        classes.push('btn-block');
      }
    }
    classes.push(sizeClassHelper(['btn', size], {}), typeClassHelper(['btn', type], {
      default: 'secondary',
      outline
    }));
    return classes.filter(Boolean).join(' ');
  }
  get 'aria-expanded'() {
    return this.args.isOpen ? 'true' : 'false';
  }
  /**
  * When clicking the toggle this action is called.
  *
  * @event onClick
  * @param {*} value
  * @public
  */
  handleClick(e) {
    e.preventDefault();
    this.args.onClick?.();
  }
  static {
    n(this.prototype, "handleClick", [action]);
  }
  handleKeyDown(e) {
    this.args.onKeyDown(e);
  }
  static {
    n(this.prototype, "handleKeyDown", [action]);
  }
  static {
    setComponentTemplate(precompileTemplate("{{!-- @glint-nocheck --}}\n{{#if this.isButton}}\n  <BsButton {{!-- cannot pass @block directly because that triggers reserved keyword assertion when compiling the template --}} {{!-- template-lint-disable no-capital-arguments no-args-paths --}} @block={{this.args.block}} @onClick={{@onClick}} @active={{@active}} @size={{@size}} @type={{@type}} @outline={{@outline}} aria-expanded={{this.aria-expanded}} class=\"dropdown-toggle\" ...attributes {{on \"keydown\" this.handleKeyDown}} {{didInsert @registerChildElement \"toggle\"}} {{willDestroy @unregisterChildElement \"toggle\"}}>\n    {{yield}}\n  </BsButton>\n{{else}}\n  <a href=\"#\" class=\"{{this.anchorClass}} dropdown-toggle\" aria-expanded={{this.aria-expanded}} role=\"button\" ...attributes {{on \"keydown\" this.handleKeyDown}} {{on \"click\" this.handleClick}} {{didInsert @registerChildElement \"toggle\"}} {{willDestroy @unregisterChildElement \"toggle\"}}>\n    {{yield}}\n  </a>\n{{/if}}", {
      strictMode: true,
      scope: () => ({
        BsButton: Button,
        on,
        didInsert,
        willDestroy
      })
    }), this);
  }
}

export { DropdownToggle as default };
//# sourceMappingURL=toggle.js.map
