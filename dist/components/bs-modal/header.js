import bsDefault from '../../helpers/bs-default.js';
import BsModalHeaderTitle from './header/title.js';
import BsModalHeaderClose from './header/close.js';
import { hash } from '@ember/helper';
import { precompileTemplate } from '@ember/template-compilation';
import { setComponentTemplate } from '@ember/component';
import templateOnly from '@ember/component/template-only';

var ModalHeader = setComponentTemplate(precompileTemplate("{{#let (bsDefault @titleComponent (component BsModalHeaderTitle)) (component (bsDefault @closeComponent (component BsModalHeaderClose)) onClick=@onClose) as |Title Close|}}\n  <div class=\"modal-header\" ...attributes>\n    {{#if (has-block-params)}}\n      {{yield (hash title=Title close=Close)}}\n    {{else}}\n      {{#if (has-block)}}\n        {{yield (hash title=Title close=Close)}}\n      {{else}}\n        <Title>{{@title}}</Title>\n      {{/if}}\n      {{#if (bsDefault @closeButton true)}}\n        <Close />\n      {{/if}}\n    {{/if}}\n  </div>\n{{/let}}", {
  strictMode: true,
  scope: () => ({
    bsDefault,
    BsModalHeaderTitle,
    BsModalHeaderClose,
    hash
  })
}), templateOnly());

export { ModalHeader as default };
//# sourceMappingURL=header.js.map
