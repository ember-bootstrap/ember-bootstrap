import { action } from '@ember/object';
import Component from '@glimmer/component';
import { tracked } from '@glimmer/tracking';
import { later } from '@ember/runloop';
import arg$1 from '../utils/decorators/uses-transition.js';
import arg from '../utils/decorators/arg.js';
import bsTypeClass from '../helpers/bs-type-class.js';
import didUpdate from '@ember/render-modifiers/modifiers/did-update';
import { on } from '@ember/modifier';
import element_ from 'ember-element-helper/helpers/element';
import bsDefault from '../helpers/bs-default.js';
import { macroCondition } from '@embroider/macros';
import { precompileTemplate } from '@ember/template-compilation';
import { setComponentTemplate } from '@ember/component';
import { g, i, n } from 'decorator-transforms/runtime-esm';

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
class Alert extends Component {
  static {
    g(this.prototype, "dismissible", [arg], function () {
      return true;
    });
  }
  #dismissible = (i(this, "dismissible"), void 0);
  /**
  * A dismissible alert will have a close button in the upper right corner, that the user can click to dismiss
  * the alert.
  *
  * @property dismissible
  * @type boolean
  * @default true
  * @public
  */
  static {
    g(this.prototype, "hidden", [tracked], function () {
      return !this.visible;
    });
  }
  #hidden = (i(this, "hidden"), void 0);
  /**
  * If true the alert is completely hidden. Will be set when the fade animation has finished.
  *
  * @property hidden
  * @type boolean
  * @default false
  * @readonly
  * @private
  */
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
  */ // Changes to `@visible` argument are observed implicitly through a `{{did-update}}`
  // template helper and the `updateVisibility` method.
  //
  // We should evaluate if we can refactor to localCopy decorator from the tracked-toolbox
  // to reduce complexity.
  //
  // eslint-disable-next-line ember/no-tracked-properties-from-args
  static {
    g(this.prototype, "_visible", [tracked], function () {
      return this.args.visible;
    });
  }
  #_visible = (i(this, "_visible"), void 0);
  static {
    g(this.prototype, "fade", [arg], function () {
      return true;
    });
  }
  #fade = (i(this, "fade"), void 0);
  /**
  * Set to false to disable the fade out animation when hiding the alert.
  *
  * @property fade
  * @type boolean
  * @default true
  * @public
  */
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
  static {
    g(this.prototype, "fadeDuration", [arg], function () {
      return 150;
    });
  }
  #fadeDuration = (i(this, "fadeDuration"), void 0);
  static {
    g(this.prototype, "usesTransition", [arg$1('fade')]);
  }
  #usesTransition = (i(this, "usesTransition"), void 0);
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
  /**
  * The action to be sent after the alert has been dismissed (including the CSS transition).
  *
  * @event onDismissed
  * @public
  */ /**
     * The action is called when the close button is clicked.
     *
     * You can return false to prevent closing the alert automatically, and do that in your action by
     * setting `visible` to false.
     *
     * @event onDismiss
     * @public
     */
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
  static {
    n(this.prototype, "dismiss", [action]);
  }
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
      later(this, function () {
        if (!this.isDestroyed) {
          this.hidden = true;
          this.args.onDismissed?.();
        }
      }, this.fadeDuration);
    } else {
      this.hidden = true;
      this.args.onDismissed?.();
    }
  }
  showOrHide() {
    if (this.visible) {
      this.show();
    } else {
      this.hide();
    }
  }
  static {
    n(this.prototype, "showOrHide", [action]);
  }
  updateVisibility() {
    this._visible = this.args.visible;
  }
  static {
    n(this.prototype, "updateVisibility", [action]);
  }
  static {
    setComponentTemplate(precompileTemplate("<div class=\"{{unless this.hidden \"alert\"}}\n    {{if this.fade \"fade\"}}\n    {{if this.dismissible \"alert-dismissible\"}}\n    {{bsTypeClass \"alert\" @type}}\n    {{if this.showAlert \"show\"}}\" ...attributes {{didUpdate this.showOrHide this._visible}} {{didUpdate this.updateVisibility @visible}}>\n  {{#unless this.hidden}}\n    {{#if this.dismissible}}\n      <button type=\"button\" class={{if (macroCondition (macroGetOwnConfig \"isBS4\")) \"close\" \"btn-close\"}} aria-label=\"Close\" {{on \"click\" this.dismiss}}>\n        {{#if (macroCondition (macroGetOwnConfig \"isBS4\"))}}<span aria-hidden=\"true\">&times;</span>{{/if}}\n      </button>\n    {{/if}}\n\n    {{#if (has-block \"header\")}}\n      {{#let (element_ (bsDefault @headerTag \"h4\")) as |Tag|}}\n        <Tag class=\"alert-heading\">\n          {{yield to=\"header\"}}\n        </Tag>\n      {{/let}}\n    {{/if}}\n\n    {{#if (has-block \"body\")}}\n      {{yield to=\"body\"}}\n    {{else}}\n      {{yield}}\n    {{/if}}\n  {{/unless}}\n</div>", {
      strictMode: true,
      scope: () => ({
        bsTypeClass,
        didUpdate,
        macroCondition,
        on,
        element_,
        bsDefault
      })
    }), this);
  }
}

export { Alert as default };
//# sourceMappingURL=bs-alert.js.map
