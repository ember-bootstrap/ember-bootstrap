import Component from '@glimmer/component';
import { guidFor } from '@ember/object/internals';
import arg from '../../utils/decorators/arg.js';
import { macroCondition } from '@embroider/macros';
import { hash, uniqueId, fn } from '@ember/helper';
import bsDefault from '../../helpers/bs-default.js';
import bsNoopHelper from '../../helpers/bs-noop.js';
import AccordionItemTitle from './item/title.js';
import AccordionItemBody from './item/body.js';
import { precompileTemplate } from '@ember/template-compilation';
import { setComponentTemplate } from '@ember/component';
import { g, i } from 'decorator-transforms/runtime-esm';

/**
 A collapsible/expandable item within an accordion

 See [Components.Accordion](Components.Accordion.html) for examples.

 @class AccordionItem
 @namespace Components
 @extends Ember.Component
 @public
 */
class AccordionItem extends Component {
  static {
    g(this.prototype, "value", [arg], function () {
      return guidFor(this);
    });
  }
  #value = (i(this, "value"), void 0);
  /**
  * The title of the accordion item, displayed as a .panel-title element
  *
  * @property title
  * @type string
  * @public
  */
  /**
  * The value of the accordion item, which is used as the value of the `selected` property of the parent [Components.Accordion](Components.Accordion.html) component
  *
  * @property value
  * @public
  */
  /**
  * @property selected
  * @private
  */ /**
     * @property titleComponent
     * @type {String}
     * @private
     */ /**
        * @property bodyComponent
        * @type {String}
        * @private
        */ /**
           * @property collapsed
           * @type boolean
           * @readonly
           * @private
           */
  get collapsed() {
    return this.value !== this.args.selected;
  }
  /**
  * @property disabled
  * @type boolean
  * @public
  */ /**
     * Property for type styling
     *
     * For the available types see the [Bootstrap docs](https://getbootstrap.com/docs/4.3/components/navbar/#color-schemes)
     *
     * @property type
     * @type String
     * @default 'default'
     * @public
     */
  static {
    g(this.prototype, "type", [arg], function () {
      return 'default';
    });
  }
  #type = (i(this, "type"), void 0);
  get typeClass() {
    return `bg-${this.type}`;
  }
  /**
  * Reference to the parent `Components.Accordion` class.
  *
  * @property accordion
  * @private
  */ /**
     * @event onClick
     * @public
     */
  static {
    setComponentTemplate(precompileTemplate("{{#let (component (bsDefault @titleComponent AccordionItemTitle) collapsed=this.collapsed disabled=@disabled onClick=(fn (bsDefault @onClick bsNoop) this.value)) (component (bsDefault @bodyComponent AccordionItemBody) collapsed=this.collapsed) (uniqueId) (uniqueId) as |Title Body titleId collapsableId|}}\n  <div class=\"{{if @disabled \"disabled\"}}\n      {{this.typeClass}}\n      {{if (macroCondition (macroGetOwnConfig \"isBS4\")) \"card\" \"accordion-item\"}}\" ...attributes>\n    {{#if (has-block-params)}}\n      {{yield (hash title=Title body=Body)}}\n    {{else}}\n      <Title id={{titleId}} @controls={{collapsableId}}>\n        {{@title}}\n      </Title>\n      <Body @collapsableId={{collapsableId}} @describedby={{titleId}}>\n        {{yield (hash title=Title body=Body)}}\n      </Body>\n    {{/if}}\n  </div>\n{{/let}}", {
      strictMode: true,
      scope: () => ({
        bsDefault,
        AccordionItemTitle,
        fn,
        bsNoop: bsNoopHelper,
        AccordionItemBody,
        uniqueId,
        macroCondition,
        hash
      })
    }), this);
  }
}

export { AccordionItem as default };
//# sourceMappingURL=item.js.map
