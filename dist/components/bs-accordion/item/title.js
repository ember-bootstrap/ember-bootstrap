import { action } from '@ember/object';
import Component from '@glimmer/component';
import { on } from '@ember/modifier';
import { macroCondition } from '@embroider/macros';
import { precompileTemplate } from '@ember/template-compilation';
import { setComponentTemplate } from '@ember/component';
import { n } from 'decorator-transforms/runtime-esm';

/**
 Component for an accordion item title.

 See [Components.Accordion](Components.Accordion.html) for examples.

 @class AccordionItemTitle
 @namespace Components
 @extends Glimmer.Component
 @public
 */
class AccordionItemTitle extends Component {
  /**
  * @property collapsed
  * @type boolean
  * @public
  */ /**
     * @property disabled
     * @type boolean
     * @private
     */ /**
        * @event onClick
        * @public
        */
  handleClick(e) {
    e.preventDefault();
    if (!this.args.disabled) {
      this.args.onClick?.();
    }
  }
  static {
    n(this.prototype, "handleClick", [action]);
  }
  static {
    setComponentTemplate(precompileTemplate("{{!-- template-lint-disable no-nested-interactive --}}\n{{!-- @todo fix this, see https://github.com/kaliber5/ember-bootstrap/issues/999 --}}\n{{#if (macroCondition (macroGetOwnConfig \"isBS4\"))}}\n  <div class=\"card-header\">\n    <h2 class=\"mb-0\" ...attributes>\n      <button class=\"btn btn-link\n          {{if @disabled \"disabled\"}}\n          {{if @collapsed \"collapsed\" \"expanded\"}}\" type=\"button\" disabled={{@disabled}} aria-controls={{@controls}} aria-expanded={{if @collapsed \"false\" \"true\"}} {{on \"click\" this.handleClick}}>\n        {{yield}}\n      </button>\n    </h2>\n  </div>\n{{else}}\n  <h2 class=\"accordion-header\" ...attributes>\n    <button class=\"accordion-button\n        {{if @disabled \"disabled\"}}\n        {{if @collapsed \"collapsed\"}}\" type=\"button\" disabled={{@disabled}} aria-controls={{@controls}} aria-expanded={{if @collapsed \"false\" \"true\"}} {{on \"click\" this.handleClick}}>\n      {{yield}}\n    </button>\n  </h2>\n{{/if}}", {
      strictMode: true,
      scope: () => ({
        macroCondition,
        on
      })
    }), this);
  }
}

export { AccordionItemTitle as default };
//# sourceMappingURL=title.js.map
