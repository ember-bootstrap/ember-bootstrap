import Modal from './bs-modal.js';
import { hash } from '@ember/helper';
import { precompileTemplate } from '@ember/template-compilation';
import { setComponentTemplate } from '@ember/component';
import templateOnly from '@ember/component/template-only';

var bsModalSimple = setComponentTemplate(precompileTemplate("{{!-- @glint-nocheck --}}\n<BsModal @open={{@open}} @fade={{@fade}} @backdrop={{@backdrop}} @keyboard={{@keyboard}} @position={{@position}} @scrollable={{@scrollable}} @size={{@size}} @backdropClose={{@backdropClose}} @renderInPlace={{@renderInPlace}} @transitionDuration={{@transitionDuration}} @backdropTransitionDuration={{@backdropTransitionDuration}} @onSubmit={{@onSubmit}} @onHide={{@onHide}} @onHidden={{@onHidden}} @onShow={{@onShow}} @onShown={{@onShown}} ...attributes as |modal|>\n  <modal.header @title={{@title}} @closeButton={{@closeButton}} />\n  <modal.body>\n    {{yield (hash close=modal.close submit=modal.submit)}}\n  </modal.body>\n  <modal.footer @closeTitle={{@closeTitle}} @submitTitle={{@submitTitle}} @submitButtonType={{@submitButtonType}} />\n</BsModal>", {
  strictMode: true,
  scope: () => ({
    BsModal: Modal,
    hash
  })
}), templateOnly());

export { bsModalSimple as default };
//# sourceMappingURL=bs-modal-simple.js.map
