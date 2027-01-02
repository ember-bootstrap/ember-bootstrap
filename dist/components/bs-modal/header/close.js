import { on } from '@ember/modifier';
import bsDefault from '../../../helpers/bs-default.js';
import bsNoopHelper from '../../../helpers/bs-noop.js';
import { macroCondition } from '@embroider/macros';
import { precompileTemplate } from '@ember/template-compilation';
import { setComponentTemplate } from '@ember/component';
import templateOnly from '@ember/component/template-only';

var BsModalHeaderClose = setComponentTemplate(precompileTemplate("<button type=\"button\" aria-label=\"Close\" class={{if (macroCondition (macroGetOwnConfig \"isBS4\")) \"close\" \"btn-close\"}} ...attributes {{on \"click\" (bsDefault @onClick (bsNoop))}}>\n  {{#if (macroCondition (macroGetOwnConfig \"isBS4\"))}}<span aria-hidden=\"true\">&times;</span>{{/if}}\n</button>", {
  strictMode: true,
  scope: () => ({
    macroCondition,
    on,
    bsDefault,
    bsNoop: bsNoopHelper
  })
}), templateOnly());

export { BsModalHeaderClose as default };
//# sourceMappingURL=close.js.map
