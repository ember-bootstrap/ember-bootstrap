import Component from '@glimmer/component';
import { next } from '@ember/runloop';
import { tracked } from '@glimmer/tracking';
import { action } from '@ember/object';
import { registerDestructor } from '@ember/destroyable';
import { modifier } from 'ember-modifier';
import didUpdate from '@ember/render-modifiers/modifiers/did-update';
import { macroCondition } from '@embroider/macros';
import { precompileTemplate } from '@ember/template-compilation';
import { setComponentTemplate } from '@ember/component';
import { g, i, n } from 'decorator-transforms/runtime-esm';

/**
  A visible user-defined slide.

  See [Components.Carousel](Components.Carousel.html) for examples.

  @class CarouselSlide
  @namespace Components
  @extends Component
  @public
 */
class CarouselSlide extends Component {
  /**
  * @property _element
  * @type null | HTMLElement
  * @private
  */
  _element = null;
  trackMainNode = modifier(mainNode => {
    this._element = mainNode;
  });
  /**
  * Defines slide visibility.
  *
  * @property active
  * @type boolean
  * @private
  */
  static {
    g(this.prototype, "active", [tracked], function () {
      return this.isCurrentSlide && this.args.presentationState === null;
    });
  }
  #active = (i(this, "active"), void 0);
  /**
  * @private
  * @property isCurrentSlide
  * @type boolean
  */
  get isCurrentSlide() {
    return this.args.currentSlide === this;
  }
  /**
  * @private
  * @property isFollowingSlide
  * @type boolean
  */
  get isFollowingSlide() {
    return this.args.followingSlide === this;
  }
  /**
  * Slide is moving to the left.
  *
  * @property left
  * @type boolean
  * @private
  */
  static {
    g(this.prototype, "left", [tracked], function () {
      return false;
    });
  }
  #left = (i(this, "left"), void 0);
  static {
    g(this.prototype, "next", [tracked], function () {
      return false;
    });
  }
  #next = (i(this, "next"), void 0);
  /**
  * Next to appear in a left sliding.
  *
  * @property next
  * @type boolean
  * @private
  */
  static {
    g(this.prototype, "prev", [tracked], function () {
      return false;
    });
  }
  #prev = (i(this, "prev"), void 0);
  /**
  * Next to appear in a right sliding.
  *
  * @property prev
  * @type boolean
  * @private
  */
  static {
    g(this.prototype, "right", [tracked], function () {
      return false;
    });
  }
  #right = (i(this, "right"), void 0);
  /**
  * Slide is moving to the right.
  *
  * @property right
  * @type boolean
  * @private
  */
  constructor(owner, args) {
    super(owner, args);
    args.registerChild?.(this);
    registerDestructor(this, () => {
      this.args.unregisterChild?.(this);
    });
  }
  /**
  * Coordinates the execution of a presentation.
  *
  * @method presentationStateObserver
  * @private
  */
  presentationStateObserver() {
    if (!this.active) {
      this.active = this.isCurrentSlide && this.args.presentationState === null;
    }
    const presentationState = this.args.presentationState;
    if (this.isCurrentSlide) {
      switch (presentationState) {
        case 'didTransition':
          this.currentSlideDidTransition();
          break;
        case 'willTransit':
          this.currentSlideWillTransit();
          break;
      }
    }
    if (this.isFollowingSlide) {
      switch (presentationState) {
        case 'didTransition':
          this.followingSlideDidTransition();
          break;
        case 'willTransit':
          this.followingSlideWillTransit();
          break;
      }
    }
  }
  /**
  * @method currentSlideDidTransition
  * @private
  */
  static {
    n(this.prototype, "presentationStateObserver", [action]);
  }
  currentSlideDidTransition() {
    if (this.args.directionalClassName) {
      this[this.args.directionalClassName] = false;
    }
    this.active = false;
  }
  /**
  * @method currentSlideWillTransit
  * @private
  */
  currentSlideWillTransit() {
    this.active = true;
    next(this, function () {
      if (this.args.directionalClassName) {
        this[this.args.directionalClassName] = true;
      }
    });
  }
  /**
  * @method followingSlideDidTransition
  * @private
  */
  followingSlideDidTransition() {
    this.active = true;
    if (this.args.directionalClassName) {
      this[this.args.directionalClassName] = false;
    }
    if (this.args.orderClassName) {
      this[this.args.orderClassName] = false;
    }
  }
  /**
  * @method followingSlideWillTransit
  * @private
  */
  followingSlideWillTransit() {
    if (this.args.orderClassName) {
      this[this.args.orderClassName] = true;
    }
    next(this, () => {
      this.reflow();
      if (this.args.directionalClassName) {
        this[this.args.directionalClassName] = true;
      }
    });
  }
  /**
  * Makes things more stable, especially when fast changing.
  */
  reflow() {
    // reading offsetHeight forces the browser to reflow
    // eslint-disable-next-line @typescript-eslint/no-unused-expressions
    this._element?.offsetHeight;
  }
  static {
    setComponentTemplate(precompileTemplate("<div class=\"carousel-item\n    {{if this.active \"active\"}}\n    {{if this.left (if (macroCondition (macroGetOwnConfig \"isBS4\")) \"carousel-item-left\" \"carousel-item-start\")}}\n    {{if this.next \"carousel-item-next\"}}\n    {{if this.prev \"carousel-item-prev\"}}\n    {{if this.right (if (macroCondition (macroGetOwnConfig \"isBS4\")) \"carousel-item-right\" \"carousel-item-end\")}}\" ...attributes {{this.trackMainNode}} {{didUpdate this.presentationStateObserver @presentationState @currentSlide}}>\n  {{yield}}\n</div>", {
      strictMode: true,
      scope: () => ({
        macroCondition,
        didUpdate
      })
    }), this);
  }
}

export { CarouselSlide as default };
//# sourceMappingURL=slide.js.map
