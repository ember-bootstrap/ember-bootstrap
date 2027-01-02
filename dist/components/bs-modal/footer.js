import bsDefault from '../../helpers/bs-default.js';
import Button from '../bs-button.js';
import { on } from '@ember/modifier';
import bsNoopHelper from '../../helpers/bs-noop.js';
import bsConditionalAttribute from '../../modifiers/bs-conditional-attribute.js';
import { precompileTemplate } from '@ember/template-compilation';
import { setComponentTemplate } from '@ember/component';
import templateOnly from '@ember/component/template-only';

var ModalFooter = setComponentTemplate(precompileTemplate("{{#let (bsDefault @buttonComponent (component BsButton)) as |Button|}}\n  <div class=\"modal-footer\" ...attributes {{on \"submit\" (bsDefault @onSubmit (bsNoop))}}>\n    {{#if (has-block)}}\n      {{yield}}\n    {{else}}\n      {{#if @submitTitle}}\n        <Button @onClick={{@onClose}}>{{bsDefault @closeTitle \"Ok\"}}</Button>\n        <Button @type={{bsDefault @submitButtonType \"primary\"}} @onClick={{@onSubmit}} {{bsConditionalAttribute \"disabled\" @submitDisabled \"disabled\"}}>\n          {{@submitTitle}}\n        </Button>\n      {{else}}\n        <Button @type=\"primary\" @onClick={{@onClose}}>{{bsDefault @closeTitle \"Ok\"}}</Button>\n      {{/if}}\n    {{/if}}\n  </div>\n{{/let}}", {
  strictMode: true,
  scope: () => ({
    bsDefault,
    BsButton: Button,
    on,
    bsNoop: bsNoopHelper,
    bsConditionalAttribute
  })
}), templateOnly());

export { ModalFooter as default };
//# sourceMappingURL=footer.js.map
