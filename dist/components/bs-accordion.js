import { action } from '@ember/object';
import Component from '@glimmer/component';
import { tracked } from '@glimmer/tracking';
import AccordionItem from './bs-accordion/item.js';
import { hash } from '@ember/helper';
import { precompileTemplate } from '@ember/template-compilation';
import { setComponentTemplate } from '@ember/component';
import { g, i, n } from 'decorator-transforms/runtime-esm';

/**
  Bootstrap-style [accordion group](http://getbootstrap.com/javascript/#collapse-example-accordion),
  with collapsible/expandable items.

  ### Usage

  Use as a block level component with any number of yielded [Components.AccordionItem](Components.AccordionItem.html)
  components as children:

  ```handlebars
  <BsAccordion as |acc|>
    <acc.item @value={{1}} @title="First item">
      <p>Lorem ipsum...</p>
      <button {{on "click" (fn acc.change 2)}}>
        Next
      </button>
    </acc.item>
    <acc.item @value={{2}} @title="Second item">
      <p>Lorem ipsum...</p>
    </acc.item>
    <acc.item @value={{3}} @title="Third item">
      <p>Lorem ipsum...</p>
    </acc.item>
  </BsAccordion>
  ```

  In the example above the first accordion item utilizes the yielded `change` action to add some custom behaviour.

  *Note that only invoking the component in a template as shown above is considered part of its public API. Extending from it (subclassing) is generally not supported, and may break at any time.*

  @class Accordion
  @namespace Components
  @extends Glimmer.Component
  @public
*/
class Accordion extends Component {
  static {
    g(this.prototype, "_isSelected", [tracked], function () {
      return this.args.selected;
    });
  }
  #_isSelected = (i(this, "_isSelected"), void 0);
  /**
  * The value of the currently selected accordion item. Set this to change selection programmatically.
  *
  * When the selection is changed by user interaction this property will not update by using two-way bindings in order
  * to follow DDAU best practices. If you want to react to such changes, subscribe to the `onChange` action
  *
  * @property selected
  * @public
  */
  /**
  * @property itemComponent
  * @type {String}
  * @private
  */
  // Updates to `@selected` argument are observed implicitly. See `isSelected`
  // getter and setter for details.
  //
  // We should evaluate if we can refactor to localCopy decorator from the tracked-toolbox
  // to reduce complexity.
  //
  // eslint-disable-next-line ember/no-tracked-properties-from-args
  _isSelectedNonTracked = this.args.selected;
  _prevSelected = this.args.selected;
  get itemComponent() {
    return this.args.itemComponent ?? AccordionItem;
  }
  /**
  * The value of the currently selected accordion item
  *
  * @property isSelected
  * @private
  */
  get isSelected() {
    // ideally we would have used @localCopy here, but unfortunately this fails for Ember 3.16 in this special case
    // see https://github.com/pzuraq/tracked-toolbox/issues/17
    // So don't look at this, it is going to get ugly...
    // just consume this to invalidate the getter when this changes
    // eslint-disable-next-line @typescript-eslint/no-unused-expressions
    this._isSelected;
    if (this.args.selected && this._prevSelected !== this.args.selected) {
      // eslint-disable-next-line ember/no-side-effects
      this._isSelectedNonTracked = this._prevSelected = this.args.selected;
    }
    return this._isSelectedNonTracked;
  }
  set isSelected(value) {
    this._isSelectedNonTracked = value;
    this._isSelected = value;
  }
  /**
  * Action when the selected accordion item is about to be changed.
  *
  * You can return false to prevent changing the active item, and do that in your action by
  * setting the `selected` accordingly.
  *
  * @event onChange
  * @param newValue
  * @param oldValue
  * @public
  */
  doChange(newValue) {
    const oldValue = this.isSelected;
    if (oldValue === newValue) {
      newValue = null;
    }
    if (this.args.onChange?.(newValue, oldValue) !== false) {
      this.isSelected = newValue;
    }
  }
  static {
    n(this.prototype, "doChange", [action]);
  }
  static {
    setComponentTemplate(precompileTemplate("<div class=\"accordion\" ...attributes>\n  {{yield (hash item=(component this.itemComponent selected=this.isSelected onClick=this.doChange) change=this.doChange)}}\n</div>", {
      strictMode: true,
      scope: () => ({
        hash
      })
    }), this);
  }
}

export { Accordion as default };
//# sourceMappingURL=bs-accordion.js.map
