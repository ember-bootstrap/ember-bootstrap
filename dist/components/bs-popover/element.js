import ContextualHelpElement from '../bs-contextual-help/element.js';
import { macroCondition, getOwnConfig } from '@embroider/macros';
import popperTooltip from 'ember-popper-modifier/modifiers/popper-tooltip';
import { precompileTemplate } from '@ember/template-compilation';
import { setComponentTemplate } from '@ember/component';

class PopoverElement extends ContextualHelpElement {
  /**
  * @property title
  * @type string
  * @public
  */
  arrowClass = macroCondition(getOwnConfig()?.isBS4 ?? false) ? 'arrow' : 'popover-arrow';
  placementClassPrefix = 'bs-popover-';
  offset = [0, 8];
  static {
    setComponentTemplate(precompileTemplate("{{!-- @glint-nocheck --}}\n{{#if @renderInPlace}}\n  <div class=\"popover\n      {{if this.fade \"fade\"}}\n      {{this.actualPlacementClass}}\n      {{if this.showHelp \"show\"}}\" role=\"tooltip\" ...attributes {{popperTooltip @popperTarget this.popperOptions}} {{this.trackPopperElement}}>\n    <div class={{this.arrowClass}}></div>\n    {{#if @title}}\n      <h3 class=\"popover-header\">{{@title}}</h3>\n    {{/if}}\n    <div class=\"popover-body\">{{yield}}</div>\n  </div>\n{{else}}\n  {{#in-element @destinationElement insertBefore=null}}\n    <div class=\"popover\n        {{if this.fade \"fade\"}}\n        {{this.actualPlacementClass}}\n        {{if this.showHelp \"show\"}}\" role=\"tooltip\" ...attributes {{popperTooltip @popperTarget this.popperOptions}} {{this.trackPopperElement}}>\n      <div class={{this.arrowClass}}></div>\n      {{#if @title}}\n        <h3 class=\"popover-header\">{{@title}}</h3>\n      {{/if}}\n      <div class=\"popover-body\">{{yield}}</div>\n    </div>\n  {{/in-element}}\n{{/if}}", {
      strictMode: true,
      scope: () => ({
        popperTooltip
      })
    }), this);
  }
}

export { PopoverElement as default };
//# sourceMappingURL=element.js.map
