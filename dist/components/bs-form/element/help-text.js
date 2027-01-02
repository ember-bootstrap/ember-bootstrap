import { precompileTemplate } from '@ember/template-compilation';
import { setComponentTemplate } from '@ember/component';
import templateOnly from '@ember/component/template-only';

var BsFormElementHelpText = setComponentTemplate(precompileTemplate("{{!-- @glint-nocheck --}}\n<div id={{@id}} class=\"form-text\" ...attributes>\n  {{@text}}\n</div>", {
  strictMode: true
}), templateOnly());

export { BsFormElementHelpText as default };
//# sourceMappingURL=help-text.js.map
