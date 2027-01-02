import { precompileTemplate } from '@ember/template-compilation';
import { setComponentTemplate } from '@ember/component';
import templateOnly from '@ember/component/template-only';

var BsFormElementLayoutInline = setComponentTemplate(precompileTemplate("{{!-- @glint-nocheck --}}\n{{#if @hasLabel}}\n  <@labelComponent />\n{{/if}}\n{{yield}}\n<@errorsComponent />\n<@helpTextComponent />", {
  strictMode: true
}), templateOnly());

export { BsFormElementLayoutInline as default };
//# sourceMappingURL=inline.js.map
