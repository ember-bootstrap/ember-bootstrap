import Component from '@glimmer/component';
import arg from '../utils/decorators/arg.js';
import bsSizeClass from '../helpers/bs-size-class.js';
import bsTypeClass from '../helpers/bs-type-class.js';
import { macroCondition } from '@embroider/macros';
import { precompileTemplate } from '@ember/template-compilation';
import { setComponentTemplate } from '@ember/component';
import { g, i } from 'decorator-transforms/runtime-esm';

/**
  Implements a [Spinner element](https://getbootstrap.com/docs/5.2/components/spinners/).

  ### Basic Usage

  ```hbs
  <BsSpinner/>
  <BsSpinner>Loading...</BsSpinner>
  ```

  The (optional) component's block will render as visually invisible but accessible text for assistive technology like screen readers.

  ### Advanced Usage

  ```hbs
  <BsSpinner @spinnerType="grow" @size="sm" @type="warning"/>
  ```

  ### Usage with `BsButton`

  ```hbs
  <BsButton @onClick={{this.download}} as |button|>
    Download
    {{#if button.isPending}}
      <BsSpinner @size="sm"/>
    {{/if}}
  </BsButton>
  ```

  @class Spinner
  @namespace Components
  @extends Glimmer.Component
  @public
*/
class BsSpinner extends Component {
  static {
    g(this.prototype, "spinnerType", [arg], function () {
      return 'border';
    });
  }
  #spinnerType = (i(this, "spinnerType"), void 0);
  /**
  * Property for size styling, set to 'sm'
  *
  * Also see the [Bootstrap docs](https://getbootstrap.com/docs/5.2/components/spinners/#size)
  *
  * @property size
  * @type String
  * @public
  */
  /**
  * Property for type styling
  *
  * For the available types see the [Bootstrap docs](https://getbootstrap.com/docs/5.2/components/spinners/#colors)
  *
  * @property type
  * @type String
  * @default 'primary'
  * @public
  */
  /**
  * Spinner type - 'border' or 'grow'
  *
  * @property spinnerType
  * @type string
  * @default 'border'
  * @public
  */
  get spinnerClass() {
    return `spinner-${this.spinnerType}`;
  }
  static {
    setComponentTemplate(precompileTemplate("<div class=\"{{this.spinnerClass}}\n    {{if @size (bsSizeClass this.spinnerClass @size)}}\n    {{bsTypeClass \"text\" @type default=\"primary\" outline=false}}\" role=\"status\" ...attributes>\n  {{#if (has-block)}}\n    <span class={{if (macroCondition (macroGetOwnConfig \"isBS4\")) \"sr-only\" \"visually-hidden\"}}>{{yield}}</span>\n  {{/if}}\n</div>", {
      strictMode: true,
      scope: () => ({
        bsSizeClass,
        bsTypeClass,
        macroCondition
      })
    }), this);
  }
}

export { BsSpinner as default };
//# sourceMappingURL=bs-spinner.js.map
