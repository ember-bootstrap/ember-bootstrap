import { action } from '@ember/object';
import { assert } from '@ember/debug';
import Component from '@glimmer/component';
import { schedule, next } from '@ember/runloop';
import { service } from '@ember/service';
import waitForTransitionEnd from '../utils/transition-end.js';
import { getDestinationElement } from '../utils/dom.js';
import arg$1 from '../utils/decorators/uses-transition.js';
import isFastBoot from '../utils/is-fastboot.js';
import arg from '../utils/decorators/arg.js';
import { tracked, cached } from '@glimmer/tracking';
import ModalHeader from './bs-modal/header.js';
import ModalDialog from './bs-modal/dialog.js';
import ModalBody from './bs-modal/body.js';
import ModalFooter from './bs-modal/footer.js';
import { modifier } from 'ember-modifier';
import didInsertHelper from 'ember-render-helpers/helpers/did-insert-helper';
import didUpdateHelper from 'ember-render-helpers/helpers/did-update-helper';
import BsOnWindowHelper from '../helpers/bs-on-window.js';
import eq from '../helpers/bs-eq.js';
import { hash } from '@ember/helper';
import { precompileTemplate } from '@ember/template-compilation';
import { setComponentTemplate } from '@ember/component';
import { g, i, n } from 'decorator-transforms/runtime-esm';

function nextRunloop() {
  return new Promise(resolve => next(resolve, undefined));
}
function afterRender() {
  return new Promise(resolve => schedule('afterRender', resolve, undefined));
}
/**
  Component for creating [Bootstrap modals](http://getbootstrap.com/javascript/#modals) with custom markup.

  ### Usage

  ```hbs
  <BsModal @onSubmit={{this.submit}} as |modal|>
    <modal.header>
      <h4 class="modal-title"><i class="glyphicon glyphicon-alert"></i> Alert</h4>
    </modal.header>
    <modal.body>
      Are you absolutely sure you want to do that???
    </modal.body>
    <modal.footer as |footer|>
      <BsButton @onClick={{modal.close}} @type="danger">Oh no, forget it!</BsButton>
      <BsButton @onClick={{modal.submit}} @type="success">Yeah!</BsButton>
    </modal.footer>
  </BsModal>
  ```

  The component yields references to the following contextual components, that you can use to further customize the output:

  * [modal.body](Components.ModalBody.html)
  * [modal.header](Components.ModalHeader.html)
  * [modal.footer](Components.ModalFooter.html)

  Furthermore references to the following actions are yielded:

  * `close`: triggers the `onHide` action and closes the modal
  * `submit`: triggers the `onSubmit` action (or the submit event on a form if present in the body element)

  ### Further reading

  See the documentation of the [bs-modal-simple](Components.ModalSimple.html) component for further examples.

  *Note that only invoking the component in a template as shown above is considered part of its public API. Extending from it (subclassing) is generally not supported, and may break at any time.*

  @class Modal
  @namespace Components
  @extends Glimmer.Component
  @public
*/
class Modal extends Component {
  static {
    g(this.prototype, "document", [service('-document')]);
  }
  #document = (i(this, "document"), void 0);
  /**
  * @property _isOpen
  * @private
  */
  _isOpen = false;
  /**
  * Set to false to disable fade animations.
  *
  * @property fade
  * @type boolean
  * @default true
  * @public
  */
  get _fade() {
    const isFB = isFastBoot(this);
    return this.args.fade === undefined ? !isFB : this.args.fade;
  }
  /**
  * Visibility of the modal. Toggle to show/hide with CSS transitions.
  *
  * When the modal is closed by user interaction this property will not update by using two-way bindings in order
  * to follow DDAU best practices. If you want to react to such changes, subscribe to the `onHide` action
  *
  * @property open
  * @type boolean
  * @default true
  * @public
  */
  static {
    g(this.prototype, "open", [arg], function () {
      return true;
    });
  }
  #open = (i(this, "open"), void 0);
  static {
    g(this.prototype, "showModal", [tracked], function () {
      return this.open && (!this._fade || isFastBoot(this));
    });
  }
  #showModal = (i(this, "showModal"), void 0);
  /**
  * Used to apply Bootstrap's visibility classes.
  *
  * @property showModal
  * @type boolean
  * @default false
  * @private
  */
  static {
    g(this.prototype, "inDom", [tracked], function () {
      return this.open;
    });
  }
  #inDom = (i(this, "inDom"), void 0);
  /**
  * Render modal markup?
  *
  * @property inDom
  * @type boolean
  * @default false
  * @private
  */
  static {
    g(this.prototype, "paddingLeft", [tracked]);
  }
  #paddingLeft = (i(this, "paddingLeft"), void 0);
  /**
  * @property paddingLeft
  * @type number|undefined
  * @private
  */
  static {
    g(this.prototype, "paddingRight", [tracked]);
  }
  #paddingRight = (i(this, "paddingRight"), void 0);
  /**
  * @property paddingRight
  * @type number|undefined
  * @private
  */
  static {
    g(this.prototype, "backdrop", [arg], function () {
      return true;
    });
  }
  #backdrop = (i(this, "backdrop"), void 0);
  /**
  * Use a semi-transparent modal background to hide the rest of the page.
  *
  * @property backdrop
  * @type boolean
  * @default true
  * @public
  */
  static {
    g(this.prototype, "shouldShowBackdrop", [tracked], function () {
      return this.open && this.backdrop;
    });
  }
  #shouldShowBackdrop = (i(this, "shouldShowBackdrop"), void 0);
  /**
  * @property shouldShowBackdrop
  * @type boolean
  * @private
  */
  static {
    g(this.prototype, "keyboard", [arg], function () {
      return true;
    });
  }
  #keyboard = (i(this, "keyboard"), void 0);
  /**
  * Closes the modal when escape key is pressed.
  *
  * @property keyboard
  * @type boolean
  * @default true
  * @public
  */
  static {
    g(this.prototype, "position", [arg], function () {
      return 'top';
    });
  }
  #position = (i(this, "position"), void 0);
  /**
  * Vertical position, either 'top' (default) or 'center'
  * 'center' will apply the `modal-dialog-centered` class
  *
  * @property position
  * @type {string}
  * @default 'top'
  * @public
  */
  static {
    g(this.prototype, "scrollable", [arg], function () {
      return false;
    });
  }
  #scrollable = (i(this, "scrollable"), void 0);
  /**
  * [BS4 only!] Allows scrolling within the modal body
  * 'true' will apply the `modal-dialog-scrollable` class
  *
  * @property scrollable
  * @type boolean
  * @default false
  * @public
  */
  static {
    g(this.prototype, "backdropClose", [arg], function () {
      return true;
    });
  }
  #backdropClose = (i(this, "backdropClose"), void 0);
  /**
  *  [BS5 only!] Allows adding fullscreen mode for modals. It will
  *  apply the `modal-fullscreen` class when using `true` and
  *  `modal-fullscreen-[x]-down` class when using BS breakpoints
  *   ([x] = `sm`, `md`, `lg`, `xl`, `xxl`).
  *
  * Also see the [Bootstrap docs](https://getbootstrap.com/docs/5.1/components/modal/#fullscreen-modal)
  *
  * @property fullscreen
  * @type {(Boolean|String)}
  * @default false
  * @public
  */
  /**
  * @property dialogComponent
  * @type {String}
  * @private
  */
  /**
  * @property headerComponent
  * @type {String}
  * @private
  */
  /**
  * @property bodyComponent
  * @type {String}
  * @private
  */
  /**
  * @property footerComponent
  * @type {String}
  * @private
  */
  /**
  * Property for size styling, set to null (default), 'lg' or 'sm'
  *
  * Also see the [Bootstrap docs](http://getbootstrap.com/javascript/#modals-sizes)
  *
  * @property size
  * @type String
  * @public
  */
  /**
  * If true clicking on the backdrop will close the modal.
  *
  * @property backdropClose
  * @type boolean
  * @default true
  * @public
  */
  static {
    g(this.prototype, "renderInPlace", [arg], function () {
      return false;
    });
  }
  #renderInPlace = (i(this, "renderInPlace"), void 0);
  /**
  * If true component will render in place, rather than be wormholed.
  *
  * @property renderInPlace
  * @type boolean
  * @default false
  * @public
  */
  /**
  * @property _renderInPlace
  * @type boolean
  * @private
  */
  get _renderInPlace() {
    return this.renderInPlace || !this.destinationElement;
  }
  /**
  * The duration of the fade transition
  *
  * @property transitionDuration
  * @type number
  * @default 300
  * @public
  */
  static {
    g(this.prototype, "transitionDuration", [arg], function () {
      return 300;
    });
  }
  #transitionDuration = (i(this, "transitionDuration"), void 0);
  static {
    g(this.prototype, "backdropTransitionDuration", [arg], function () {
      return 150;
    });
  }
  #backdropTransitionDuration = (i(this, "backdropTransitionDuration"), void 0);
  /**
  * The duration of the backdrop fade transition
  *
  * @property backdropTransitionDuration
  * @type number
  * @default 150
  * @public
  */
  static {
    g(this.prototype, "usesTransition", [arg$1('fade')]);
  }
  #usesTransition = (i(this, "usesTransition"), void 0);
  /**
  * Use CSS transitions?
  *
  * @property usesTransition
  * @type boolean
  * @readonly
  * @private
  */
  destinationElement = getDestinationElement(this);
  /**
  * The DOM element of the `.modal` element.
  *
  * @property modalElement
  * @type HTMLElement
  * @readonly
  * @private
  */
  trackModalElement = modifier(modalElement => {
    this.modalElement = modalElement;
  });
  /**
  * The DOM element of the backdrop element.
  *
  * @property backdropElement
  * @type HTMLElement
  * @readonly
  * @private
  */
  trackBackdropElement = modifier(backdropElement => {
    this.backdropElement = backdropElement;
  });
  /**
  * The action to be sent when the modal footer's submit button (if present) is pressed.
  * Note that if your modal body contains a form (e.g. [Components.Form](Components.Form.html)) this action will
  * not be triggered. Instead, a submit event will be triggered on the form itself. See the class description for an
  * example.
  *
  * @property onSubmit
  * @type function
  * @public
  */ /**
     * The action to be sent when the modal is closing.
     * This will be triggered by pressing the modal header's close button (x button) or the modal footer's close button.
     * Note that this will happen before the modal is hidden from the DOM, as the fade transitions will still need some
     * time to finish. Use the `onHidden` if you need the modal to be hidden when the action triggers.
     *
     * You can return false to prevent closing the modal automatically, and do that in your action by
     * setting `open` to false.
     *
     * @property onHide
     * @type function
     * @public
     */ /**
        * The action to be sent after the modal has been completely hidden (including the CSS transition).
        *
        * @property onHidden
        * @type function
        * @default null
        * @public
        */ /**
           * The action to be sent when the modal is opening.
           * This will be triggered immediately after the modal is shown (so it's safe to access the DOM for
           * size calculations and the like). This means that if fade=true, it will be shown in between the
           * backdrop animation and the fade animation.
           *
           * @property onShow
           * @type function
           * @default null
           * @public
           */ /**
              * The action to be sent after the modal has been completely shown (including the CSS transition).
              *
              * @property onShown
              * @type function
              * @public
              */ /**
                 * @private
                 */
  bodyIsOverflowing = false;
  /**
  * @private
  */
  _originalBodyPad = '';
  close() {
    if (this.args.onHide?.() !== false) {
      this.hide();
    }
  }
  static {
    n(this.prototype, "close", [action]);
  }
  doSubmit() {
    const forms = this.modalElement.querySelectorAll('.modal-body form');
    if (forms.length > 0) {
      // trigger submit event on body forms
      const event = document.createEvent('Events');
      event.initEvent('submit', true, true);
      Array.prototype.slice.call(forms).forEach(form => form.dispatchEvent(event));
    } else {
      // if we have no form, we send a submit action
      this.args.onSubmit?.();
    }
  }
  /**
  * Show the modal
  *
  * @method show
  * @private
  */
  static {
    n(this.prototype, "doSubmit", [action]);
  }
  async show() {
    if (this._isOpen) {
      return;
    }
    this._isOpen = true;
    this.addBodyClass();
    this.inDom = true;
    await this.showBackdrop();
    if (this.isDestroyed) {
      return;
    }
    if (!isFastBoot(this)) {
      this.checkScrollbar();
      this.setScrollbar();
    }
    await afterRender();
    const {
      modalElement
    } = this;
    if (!modalElement) {
      return;
    }
    if (!isFastBoot(this)) {
      modalElement.scrollTop = 0;
      this.adjustDialog();
    }
    this.showModal = true;
    this.args.onShow?.();
    if (this.usesTransition) {
      await waitForTransitionEnd(modalElement, this.transitionDuration);
    } else {
      // the focus trap moves the initial focus in a timeout
      await nextRunloop();
      // hide() does not wait, so the modal may already be hidden again
      if (!this._isOpen) {
        return;
      }
    }
    this.args.onShown?.();
  }
  /**
  * Hide the modal
  *
  * @method hide
  * @private
  */
  async hide() {
    if (!this._isOpen) {
      return;
    }
    this._isOpen = false;
    this.showModal = false;
    if (this.usesTransition) {
      await waitForTransitionEnd(this.modalElement, this.transitionDuration);
    }
    await this.hideModal();
  }
  /**
  * Clean up after modal is hidden and call onHidden
  *
  * @method hideModal
  * @private
  */
  async hideModal() {
    if (this.isDestroyed) {
      return;
    }
    await this.hideBackdrop();
    this.removeBodyClass();
    if (!isFastBoot(this)) {
      this.resetAdjustments();
      this.resetScrollbar();
    }
    this.inDom = false;
    this.args.onHidden?.();
  }
  /**
  * Show the backdrop
  *
  * @method showBackdrop
  * @async
  * @private
  */
  async showBackdrop() {
    if (!this.backdrop) {
      return;
    }
    this.shouldShowBackdrop = true;
    if (!this.usesTransition) {
      return;
    }
    await nextRunloop();
    const {
      backdropElement
    } = this;
    assert('Backdrop element should be in DOM', backdropElement);
    await waitForTransitionEnd(backdropElement, this.backdropTransitionDuration);
  }
  /**
  * Hide the backdrop
  *
  * @method hideBackdrop
  * @async
  * @private
  */
  async hideBackdrop() {
    if (!this.backdrop) {
      return;
    }
    if (this.usesTransition) {
      const {
        backdropElement
      } = this;
      assert('Backdrop element should be in DOM', backdropElement);
      await waitForTransitionEnd(backdropElement, this.backdropTransitionDuration);
    }
    if (this.isDestroyed) {
      return;
    }
    this.shouldShowBackdrop = false;
  }
  /**
  * @method adjustDialog
  * @private
  */
  adjustDialog() {
    const modalIsOverflowing = this.modalElement.scrollHeight > document.documentElement.clientHeight;
    this.paddingLeft = !this.bodyIsOverflowing && modalIsOverflowing ? this.scrollbarWidth : undefined;
    this.paddingRight = this.bodyIsOverflowing && !modalIsOverflowing ? this.scrollbarWidth : undefined;
  }
  /**
  * @method resetAdjustments
  * @private
  */
  static {
    n(this.prototype, "adjustDialog", [action]);
  }
  resetAdjustments() {
    this.paddingLeft = undefined;
    this.paddingRight = undefined;
  }
  /**
  * @method checkScrollbar
  * @private
  */
  checkScrollbar() {
    const fullWindowWidth = window.innerWidth;
    this.bodyIsOverflowing = document.body.clientWidth < fullWindowWidth;
  }
  /**
  * @method setScrollbar
  * @private
  */
  setScrollbar() {
    const bodyPad = parseInt(document.body.style.paddingRight || '0', 10);
    this._originalBodyPad = document.body.style.paddingRight || '';
    if (this.bodyIsOverflowing) {
      document.body.style.paddingRight = `${bodyPad + this.scrollbarWidth}`;
    }
  }
  /**
  * @method resetScrollbar
  * @private
  */
  resetScrollbar() {
    document.body.style.paddingRight = this._originalBodyPad;
  }
  addBodyClass() {
    // special handling for FastBoot, where real `document` is not available
    if (isFastBoot(this)) {
      // a SimpleDOM instance with just a subset of the DOM API!
      const document = this.document;
      const existingClasses = document.body.getAttribute('class') || '';
      if (!existingClasses.includes('modal-open')) {
        document.body.setAttribute('class', `modal-open ${existingClasses}`);
      }
    } else {
      document.body.classList.add('modal-open');
    }
  }
  removeBodyClass() {
    if (isFastBoot(this)) {
      // no need for FastBoot support here
      return;
    }
    document.body.classList.remove('modal-open');
  }
  /**
  * @property scrollbarWidth
  * @type number
  * @readonly
  * @private
  */
  get scrollbarWidth() {
    const scrollDiv = document.createElement('div');
    scrollDiv.className = 'modal-scrollbar-measure';
    const modalEl = this.modalElement;
    if (!modalEl.parentNode || !scrollDiv.parentNode) {
      return 0;
    }
    modalEl.parentNode.insertBefore(scrollDiv, modalEl.nextSibling);
    const scrollbarWidth = scrollDiv.offsetWidth - scrollDiv.clientWidth;
    scrollDiv.parentNode.removeChild(scrollDiv);
    return scrollbarWidth;
  }
  static {
    n(this.prototype, "scrollbarWidth", [cached]);
  }
  get dialogComponent() {
    return this.args.dialogComponent ?? ModalDialog;
  }
  get headerComponent() {
    return this.args.headerComponent ?? ModalHeader;
  }
  get footerComponent() {
    return this.args.footerComponent ?? ModalFooter;
  }
  get bodyComponent() {
    return this.args.bodyComponent ?? ModalBody;
  }
  willDestroy(...rest) {
    super.willDestroy(...rest);
    this.removeBodyClass();
    if (!isFastBoot(this)) {
      this.resetScrollbar();
    }
  }
  handleVisibilityChanges() {
    if (this.open) {
      this.show();
    } else {
      this.hide();
    }
  }
  static {
    n(this.prototype, "handleVisibilityChanges", [action]);
  }
  static {
    setComponentTemplate(precompileTemplate("{{didInsertHelper this.handleVisibilityChanges}}\n{{didUpdateHelper this.handleVisibilityChanges @open}}\n\n{{#if this.inDom}}\n  {{bsOnWindow \"resize\" this.adjustDialog}}\n\n  {{#let (component this.dialogComponent onClose=this.close fade=this._fade showModal=this.showModal keyboard=this.keyboard size=@size backdropClose=this.backdropClose inDom=this.inDom paddingLeft=this.paddingLeft paddingRight=this.paddingRight centered=(bsEq this.position \"center\") scrollable=this.scrollable fullscreen=@fullscreen) as |Dialog|}}\n    {{#if this._renderInPlace}}\n      <Dialog {{this.trackModalElement}} ...attributes>\n        {{yield (hash header=(component this.headerComponent onClose=this.close) body=this.bodyComponent footer=(component this.footerComponent onClose=this.close onSubmit=this.doSubmit) close=this.close submit=this.doSubmit)}}\n      </Dialog>\n      <div>\n        {{#if this.shouldShowBackdrop}}\n          <div class=\"modal-backdrop\n              {{if this._fade \"fade\"}}\n              {{if this.showModal \"show\"}}\" {{this.trackBackdropElement}}></div>\n        {{/if}}\n      </div>\n    {{else if this.destinationElement}}\n      {{#in-element this.destinationElement insertBefore=null}}\n        <Dialog {{this.trackModalElement}} ...attributes>\n          {{yield (hash header=(component this.headerComponent onClose=this.close) body=this.bodyComponent footer=(component this.footerComponent onClose=this.close onSubmit=this.doSubmit) close=this.close submit=this.doSubmit)}}\n        </Dialog>\n        <div>\n          {{#if this.shouldShowBackdrop}}\n            <div class=\"modal-backdrop\n                {{if this._fade \"fade\"}}\n                {{if this.showModal \"show\"}}\" {{this.trackBackdropElement}}></div>\n          {{/if}}\n        </div>\n      {{/in-element}}\n    {{/if}}\n  {{/let}}\n{{/if}}", {
      strictMode: true,
      scope: () => ({
        didInsertHelper,
        didUpdateHelper,
        bsOnWindow: BsOnWindowHelper,
        bsEq: eq,
        hash
      })
    }), this);
  }
}

export { Modal as default };
//# sourceMappingURL=bs-modal.js.map
