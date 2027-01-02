import Component from '@glimmer/component';
import { action, set } from '@ember/object';
import { assert } from '@ember/debug';
import { isPresent } from '@ember/utils';
import { next } from '@ember/runloop';
import { macroCondition, getOwnConfig } from '@embroider/macros';
import arg from '../utils/decorators/arg.js';
import { cached, tracked } from '@glimmer/tracking';
import { modifier } from 'ember-modifier';
import { on } from '@ember/modifier';
import { hash } from '@ember/helper';
import bsDefault from '../helpers/bs-default.js';
import FormElement from './bs-form/element.js';
import Button from './bs-button.js';
import { precompileTemplate } from '@ember/template-compilation';
import { setComponentTemplate } from '@ember/component';
import { n, g, i } from 'decorator-transforms/runtime-esm';

class Form extends Component {
  /**
  * @property _element
  * @type null | HTMLFormElement
  * @private
  */
  _element = null;
  trackFormElement = modifier(element => {
    this._element = element;
  });
  /**
  * Bootstrap form class name (computed)
  *
  * @property layoutClass
  * @type string
  * @readonly
  * @protected
  *
  */
  get layoutClass() {
    let layout = this.formLayout;
    if (macroCondition(getOwnConfig()?.isBS4 ?? false)) {
      return layout === 'inline' ? 'form-inline' : null;
    } else {
      return null;
    }
  }
  /**
  * Set a model that this form should represent. This serves several purposes:
  *
  * * child `Components.FormElement`s can access and bind to this model by their `property`
  * * when the model supports validation by using the [ember-validations](https://github.com/dockyard/ember-validations) mixin,
  * child `Components.FormElement`s will look at the validation information of their `property` and render their form group accordingly.
  * Moreover, the form's `submit` event handler will validate the model and deny submitting if the model is not validated successfully.
  *
  * `<BsForm>` yields the form's model as `form` property:
  *
  * ```hbs
  * <BsForm @model={{this.formModel}} as |form|>
  *   {{! this.formModel === form.model }}
  * </BsForm>
  * ```
  *
  * @property model
  * @type object
  * @public
  */
  get model() {
    return this.args.model ?? {};
  }
  /**
  * Set the layout of the form to either "vertical", "horizontal" or "inline". See http://getbootstrap.com/css/#forms-inline and http://getbootstrap.com/css/#forms-horizontal
  *
  * @property formLayout
  * @type string
  * @public
  */
  static {
    n(this.prototype, "model", [cached]);
  }
  static {
    g(this.prototype, "formLayout", [arg], function () {
      return 'vertical';
    });
  }
  #formLayout = (i(this, "formLayout"), void 0);
  static {
    g(this.prototype, "horizontalLabelGridClass", [arg], function () {
      return 'col-md-4';
    });
  }
  #horizontalLabelGridClass = (i(this, "horizontalLabelGridClass"), void 0);
  /**
  * Check if validating the model is supported. This needs to be implemented by another addon.
  *
  * @property hasValidator
  * @type boolean
  * @readonly
  * @protected
  */
  /**
  * The Bootstrap grid classes for form labels. This is used by the `Components.FormElement` class as a default for the
  * whole form.
  *
  * @property horizontalLabelGridClass
  * @type string
  * @default 'col-md-4'
  * @public
  */
  /**
  * @property elementComponent
  * @type {String}
  * @private
  */ /**
     * @property submitButtonComponent
     * @type {String}
     * @private
     */ /**
        * `isSubmitting` is `true` after `submit` event has been triggered and until Promise returned by `onSubmit` is
        * fulfilled. If `validate` returns a Promise that one is also taken into consideration.
        *
        * If multiple concurrent submit events are fired, it stays `true` until all submit events have been fulfilled.
        *
        * @property isSubmitting
        * @type {Boolean}
        * @readonly
        * @private
        */
  get isSubmitting() {
    return this.pendingSubmissions > 0;
  }
  /**
  * `isSubmitted` is `true` if last submission was successful.
  * A change to any form element resets its value to `false`.
  *
  * If not using `Components.FormElement`, `resetSubmissionState` action must be triggered on each change to reset
  * form's submission state.
  *
  * @property isSubmitted
  * @type {Boolean}
  * @private
  */
  static {
    g(this.prototype, "isSubmitted", [tracked], function () {
      return false;
    });
  }
  #isSubmitted = (i(this, "isSubmitted"), void 0);
  static {
    g(this.prototype, "isRejected", [tracked], function () {
      return false;
    });
  }
  #isRejected = (i(this, "isRejected"), void 0);
  /**
  * `isRejected` is `true` if last submission was rejected.
  * A submission is considered as rejected if form is invalid as well as if `onSubmit` rejects.
  * A change to any form element resets its value to `false`.
  *
  * If not using `Components.FormElement`, `resetSubmissionState` action must be triggered on each change to reset
  * form's submission state.
  *
  * @property isRejected
  * @type {Boolean}
  * @private
  */
  /**
  * State of the form expressed as state values expected by `<BsButton>`.
  *
  * @property submitButtonState
  * @type {String}
  * @private
  */
  get submitButtonState() {
    if (this.isSubmitting) {
      return 'pending';
    }
    if (this.isSubmitted) {
      return 'fulfilled';
    }
    if (this.isRejected) {
      return 'rejected';
    }
    return 'default';
  }
  /**
  * Count of pending submissions.
  *
  * @property pendingSubmissions
  * @type {Integer}
  * @private
  */
  static {
    g(this.prototype, "pendingSubmissions", [tracked], function () {
      return 0;
    });
  }
  #pendingSubmissions = (i(this, "pendingSubmissions"), void 0);
  static {
    g(this.prototype, "preventConcurrency", [arg], function () {
      return true;
    });
  }
  #preventConcurrency = (i(this, "preventConcurrency"), void 0);
  /**
  * If set to true pressing enter will submit the form, even if no submit button is present
  *
  * @property submitOnEnter
  * @type boolean
  * @default false
  * @public
  */
  /**
  * Controls if `onSubmit` action is fired concurrently. If `true` submitting form multiple
  * times will not trigger `onSubmit` action if a Promise returned by previous submission is
  * not settled yet.
  *
  * Dropping a submission also prevents rerunning validation and `onBefore` hook.
  *
  * @property preventConcurrency
  * @type Boolean
  * @default true
  * @public
  */
  /**
  * If true, after successful validation and upon submitting the form, all current element validations will be hidden.
  * If the form remains visible, the user would have to focus out of elements of submit the form again for the
  * validations to show up again, as if a fresh new form component had been rendered.
  *
  * @property hideValidationsOnSubmit
  * @type {Boolean}
  * @default false
  * @public
  */ /**
     * If set to true the `readonly` property of all yielded form elements will be set, making their form controls read-only.
     *
     * @property readonly
     * @type boolean
     * @default false
     * @public
     */ /**
        * If set to true the `disabled` property of all yielded form elements will be set, making their form controls disabled.
        *
        * @property disabled
        * @type boolean
        * @default false
        * @public
        */ /**
           * Validate hook which will return a promise that will either resolve if the model is valid
           * or reject if it's not. This should be overridden to add validation support.
           *
           * @method validate
           * @param {Object} model
           * @param {HTMLFormElement} form
           * @return {Promise}
           * @public
           */
  validate(model, form) {}
  /**
  * @property _showAllValidations
  * @type boolean
  * @default undefined
  * @private
  */
  static {
    g(this.prototype, "_showAllValidations", [tracked], function () {
      return undefined;
    });
  }
  #_showAllValidations = (i(this, "_showAllValidations"), void 0);
  get showAllValidations() {
    return this.showValidations ?? this._showAllValidations;
  }
  set showAllValidations(showAllValidations) {
    this._showAllValidations = showAllValidations;
  }
  /**
  * Controls visibility of validation errors. If `null` (default) validation errors are shown after user
  * interactions like form submission, focus out event of input fields etc. If `true` all validation errors are shown
  * immediately independently of user interactions. If `false` validation errors are not shown in any case (but
  * prevent form submission if form is invalid).
  *
  * @property showValidations
  * @type Boolean|null
  * @default null
  * @public
  */
  static {
    g(this.prototype, "showValidations", [arg], function () {
      return null;
    });
  }
  #showValidations = (i(this, "showValidations"), void 0);
  /**
  * Action is called before the form is validated (if possible) and submitted.
  *
  * @event onBefore
  * @param { Object } model  The form's `model`
  * @public
  */ /**
     * Action is called when submit has been triggered and the model has passed all validations (if present).
     *
     * @event onSubmit
     * @param { Object } model  The form's `model`
     * @param { Object } result The returned result from the validate method, if validation is available
     * @public
     */ /**
        * Action is called when validation of the model has failed.
        *
        * @event onInvalid
        * @param { Object } model  The form's `model`
        * @param { Object } error
        * @public
        */ /**
           * Submit handler that will send the default action ("action") to the controller when submitting the form.
           *
           * If there is a supplied `model` that supports validation (`hasValidator`) the model will be validated before, and
           * only if validation is successful the default action will be sent. Otherwise, an "invalid" action will be sent, and
           * all the `showValidation` property of all child `Components.FormElement`s will be set to true, so error state and
           * messages will be shown automatically.
           *
           * @method submit
           * @private
           */
  async submitHandler(e, throwValidationErrors = true) {
    if (e) {
      e.preventDefault();
    }
    if (this.preventConcurrency && this.isSubmitting) {
      return Promise.resolve();
    }
    let model = this.model;
    this.pendingSubmissions++;
    this.args.onBefore?.(model);
    let validationResult;
    // Validate the input if form has a validator.
    // If the form is invalid, it should not be submitted.
    if (this.hasValidator) {
      try {
        validationResult = await this.validate(model, this._element);
      } catch (error) {
        // It is expected that validate method throws an error when the
        // submitted form model is invalid.
        try {
          await this.args.onInvalid?.(model, error);
        } catch (errorThrownByOnInvalid) {
          // The onInvalid method is not expected to throw. The error should
          // be reported to the console. Nevertheless we need to continue
          // our handling logic for invalid form submissions.
          reportError(errorThrownByOnInvalid);
        }
        if (this.isDestroyed) {
          // Stop execution. Component has been destroyed in the meantime.
          return;
        }
        this.showAllValidations = true;
        this.isRejected = true;
        this.pendingSubmissions = this.pendingSubmissions - 1;
        if (throwValidationErrors) {
          throw error;
        }
        // An invalid form should not be submitted
        return;
      }
    }
    if (this.args.hideValidationsOnSubmit === true) {
      this.showAllValidations = false;
    }
    try {
      await this.args.onSubmit?.(model, validationResult);
      if (this.isDestroyed) {
        // Stop execution. Component has been destroyed in the meantime.
        return;
      }
      this.isSubmitted = true;
    } catch (error) {
      if (this.isDestroyed) {
        // Stop execution. Component has been destroyed in the meantime.
        return;
      }
      this.isRejected = true;
      throw error;
    } finally {
      if (!this.isDestroyed) {
        this.pendingSubmissions--;
        // reset forced hiding of validations
        if (this.showAllValidations === false) {
          next(() => this.showAllValidations = undefined);
        }
      }
    }
  }
  handleSubmit(event) {
    this.submitHandler(event, false);
  }
  static {
    n(this.prototype, "handleSubmit", [action]);
  }
  handleKeyPress(event) {
    let code = event.keyCode || event.which;
    if (code === 13 && this.args.submitOnEnter) {
      this.submitHandler();
    }
  }
  static {
    n(this.prototype, "handleKeyPress", [action]);
  }
  constructor() {
    super(...arguments);
    let formLayout = this.formLayout;
    assert(`Invalid formLayout property given: ${formLayout}`, ['vertical', 'horizontal', 'inline'].indexOf(formLayout) >= 0);
  }
  elementChanged(value, model, property) {
    assert("You cannot use the form element's default onChange action for form elements if not using a model or setting the value directly on a form element. You must add your own onChange action to the form element in this case!", isPresent(model) && isPresent(property));
    if (typeof model.set === 'function') {
      model.set(property, value);
    } else {
      set(model, property, value);
    }
  }
  static {
    n(this.prototype, "elementChanged", [action]);
  }
  resetSubmissionState() {
    this.isSubmitted = false;
    this.isRejected = false;
  }
  static {
    n(this.prototype, "resetSubmissionState", [action]);
  }
  doSubmit() {
    return this.submitHandler();
  }
  static {
    n(this.prototype, "doSubmit", [action]);
  }
  static {
    setComponentTemplate(precompileTemplate("{{!-- @glint-nocheck --}}\n{{!-- template-lint-disable no-invalid-interactive --}}\n<form novalidate={{this.hasValidator}} class={{this.layoutClass}} ...attributes {{on \"keypress\" this.handleKeyPress}} {{on \"submit\" this.handleSubmit}} {{this.trackFormElement}}>\n  {{yield (hash element=(component (bsDefault @elementComponent (component BsFormElement)) model=this.model formLayout=this.formLayout horizontalLabelGridClass=this.horizontalLabelGridClass showAllValidations=this.showAllValidations _disabled=@disabled _readonly=@readonly onChange=this.elementChanged _onChange=this.resetSubmissionState) isSubmitting=this.isSubmitting isSubmitted=this.isSubmitted isRejected=this.isRejected model=this.model resetSubmissionState=this.resetSubmissionState submit=this.doSubmit submitButton=(component (bsDefault @submitButtonComponent (component BsButton)) type=\"primary\" state=this.submitButtonState _disabled=this.isSubmitting attrTypePrivateWorkaround=\"submit\"))}}\n</form>", {
      strictMode: true,
      scope: () => ({
        on,
        hash,
        bsDefault,
        BsFormElement: FormElement,
        BsButton: Button
      })
    }), this);
  }
}

export { Form as default };
//# sourceMappingURL=bs-form.js.map
