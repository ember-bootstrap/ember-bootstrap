import Component from '@glimmer/component';
import { action } from '@ember/object';
import { assert } from '@ember/debug';
import { on } from '@ember/modifier';
import didInsert from '@ember/render-modifiers/modifiers/did-insert';
import willDestroy from '@ember/render-modifiers/modifiers/will-destroy';
import BsButton from '../bs-button.gts';

const SUPPORTED_HTML_TAGS = ['button', 'a'];

/**
 Element that triggers the parent dropdown to open.

 It renders a [Components.Button](Components.Button.html) by default, as recommended by Bootstrap. Set `@htmlTag="a"`
 to render an anchor element instead. Within a [nav](Components.Nav.html) it renders an anchor element with
 `nav-link` class by default.

 See [Components.Dropdown](Components.Dropdown.html) for examples.

 @class DropdownToggle
 @namespace Components
 @extends Component
 @public
 */
export default class DropdownToggle extends Component {
  /**
   * The HTML tag used for the toggle element. Either `"button"` or `"a"`.
   *
   * Defaults to `"a"` if used within a nav, and to `"button"` otherwise.
   *
   * If rendered as a button, the toggle supports the `type`, `size`, `outline`, `active` and `block` arguments
   * of [Components.Button](Components.Button.html).
   *
   * @property htmlTag
   * @type {string}
   * @default 'button'
   * @public
   */
  get htmlTag() {
    const htmlTag = this.args.htmlTag ?? (this.inNav ? 'a' : 'button');

    assert(
      `<BsDropdown> toggle only supports ${SUPPORTED_HTML_TAGS.map((tag) => `"${tag}"`).join(' and ')} as @htmlTag, got "${htmlTag}"`,
      SUPPORTED_HTML_TAGS.includes(htmlTag),
    );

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

  @action
  handleClick(e) {
    e.preventDefault();
    this.args.onClick?.();
  }

  @action
  handleKeyDown(e) {
    this.args.onKeyDown(e);
  }

  <template>
    {{! @glint-nocheck }}
    {{#if this.isButton}}
      <BsButton
        {{! cannot pass @block directly because that triggers reserved keyword assertion when compiling the template }}
        {{! template-lint-disable no-capital-arguments no-args-paths }}
        @block={{this.args.block}}
        @onClick={{@onClick}}
        @active={{@active}}
        @size={{@size}}
        @type={{@type}}
        @outline={{@outline}}
        aria-expanded={{this.aria-expanded}}
        class='dropdown-toggle'
        ...attributes
        {{on 'keydown' this.handleKeyDown}}
        {{didInsert @registerChildElement 'toggle'}}
        {{willDestroy @unregisterChildElement 'toggle'}}
      >
        {{yield}}
      </BsButton>
    {{else}}
      <a
        href='#'
        class='dropdown-toggle {{if this.inNav "nav-link"}}'
        aria-expanded={{this.aria-expanded}}
        role='button'
        ...attributes
        {{on 'keydown' this.handleKeyDown}}
        {{on 'click' this.handleClick}}
        {{didInsert @registerChildElement 'toggle'}}
        {{willDestroy @unregisterChildElement 'toggle'}}
      >
        {{yield}}
      </a>
    {{/if}}
  </template>
}
