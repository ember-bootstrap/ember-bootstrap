import { action } from '@ember/object';
import Component from '@glimmer/component';
import { isNone } from '@ember/utils';
import { next } from '@ember/runloop';
import waitForTransitionEnd from '../utils/transition-end.js';
import arg from '../utils/decorators/arg.js';
import { tracked } from '@glimmer/tracking';
import { assert } from '@ember/debug';
import { modifier } from 'ember-modifier';
import style_ from 'ember-style-modifier/modifiers/style';
import didUpdate from '@ember/render-modifiers/modifiers/did-update';
import { precompileTemplate } from '@ember/template-compilation';
import { setComponentTemplate } from '@ember/component';
import { g, i, n } from 'decorator-transforms/runtime-esm';

/**
  An Ember component that mimics the behaviour of [Bootstrap's collapse.js plugin](http://getbootstrap.com/javascript/#collapse)

  ### Usage

  ```hbs
  <BsCollapse @collapsed={{this.collapsed}}>
    <div class="well">
      <h2>Collapse</h2>
      <p>This is collapsible content</p>
    </div>
  </BsCollapse>
  ```

  *Note that only invoking the component in a template as shown above is considered part of its public API. Extending from it (subclassing) is generally not supported, and may break at any time.*

  @class Collapse
  @namespace Components
  @extends Glimmer.Component
  @public
*/
class Collapse extends Component {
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
  * Collapsed/expanded state
  *
  * @property collapsed
  * @type boolean
  * @default true
  * @public
  */
  static {
    g(this.prototype, "collapsed", [arg], function () {
      return true;
    });
  }
  #collapsed = (i(this, "collapsed"), void 0);
  /**
  * True if this item is expanded
  *
  * @property active
  * @private
  */
  active = !this.collapsed;
  get collapse() {
    return !this.transitioning;
  }
  get showContent() {
    return this.collapse && this.active;
  }
  /**
  * true if the component is currently transitioning
  *
  * @property transitioning
  * @type boolean
  * @private
  */
  static {
    g(this.prototype, "transitioning", [tracked], function () {
      return false;
    });
  }
  #transitioning = (i(this, "transitioning"), void 0);
  static {
    g(this.prototype, "collapsedSize", [arg], function () {
      return 0;
    });
  }
  #collapsedSize = (i(this, "collapsedSize"), void 0);
  /**
  * The size of the element when collapsed. Defaults to 0.
  *
  * @property collapsedSize
  * @type number
  * @default 0
  * @public
  */
  static {
    g(this.prototype, "expandedSize", [arg], function () {
      return null;
    });
  }
  #expandedSize = (i(this, "expandedSize"), void 0);
  /**
  * The size of the element when expanded. When null the value is calculated automatically to fit the containing elements.
  *
  * @property expandedSize
  * @type number
  * @default null
  * @public
  */
  /**
  * Calculates a hash for style attribute.
  */
  get cssStyle() {
    if (isNone(this.collapseSize)) {
      return {};
    }
    return {
      [this.collapseDimension]: `${this.collapseSize}px`
    };
  }
  /**
  * Usually the size (height) of the element is only set while transitioning, and reseted afterwards. Set to true to always set a size.
  *
  * @property resetSizeWhenNotCollapsing
  * @type boolean
  * @default true
  * @private
  */
  resetSizeWhenNotCollapsing = true;
  /**
  * The direction (height/width) of the collapse animation.
  * When setting this to 'width' you should also define custom CSS transitions for the width property, as the Bootstrap
  * CSS does only support collapsible elements for the height direction.
  *
  * @property collapseDimension
  * @type string
  * @default 'height'
  * @public
  */
  static {
    g(this.prototype, "collapseDimension", [arg], function () {
      return 'height';
    });
  }
  #collapseDimension = (i(this, "collapseDimension"), void 0);
  static {
    g(this.prototype, "transitionDuration", [arg], function () {
      return 350;
    });
  }
  #transitionDuration = (i(this, "transitionDuration"), void 0);
  /**
  * The duration of the fade transition
  *
  * @property transitionDuration
  * @type number
  * @default 350
  * @public
  */
  static {
    g(this.prototype, "collapseSize", [tracked], function () {
      return null;
    });
  }
  #collapseSize = (i(this, "collapseSize"), void 0);
  /**
  * The action to be sent when the element is about to be hidden.
  *
  * @event onHide
  * @public
  */ /**
     * The action to be sent after the element has been completely hidden (including the CSS transition).
     *
     * @event onHidden
     * @public
     */ /**
        * The action to be sent when the element is about to be shown.
        *
        * @event onShow
        * @public
        */ /**
           * The action to be sent after the element has been completely shown (including the CSS transition).
           *
           * @event onShown
           * @public
           */ /**
              * Triggers the show transition
              *
              * @method show
              * @protected
              */
  show() {
    assert('Reference to collapse div element exists.', this._element);
    this.args.onShow?.();
    this.transitioning = true;
    this.active = true;
    this.collapseSize = this.collapsedSize;
    waitForTransitionEnd(this._element, this.transitionDuration).then(() => {
      if (this.isDestroyed) {
        return;
      }
      this.transitioning = false;
      if (this.resetSizeWhenNotCollapsing) {
        this.collapseSize = null;
      }
      this.args.onShown?.();
    });
    next(this, function () {
      if (!this.isDestroyed) {
        this.collapseSize = this.getExpandedSize('show');
      }
    });
  }
  /**
  * Get the size of the element when expanded
  *
  * @method getExpandedSize
  * @param action
  * @return {Number}
  * @private
  */
  getExpandedSize(action) {
    assert('Reference to collapse div element exists.', this._element);
    const expandedSize = this.expandedSize;
    if (expandedSize != null) {
      return expandedSize;
    }
    const collapseElement = this._element;
    const prefix = action === 'show' ? 'scroll' : 'offset';
    const measureProperty = `${prefix}${this.collapseDimension.substring(0, 1).toUpperCase()}${this.collapseDimension.substring(1)}`;
    return collapseElement[measureProperty];
  }
  /**
  * Triggers the hide transition
  *
  * @method hide
  * @protected
  */
  hide() {
    assert('Reference to collapse div element exists.', this._element);
    this.args.onHide?.();
    this.transitioning = true;
    this.active = false;
    this.collapseSize = this.getExpandedSize('hide');
    waitForTransitionEnd(this._element, this.transitionDuration).then(() => {
      if (this.isDestroyed) {
        return;
      }
      this.transitioning = false;
      if (this.resetSizeWhenNotCollapsing) {
        this.collapseSize = null;
      }
      this.args.onHidden?.();
    });
    next(this, function () {
      if (!this.isDestroyed) {
        this.collapseSize = this.collapsedSize;
      }
    });
  }
  _onCollapsedChange() {
    const collapsed = this.collapsed;
    const active = this.active;
    if (collapsed !== active) {
      return;
    }
    if (collapsed === false) {
      this.show();
    } else {
      this.hide();
    }
  }
  static {
    n(this.prototype, "_onCollapsedChange", [action]);
  }
  _updateCollapsedSize() {
    if (!this.resetSizeWhenNotCollapsing && this.collapsed && !this.transitioning) {
      this.collapseSize = this.collapsedSize;
    }
  }
  static {
    n(this.prototype, "_updateCollapsedSize", [action]);
  }
  _updateExpandedSize() {
    if (!this.resetSizeWhenNotCollapsing && !this.collapsed && !this.transitioning) {
      this.collapseSize = this.expandedSize;
    }
  }
  static {
    n(this.prototype, "_updateExpandedSize", [action]);
  }
  static {
    setComponentTemplate(precompileTemplate("<div class=\"{{if this.collapse \"collapse\"}}\n    {{if this.transitioning \"collapsing\"}}\n    {{if this.showContent \"show\"}}\" ...attributes {{this.trackMainNode}} {{style_ this.cssStyle}} {{didUpdate this._onCollapsedChange this.collapsed}} {{didUpdate this._updateCollapsedSize this.collapsedSize}} {{didUpdate this._updateExpandedSize this.expandedSize}}>\n  {{yield}}\n</div>", {
      strictMode: true,
      scope: () => ({
        style_,
        didUpdate
      })
    }), this);
  }
}

export { Collapse as default };
//# sourceMappingURL=bs-collapse.js.map
