import templateOnly from '@ember/component/template-only';
import { macroCondition } from '@embroider/macros';
import Collapse from '../../bs-collapse.js';
import { precompileTemplate } from '@ember/template-compilation';
import { setComponentTemplate } from '@ember/component';

var AccordionItemBody = setComponentTemplate(precompileTemplate("<BsCollapse @collapsed={{@collapsed}} class=\"accordion-collapse\" id={{@collapsableId}} aria-describedby={{@describedby}}>\n  <div class=\"{{if (macroCondition (macroGetOwnConfig \"isBS4\")) \"card-body\" \"accordion-body\"}}\">\n    {{yield}}\n  </div>\n</BsCollapse>", {
  strictMode: true,
  scope: () => ({
    BsCollapse: Collapse,
    macroCondition
  })
}), templateOnly());

export { AccordionItemBody as default };
//# sourceMappingURL=body.js.map
