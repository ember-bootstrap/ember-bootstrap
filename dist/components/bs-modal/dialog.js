import { action } from '@ember/object';
import { isBlank } from '@ember/utils';
import Component from '@glimmer/component';
import { next } from '@ember/runloop';
import { tracked } from '@glimmer/tracking';
import { guidFor } from '@ember/object/internals';
import { modifier } from 'ember-modifier';
import { on } from '@ember/modifier';
import style_ from 'ember-style-modifier/modifiers/style';
import { hash, concat } from '@ember/helper';
import didInsert from '@ember/render-modifiers/modifiers/did-insert';
import eq from '../../helpers/bs-eq.js';
import focusTrap from 'ember-focus-trap/modifiers/focus-trap';
import { macroCondition } from '@embroider/macros';
import { precompileTemplate } from '@ember/template-compilation';
import { setComponentTemplate } from '@ember/component';
import { g, i, n } from 'decorator-transforms/runtime-esm';

/**
 * Internal component for modal's markup and event handling. Should not be used directly.
 *
 * @class ModalDialog
 * @namespace Components
 * @extends Glimmer.Component
 * @private
 */
class ModalDialog extends Component {
  /**
  * @property id
  * @type null | HTMLElement
  */
  _element = null;
  trackMainNode = modifier(mainNode => {
    this._element = mainNode;
  });
  /**
  * Name of the size class
  *
  * @property sizeClass
  * @type string
  * @readOnly
  * @private
  */
  get sizeClass() {
    const size = this.args.size;
    return isBlank(size) ? null : `modal-${size}`;
  }
  /**
  * The id of the `.modal-title` element
  *
  * @property titleId
  * @type string
  * @default null
  * @private
  */
  static {
    g(this.prototype, "titleId", [tracked], function () {
      return null;
    });
  }
  #titleId = (i(this, "titleId"), void 0);
  /**
  * Gets or sets the id of the title element for aria accessibility tags
  *
  * @method getSetTitleID
  * @private
  */
  getOrSetTitleId(modalNode) {
    // Title element may be set by user, so we have to try and find it to set the id
    let nodeId = null;
    if (modalNode) {
      const titleNode = modalNode.querySelector('.modal-title');
      if (titleNode) {
        //Get title id of .modal-title
        nodeId = titleNode.id;
        if (!nodeId) {
          //no title id so we set one
          nodeId = `${guidFor(this)}-title`;
          titleNode.id = nodeId;
        }
      }
    }
    this.titleId = nodeId;
  }
  static {
    n(this.prototype, "getOrSetTitleId", [action]);
  }
  setInitialFocus(element) {
    const autofocus = element && element.querySelector('[autofocus]');
    if (autofocus instanceof HTMLElement) {
      next(() => autofocus.focus());
    }
  }
  /**
  * If true clicking on the backdrop will be ignored and will not close modal.
  *
  * @property ignoreBackdropClick
  * @type boolean
  * @default false
  * @private
  */
  static {
    n(this.prototype, "setInitialFocus", [action]);
  }
  ignoreBackdropClick = false;
  /**
  * The target DOM element of mouse down event.
  *
  * @property mouseDownElement
  * @type object
  * @default null
  * @private
  */
  mouseDownElement = null;
  /**
  * @event onClose
  * @public
  */
  handleKeyDown(e) {
    const code = e.keyCode || e.which;
    if (code === 27 && this.args.keyboard) {
      this.args.onClose?.();
    }
  }
  static {
    n(this.prototype, "handleKeyDown", [action]);
  }
  handleClick(e) {
    if (this.ignoreBackdropClick) {
      this.ignoreBackdropClick = false;
      return;
    }
    if (e.target !== this._element || !this.args.backdropClose) {
      return;
    }
    this.args.onClose?.();
  }
  static {
    n(this.prototype, "handleClick", [action]);
  }
  handleMouseDown(e) {
    this.mouseDownElement = e.target;
  }
  static {
    n(this.prototype, "handleMouseDown", [action]);
  }
  handleMouseUp(e) {
    if (this.mouseDownElement !== this._element && e.target === this._element) {
      this.ignoreBackdropClick = true;
    }
  }
  static {
    n(this.prototype, "handleMouseUp", [action]);
  }
  static {
    setComponentTemplate(precompileTemplate("<div role=\"dialog\" tabindex=\"-1\" aria-labelledby={{this.titleId}} class=\"modal\n    {{if @fade \"fade\"}}\n    {{if @showModal \"show\"}}\n    {{if @inDom \"d-block\"}}\" ...attributes {{on \"keydown\" this.handleKeyDown}} {{on \"mousedown\" this.handleMouseDown}} {{on \"mouseup\" this.handleMouseUp}} {{on \"click\" this.handleClick}} {{style_ paddingLeft=(concat @paddingLeft \"px\") paddingRight=(concat @paddingRight \"px\") display=(if @inDom \"block\" \"\")}} {{this.trackMainNode}} {{didInsert this.getOrSetTitleId}} {{didInsert this.setInitialFocus}}>\n  <div {{!-- template-lint-disable simple-unless --}} class=\"modal-dialog\n      {{this.sizeClass}}\n      {{if @centered \"modal-dialog-centered\"}}\n      {{if @scrollable \"modal-dialog-scrollable\"}}\n      {{unless (macroCondition (macroGetOwnConfig \"isBS4\")) (if @fullscreen (if (bsEq @fullscreen true) \"modal-fullscreen\" (concat \"modal-fullscreen-\" @fullscreen \"-down\")))}}\n      \" role=\"document\">\n    <div class=\"modal-content\" tabindex=\"-1\" {{focusTrap shouldSelfFocus=true focusTrapOptions=(hash clickOutsideDeactivates=@backdropClose fallbackFocus=\".modal\" escapeDeactivates=@keyboard)}}>\n      {{yield}}\n    </div>\n  </div>\n</div>", {
      strictMode: true,
      scope: () => ({
        on,
        style_,
        concat,
        didInsert,
        macroCondition,
        bsEq: eq,
        focusTrap,
        hash
      })
    }), this);
  }
}

export { ModalDialog as default };
//# sourceMappingURL=dialog.js.map
