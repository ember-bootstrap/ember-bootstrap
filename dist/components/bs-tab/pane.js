import Component from '@glimmer/component';
import { scheduleOnce } from '@ember/runloop';
import waitForTransitionEnd from '../../utils/transition-end.js';
import arg from '../../utils/decorators/uses-transition.js';
import { guidFor } from '@ember/object/internals';
import { action } from '@ember/object';
import { tracked } from '@glimmer/tracking';
import { modifier } from 'ember-modifier';
import didInsert from '@ember/render-modifiers/modifiers/did-insert';
import didUpdate from '@ember/render-modifiers/modifiers/did-update';
import { precompileTemplate } from '@ember/template-compilation';
import { setComponentTemplate } from '@ember/component';
import { g, i, n } from 'decorator-transforms/runtime-esm';

class TabPane extends Component {
  /**
  * @property id
  * @type null | HTMLElement
  */
  _element = null;
  trackMainNode = modifier(mainNode => {
    this._element = mainNode;
  });
  /**
  * @property id
  * @type string
  * @public
  */
  get id() {
    return this.args.id ?? guidFor(this);
  }
  /**
  * @property activeId
  * @private
  */
  get activeId() {
    return this.args.activeId ?? null;
  }
  /**
  * True if this pane is active (visible)
  *
  * @property isActive
  * @type boolean
  * @readonly
  * @private
  */
  get isActive() {
    return this.activeId === this.id;
  }
  /**
  * Used to apply Bootstrap's "active" class
  *
  * @property active
  * @type boolean
  * @default false
  * @private
  */
  static {
    g(this.prototype, "active", [tracked], function () {
      return this.args.active ?? false;
    });
  }
  #active = (i(this, "active"), void 0);
  static {
    g(this.prototype, "showContent", [tracked], function () {
      return this.args.showContent ?? false;
    });
  }
  #showContent = (i(this, "showContent"), void 0);
  /**
  * Used to trigger the Bootstrap visibility classes.
  *
  * @property showContent
  * @type boolean
  * @default false
  * @private
  */
  /**
  * The title for this tab pane. This is used by the `bs-tab` component to automatically generate
  * the tab navigation.
  * See the [Components.Tab](Components.Tab.html) for examples.
  *
  * @property title
  * @type string
  * @default null
  * @public
  */
  get title() {
    return this.args.title ?? null;
  }
  /**
  * An optional group title used by the `bs-tab` component to group all panes with the same group title
  * under a common drop down in the tab navigation.
  * See the [Components.Tab](Components.Tab.html) for examples.
  *
  * @property groupTitle
  * @type string
  * @default null
  * @public
  */
  get groupTitle() {
    return this.args.groupTitle ?? null;
  }
  /**
  * Use fade animation when switching tabs.
  *
  * @property fade
  * @type boolean
  * @private
  */
  get fade() {
    return this.args.fade ?? true;
  }
  /**
  * The duration of the fade out animation
  *
  * @property fadeDuration
  * @type number
  * @default 150
  * @private
  */
  get fadeDuration() {
    return this.args.fadeDuration ?? 150;
  }
  /**
  * Use CSS transitions?
  *
  * @property usesTransition
  * @type boolean
  * @readonly
  * @private
  */
  static {
    g(this.prototype, "usesTransition", [arg('fade')]);
  }
  #usesTransition = (i(this, "usesTransition"), void 0);
  /**
  * Show the pane
  *
  * @method show
  * @protected
  */
  show() {
    if (this.usesTransition) {
      if (!this._element) {
        // _element is initially set by `{{create-ref}}` which happens in next run loop, so can be undefined here.
        this.active = true;
        this.showContent = true;
      } else {
        waitForTransitionEnd(this._element, this.fadeDuration).then(() => {
          if (!this.isDestroyed) {
            this.active = true;
            this.showContent = true;
          }
        });
      }
    } else {
      this.active = true;
    }
  }
  /**
  * Hide the pane
  *
  * @method hide
  * @protected
  */
  hide() {
    if (this.usesTransition) {
      waitForTransitionEnd(this._element, this.fadeDuration).then(() => {
        if (!this.isDestroyed) {
          this.active = false;
        }
      });
      this.showContent = false;
    } else {
      this.active = false;
    }
  }
  showHide() {
    if (this.isActive) {
      this.show();
    } else {
      this.hide();
    }
  }
  static {
    n(this.prototype, "showHide", [action]);
  }
  _setActive() {
    this.active = this.isActive;
    this.showContent = this.isActive && this.fade;
  }
  constructor(owner, args) {
    super(owner, args);
    args.registerChild?.(this);
    // isActive comes from parent component, so only available after render...
    scheduleOnce('afterRender', this, this._setActive);
  }
  willDestroy() {
    super.willDestroy();
    this.args.unregisterChild?.(this);
  }
  updateActive() {
    this.active = this.args.active;
  }
  static {
    n(this.prototype, "updateActive", [action]);
  }
  updateShowContent() {
    this.showContent = this.args.showContent;
  }
  static {
    n(this.prototype, "updateShowContent", [action]);
  }
  static {
    setComponentTemplate(precompileTemplate("{{!-- @glint-nocheck --}}\n<div class=\"tab-pane\n    {{if this.showContent \"show\"}}\n    {{if this.active \"active\"}}\n    {{if this.usesTransition \"fade\"}}\" role=\"tabpanel\" ...attributes {{this.trackMainNode}} {{didInsert this.updateActive @active}} {{didUpdate this.showHide this.isActive}}>\n  {{yield}}\n</div>", {
      strictMode: true,
      scope: () => ({
        didInsert,
        didUpdate
      })
    }), this);
  }
}

export { TabPane as default };
//# sourceMappingURL=pane.js.map
