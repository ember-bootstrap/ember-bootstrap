import { precompileTemplate } from '@ember/template-compilation';
import { setComponentTemplate } from '@ember/component';
import templateOnly from '@ember/component/template-only';

var ModalBody = setComponentTemplate(precompileTemplate("<div class=\"modal-body\" ...attributes>\n  {{yield}}\n</div>", {
  strictMode: true
}), templateOnly());

export { ModalBody as default };
//# sourceMappingURL=body.js.map
