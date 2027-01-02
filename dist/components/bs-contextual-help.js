import Component from '@glimmer/component';
import { action } from '@ember/object';
import { cancel, later, schedule, next } from '@ember/runloop';
import waitForTransitionEnd from '../utils/transition-end.js';
import { getDestinationElement } from '../utils/dom.js';
import arg$1 from '../utils/decorators/uses-transition.js';
import { assert } from '@ember/debug';
import arg from '../utils/decorators/arg.js';
import { tracked } from '@glimmer/tracking';
import { modifier } from 'ember-modifier';
import { g, i, n } from 'decorator-transforms/runtime-esm';

const HOVERSTATE_NONE = 'none';
const HOVERSTATE_IN = 'in';
const HOVERSTATE_OUT = 'out';
function noop() {}
/**
  @class ContextualHelp
  @namespace Components
  @extends Glimmer.Component
  @private
*/
class ContextualHelp extends Component {
  static {
    g(this.prototype, "placement", [arg], function () {
      return 'top';
    });
  }
  #placement = (i(this, "placement"), void 0);
  /**
   * @property title
   * @type string
   * @public
   */
  /**
   * How to position the tooltip/popover - top | bottom | left | right
   *
   * @property title
   * @type string
   * @default 'top'
   * @public
   */
  static {
    g(this.prototype, "autoPlacement", [arg], function () {
      return true;
    });
  }
  #autoPlacement = (i(this, "autoPlacement"), void 0);
  /**
   * By default, it will dynamically reorient the tooltip/popover based on the available space in the viewport. For
   * example, if `placement` is "left", the tooltip/popover will display to the left when possible, otherwise it will
   * display right. Set to `false` to force placement according to the `placement` property
   *
   * @property autoPlacement
   * @type boolean
   * @default true
   * @public
   */
  static {
    g(this.prototype, "visible", [arg], function () {
      return false;
    });
  }
  #visible = (i(this, "visible"), void 0);
  /**
   * You can programmatically show the tooltip/popover by setting this to `true`
   *
   * @property visible
   * @type boolean
   * @default false
   * @public
   */
  static {
    g(this.prototype, "_inDom", [tracked]);
  }
  #_inDom = (i(this, "_inDom"), void 0);
  /**
   * @property inDom
   * @type boolean
   * @private
   */
  get inDom() {
    return this._inDom ?? !!(this.visible && this.triggerTargetElement);
  }
  set inDom(value) {
    if (this._inDom === value) {
      return;
    }
    this._inDom = value;
  }

  /**
   * Set to false to disable fade animations.
   *
   * @property fade
   * @type boolean
   * @default true
   * @public
   */
  static {
    g(this.prototype, "fade", [arg], function () {
      return true;
    });
  }
  #fade = (i(this, "fade"), void 0);
  static {
    g(this.prototype, "showHelp", [tracked], function () {
      return this.visible;
    });
  }
  #showHelp = (i(this, "showHelp"), void 0);
  /**
   * Used to apply Bootstrap's visibility class
   *
   * @property showHelp
   * @type boolean
   * @default false
   * @private
   */
  static {
    g(this.prototype, "delay", [arg], function () {
      return 0;
    });
  }
  #delay = (i(this, "delay"), void 0);
  /**
   * Delay showing and hiding the tooltip/popover (ms). Individual delays for showing and hiding can be specified by using the
   * `delayShow` and `delayHide` properties.
   *
   * @property delay
   * @type number
   * @default 0
   * @public
   */
  static {
    g(this.prototype, "delayShow", [arg], function () {
      return this.args.delay ?? 0;
    });
  }
  #delayShow = (i(this, "delayShow"), void 0);
  /**
   * Delay showing the tooltip/popover. This property overrides the general delay set with the `delay` property.
   *
   * @property delayShow
   * @type number
   * @default 0
   * @public
   */
  static {
    g(this.prototype, "delayHide", [arg], function () {
      return this.args.delay ?? 0;
    });
  }
  #delayHide = (i(this, "delayHide"), void 0);
  /**
   * Delay hiding the tooltip/popover. This property overrides the general delay set with the `delay` property.
   *
   * @property delayHide
   * @type number
   * @default 0
   * @public
   */
  static {
    g(this.prototype, "transitionDuration", [arg], function () {
      return 150;
    });
  }
  #transitionDuration = (i(this, "transitionDuration"), void 0);
  /**
   * The duration of the fade transition
   *
   * @property transitionDuration
   * @type number
   * @default 150
   * @public
   */
  static {
    g(this.prototype, "viewportSelector", [arg], function () {
      return 'body';
    });
  }
  #viewportSelector = (i(this, "viewportSelector"), void 0);
  /**
   * Keeps the tooltip/popover within the bounds of this element when `autoPlacement` is true. Can be any valid CSS selector.
   *
   * @property viewportSelector
   * @type string
   * @default 'body'
   * @see viewportPadding
   * @see autoPlacement
   * @public
   */
  static {
    g(this.prototype, "viewportPadding", [arg], function () {
      return 0;
    });
  }
  #viewportPadding = (i(this, "viewportPadding"), void 0);
  /**
   * Take a padding into account for keeping the tooltip/popover within the bounds of the element given by `viewportSelector`.
   *
   * @property viewportPadding
   * @type number
   * @default 0
   * @see viewportSelector
   * @see autoPlacement
   * @public
   */
  _parent;
  _parentFinder = self.document ? self.document.createTextNode('') : '';

  /**
   * The DOM element of the arrow element.
   *
   * @property arrowElement
   * @type object
   * @readonly
   * @private
   */

  /**
   * The wormhole destinationElement
   *
   * @property destinationElement
   * @type object
   * @readonly
   * @private
   */
  get destinationElement() {
    return getDestinationElement(this);
  }

  /**
   * The DOM element of the viewport element.
   *
   * @property viewportElement
   * @type object
   * @readonly
   * @private
   */
  get viewportElement() {
    return document.querySelector(this.viewportSelector);
  }

  /**
   * The DOM element that triggers the tooltip/popover. By default, it is the parent element of this component.
   * You can set this to any CSS selector to have any other element trigger the tooltip/popover.
   *
   * @property triggerElement
   * @type string | null
   * @public
   */
  static {
    g(this.prototype, "triggerElement", [arg], function () {
      return null;
    });
  }
  #triggerElement = (i(this, "triggerElement"), void 0);
  triggerTargetElement;

  /**
   * @method getTriggerTargetElement
   * @private
   */
  getTriggerTargetElement() {
    const triggerElement = this.triggerElement;
    let el;
    if (!triggerElement) {
      el = this._parent;
    } else {
      el = document.querySelector(triggerElement);
    }
    assert('Could not find trigger element for tooltip/popover component', el);
    return el;
  }

  /**
   * The event(s) that should trigger the tooltip/popover - click | hover | focus.
   * You can set this to a single event or multiple events, given as an array or a string separated by spaces.
   *
   * @property triggerEvents
   * @type array|string
   * @default 'hover focus'
   * @public
   */
  static {
    g(this.prototype, "triggerEvents", [arg], function () {
      return 'hover focus';
    });
  }
  #triggerEvents = (i(this, "triggerEvents"), void 0);
  get _triggerEvents() {
    let events = this.triggerEvents;
    if (typeof events === 'string') {
      events = events.split(' ');
    }
    return events.map(event => {
      switch (event) {
        case 'hover':
          return ['mouseenter', 'mouseleave'];
        case 'focus':
          return ['focusin', 'focusout'];
        default:
          return event;
      }
    });
  }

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
    return this.args.renderInPlace || !this.destinationElement;
  }

  /**
   * Current hover state, 'in', 'out' or null
   *
   * @property hoverState
   * @type number
   * @private
   */
  hoverState = HOVERSTATE_NONE;

  /**
   * Current state for events
   */
  hover = false;
  focus = false;
  click = false;
  get shouldShowHelp() {
    return this.hover || this.focus || this.click;
  }

  /**
   * Ember.run timer
   *
   * @property timer
   * @private
   */
  timer = null;

  /**
   * Use CSS transitions?
   *
   * @property usesTransition
   * @type boolean
   * @readonly
   * @private
   */
  static {
    g(this.prototype, "usesTransition", [arg$1('fade')]);
  }
  #usesTransition = (i(this, "usesTransition"), void 0);
  /**
   * The DOM element of the overlay element.
   *
   * @property overlayElement
   * @type object
   * @readonly
   * @private
   */

  trackOverlayElement = modifier(element => {
    this.overlayElement = element;
  });

  /**
   * This action is called immediately when the tooltip/popover is about to be shown.
   *
   * @event onShow
   * @public
   */

  /**
   * This action will be called when the tooltip/popover has been made visible to the user (will wait for CSS transitions to complete).
   *
   * @event onShown
   * @public
   */

  /**
   * This action is called immediately when the tooltip/popover is about to be hidden.
   *
   * @event onHide
   * @public
   */

  /**
   * This action is called when the tooltip/popover has finished being hidden from the user (will wait for CSS transitions to complete).
   *
   * @event onHidden
   * @public
   */

  /**
   * Called when a show event has been received
   *
   * @method enter
   * @param e
   * @private
   */
  enter(e) {
    if (e) {
      const eventType = e.type === 'focusin' ? 'focus' : 'hover';
      this[eventType] = true;
    }
    if (this.showHelp || this.hoverState === HOVERSTATE_IN) {
      this.hoverState = HOVERSTATE_IN;
      return;
    }
    cancel(this.timer ?? undefined);
    this.hoverState = HOVERSTATE_IN;
    if (!this.delayShow) {
      return this.show();
    }
    this.timer = later(this, function () {
      if (this.hoverState === HOVERSTATE_IN) {
        this.show();
      }
    }, this.delayShow);
  }

  /**
   * Called when a hide event has been received
   *
   * @method leave
   * @param e
   * @private
   */
  leave(e) {
    if (e) {
      const eventType = e.type === 'focusout' ? 'focus' : 'hover';
      this[eventType] = false;
    }
    if (this.shouldShowHelp) {
      return;
    }
    cancel(this.timer ?? undefined);
    this.hoverState = HOVERSTATE_OUT;
    if (!this.delayHide) {
      return this.hide();
    }
    this.timer = later(() => {
      if (this.hoverState === HOVERSTATE_OUT) {
        this.hide();
      }
    }, this.delayHide);
  }

  /**
   * Called for a click event
   *
   * @method toggle
   * @private
   */
  toggle() {
    this.click = !this.click;
    if (this.shouldShowHelp) {
      this.enter();
    } else {
      this.leave();
    }
  }

  /**
   * Show the tooltip/popover
   *
   * @method show
   * @private
   */
  show() {
    if (this.isDestroyed || this.isDestroying) {
      return;
    }
    if (false === this.args.onShow?.(this)) {
      return;
    }
    this.inDom = true;
    schedule('afterRender', this, this._show);
  }
  _show(skipTransition = false) {
    if (this.isDestroyed || this.isDestroying) {
      return;
    }
    this.showHelp = true;

    // If this is a touch-enabled device we add extra
    // empty mouseover listeners to the body's immediate children;
    // only needed because of broken event delegation on iOS
    // https://www.quirksmode.org/blog/archives/2014/02/mouse_event_bub.html

    // See https://github.com/twbs/bootstrap/pull/22481
    if ('ontouchstart' in document.documentElement) {
      for (const child of document.body.children) {
        child.addEventListener('mouseover', noop);
      }
    }
    const tooltipShowComplete = () => {
      if (this.isDestroyed) {
        return;
      }
      const prevHoverState = this.hoverState;
      this.args.onShown?.(this);
      this.hoverState = HOVERSTATE_NONE;
      if (prevHoverState === HOVERSTATE_OUT) {
        this.leave();
      }
    };
    if (!skipTransition && this.usesTransition && this.overlayElement) {
      waitForTransitionEnd(this.overlayElement, this.transitionDuration).then(tooltipShowComplete);
    } else {
      tooltipShowComplete();
    }
  }

  /**
   * Position the tooltip/popover's arrow
   *
   * @method replaceArrow
   * @param delta
   * @param dimension
   * @param isVertical
   * @private
   */
  replaceArrow(delta, dimension, isVertical) {
    const el = this.arrowElement;
    if (!el) {
      return;
    }
    el.style[isVertical ? 'left' : 'top'] = `${50 * (1 - delta / dimension)}%`;
    el.style[isVertical ? 'top' : 'left'] = '';
  }

  /**
   * Hide the tooltip/popover
   *
   * @method hide
   * @private
   */
  hide() {
    if (this.isDestroyed) {
      return;
    }
    if (false === this.args.onHide?.(this)) {
      return;
    }
    const tooltipHideComplete = () => {
      if (this.isDestroyed) {
        return;
      }
      if (this.hoverState !== HOVERSTATE_IN) {
        this.inDom = false;
      }
      this.args.onHidden?.(this);
    };
    this.showHelp = false;

    // if this is a touch-enabled device we remove the extra
    // empty mouseover listeners we added for iOS support
    if ('ontouchstart' in document.documentElement) {
      for (const child of document.body.children) {
        child.removeEventListener('mouseover', noop);
      }
    }
    if (this.usesTransition && this.overlayElement) {
      waitForTransitionEnd(this.overlayElement, this.transitionDuration).then(tooltipHideComplete);
    } else {
      tooltipHideComplete();
    }
    this.hoverState = HOVERSTATE_NONE;
  }

  /**
   * @method addListeners
   * @private
   */
  addListeners() {
    const target = this.triggerTargetElement;
    if (!target || !(target instanceof Element)) {
      return;
    }
    this._triggerEvents.forEach(event => {
      if (typeof event === 'string') {
        target.addEventListener(event, this._handleToggle);
      } else {
        const [inEvent, outEvent] = event;
        if (inEvent) {
          target.addEventListener(inEvent, this._handleEnter);
        }
        if (outEvent) {
          target.addEventListener(outEvent, this._handleLeave);
        }
      }
    });
  }

  /**
   * @method removeListeners
   * @private
   */
  removeListeners() {
    try {
      const target = this.triggerTargetElement;
      if (!target || !(target instanceof Element)) {
        return;
      }
      this._triggerEvents.forEach(event => {
        if (typeof event === 'string') {
          target.removeEventListener(event, this._handleToggle);
        } else {
          const [inEvent, outEvent] = event;
          if (inEvent) {
            target.removeEventListener(inEvent, this._handleEnter);
          }
          if (outEvent) {
            target.removeEventListener(outEvent, this._handleLeave);
          }
        }
      });
    } catch (e) {} // eslint-disable-line no-empty
  }

  /**
   * @method handleTriggerEvent
   * @private
   */
  handleTriggerEvent(handler, e) {
    const overlayElement = this.overlayElement;
    if (overlayElement && e.target instanceof Node && overlayElement.contains(e.target)) {
      return;
    }
    return handler.call(this, e);
  }
  _handleEnter(e) {
    this.handleTriggerEvent(this.enter, e);
  }
  static {
    n(this.prototype, "_handleEnter", [action]);
  }
  _handleLeave(e) {
    this.handleTriggerEvent(this.leave, e);
  }
  static {
    n(this.prototype, "_handleLeave", [action]);
  }
  _handleToggle(e) {
    this.handleTriggerEvent(this.toggle, e);
  }
  static {
    n(this.prototype, "_handleToggle", [action]);
  }
  close() {
    // Make sure our click state is off, otherwise the next click would
    // close the already-closed tooltip/popover. We don't need to worry
    // about this for hover/focus because those aren't "stateful" toggle
    // events like click.
    this.click = false;
    this.hide();
  }
  static {
    n(this.prototype, "close", [action]);
  }
  setup() {
    if (typeof FastBoot !== 'undefined') {
      // ember-render-helpers calls this also in FastBoot, so guard against this
      return;
    }
    if (typeof this._parentFinder === 'string') {
      return;
    }
    const parent = this._parentFinder.parentNode;
    if (!(parent instanceof Element)) {
      return;
    }
    this._parent = parent;

    // Look for target element after rendering has finished, in case the target DOM element is rendered *after* us
    // see https://github.com/kaliber5/ember-bootstrap/issues/1329
    schedule('afterRender', () => {
      this.triggerTargetElement = this.getTriggerTargetElement();
      this.addListeners();
      if (this.visible) {
        next(this, this.show);
      }
    });
  }
  static {
    n(this.prototype, "setup", [action]);
  }
  showOrHide() {
    if (this.args.visible) {
      next(this, this.show);
    } else {
      next(this, this.hide);
    }
  }
  static {
    n(this.prototype, "showOrHide", [action]);
  }
  willDestroy() {
    super.willDestroy();
    this.removeListeners();
  }
}

export { ContextualHelp as default };
//# sourceMappingURL=bs-contextual-help.js.map
