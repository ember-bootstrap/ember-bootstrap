import { action } from '@ember/object';
import Component from '@glimmer/component';
import { tracked } from '@glimmer/tracking';
import { later } from '@ember/runloop';
import usesTransition from '../utils/decorators/uses-transition';
import arg from '../utils/decorators/arg';
import bsTypeClass from '../helpers/bs-type-class';
import didUpdate from '@ember/render-modifiers/modifiers/did-update';
import { on } from '@ember/modifier';
import element_ from 'ember-element-helper/helpers/element';
import bsDefault from '../helpers/bs-default';
import { macroCondition } from '@embroider/macros';
declare function macroGetOwnConfig(path: string): boolean;

interface BsAlertSignature {
  Args: {
    closeLabel?: string;
    dismissible?: boolean;
    fade?: boolean;
    fadeDuration?: number;
    headerTag?: string;
    onDismiss?: () => boolean;
    onDismissed?: () => void;
    type?: string;
    visible?: boolean;
  };
  Blocks: {
    body: [];
    default: [];
    header: [];
  };
  Element: HTMLDivElement;
}

/**
  Implements [Bootstrap alerts](http://getbootstrap.com/components/#alerts)

  ### Usage

  By default, it is a user dismissible alert with a fade out animation, both of which can be disabled. Be sure to set the
  `type` property for proper styling.

  ```hbs
  <BsAlert @type="success">
    <strong>Well done!</strong> You successfully read this important alert message.
  </BsAlert>
  ```

  Optionally you can render a header for the alert using named blocks syntax:

  ```hbs
  <BsAlert>
    <:header>
      Well done!
    </:header>
    <:body>
      You successfully read this important alert message.
    </:body>
  </BsAlert>
  ```

  The header is rendered using a `<h4>` element by default. You can customize
  that one by setting `@headerTag` argument of `<BsAlert>`.

  Using named block syntax as shown above may require installing
  [ember-named-blocks-polyfill](https://github.com/ember-polyfills/ember-named-blocks-polyfill)
  in your project depending on the Ember version used.

  *Note that only invoking the component in a template as shown above is considered part of its public API. Extending from it (subclassing) is generally not supported, and may break at any time.*

  @class Alert
  @namespace Components
  @extends Glimmer.Component
  @public
*/
export default class Alert extends Component<BsAlertSignature> {
  /**
   * A dismissible alert will have a close button in the upper right corner, that the user can click to dismiss
   * the alert.
   *
   * @property dismissible
   * @type boolean
   * @default true
   * @public
   */
  @arg
  dismissible = true;

  /**
   * The accessible name (`aria-label`) of the dismiss button. Use it to translate the label.
   *
   * @property closeLabel
   * @type string
   * @default 'Close'
   * @public
   */

  /**
   * If true the alert is completely hidden. Will be set when the fade animation has finished.
   *
   * @property hidden
   * @type boolean
   * @default false
   * @readonly
   * @private
   */
  @tracked
  hidden = !this.visible;

  /**
   * This property controls if the alert should be visible. If false it might still be in the DOM until the fade animation
   * has completed.
   *
   * When the alert is dismissed by user interaction this property will not update by using two-way bindings in order
   * to follow DDAU best practices. If you want to react to such changes, subscribe to the `onDismiss` action
   *
   * @property visible
   * @type boolean
   * @default true
   * @public
   */
  get visible() {
    return this._visible ?? true;
  }

  /**
   * @property _visible
   * @private
   */
  // Changes to `@visible` argument are observed implicitly through a `{{did-update}}`
  // template helper and the `updateVisibility` method.
  //
  // We should evaluate if we can refactor to localCopy decorator from the tracked-toolbox
  // to reduce complexity.
  //
  // eslint-disable-next-line ember/no-tracked-properties-from-args
  @tracked
  _visible = this.args.visible;

  /**
   * Set to false to disable the fade out animation when hiding the alert.
   *
   * @property fade
   * @type boolean
   * @default true
   * @public
   */
  @arg
  fade = true;

  get showAlert() {
    return this.visible && this.args.fade !== false;
  }

  /**
   * The duration of the fade out animation
   *
   * @property fadeDuration
   * @type number
   * @default 150
   * @public
   */
  @arg
  fadeDuration = 150;

  /**
   * HTML tag to be used for the header
   *
   * @property headerTag
   * @type string
   * @default 'h4'
   * @public
   */

  /**
   * Property for type styling
   *
   * For the available types see the [Bootstrap docs](https://getbootstrap.com/docs/4.3/components/alerts/)
   *
   * @property type
   * @type String
   * @public
   */

  /**
   * Use CSS transitions?
   *
   * @property usesTransition
   * @type boolean
   * @readonly
   * @private
   */
  @usesTransition('fade')
  declare usesTransition: boolean;

  /**
   * The action to be sent after the alert has been dismissed (including the CSS transition).
   *
   * @event onDismissed
   * @public
   */

  /**
   * The action is called when the close button is clicked.
   *
   * You can return false to prevent closing the alert automatically, and do that in your action by
   * setting `visible` to false.
   *
   * @event onDismiss
   * @public
   */

  @action
  dismiss() {
    if (this.args.onDismiss?.() !== false) {
      this._visible = false;
    }
  }

  /**
   * Call to make the alert visible again after it has been hidden
   *
   * @method show
   * @private
   */
  show() {
    this.hidden = false;
  }

  /**
   * Call to hide the alert. If the `fade` property is true, this will fade out the alert before being finally
   * dismissed.
   *
   * @method hide
   * @private
   */
  hide() {
    if (this.hidden) {
      return;
    }

    if (this.usesTransition) {
      later(
        this,
        function () {
          if (!this.isDestroyed) {
            this.hidden = true;
            this.args.onDismissed?.();
          }
        },
        this.fadeDuration,
      );
    } else {
      this.hidden = true;
      this.args.onDismissed?.();
    }
  }

  @action
  showOrHide() {
    if (this.visible) {
      this.show();
    } else {
      this.hide();
    }
  }

  @action
  updateVisibility() {
    this._visible = this.args.visible;
  }

  <template>
    <div
      class='{{unless this.hidden "alert"}}
        {{if this.fade "fade"}}
        {{if this.dismissible "alert-dismissible"}}
        {{bsTypeClass "alert" @type}}
        {{if this.showAlert "show"}}'
      ...attributes
      {{didUpdate this.showOrHide this._visible}}
      {{didUpdate this.updateVisibility @visible}}
    >
      {{#unless this.hidden}}
        {{#if this.dismissible}}
          <button
            type='button'
            class={{if
              (macroCondition (macroGetOwnConfig 'isBS4'))
              'close'
              'btn-close'
            }}
            aria-label={{bsDefault @closeLabel 'Close'}}
            {{on 'click' this.dismiss}}
          >
            {{#if (macroCondition (macroGetOwnConfig 'isBS4'))}}<span
                aria-hidden='true'
              >&times;</span>{{/if}}
          </button>
        {{/if}}

        {{#if (has-block 'header')}}
          {{#let (element_ (bsDefault @headerTag 'h4')) as |Tag|}}
            <Tag class='alert-heading'>
              {{yield to='header'}}
            </Tag>
          {{/let}}
        {{/if}}

        {{#if (has-block 'body')}}
          {{yield to='body'}}
        {{else}}
          {{yield}}
        {{/if}}
      {{/unless}}
    </div>
  </template>
}
