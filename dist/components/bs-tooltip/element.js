import ContextualHelpElement from '../bs-contextual-help/element.js';
import { macroCondition, getOwnConfig } from '@embroider/macros';
import popperTooltip from 'ember-popper-modifier/modifiers/popper-tooltip';
import { precompileTemplate } from '@ember/template-compilation';
import { setComponentTemplate } from '@ember/component';

/**
 Internal component for tooltip's markup. Should not be used directly.

 @class TooltipElement
 @namespace Components
 @extends Components.ContextualHelpElement
 @private
 */
class TooltipElement extends ContextualHelpElement {
  arrowClass = macroCondition(getOwnConfig()?.isBS4 ?? false) ? 'arrow' : 'tooltip-arrow';
  placementClassPrefix = 'bs-tooltip-';
  offset = [0, 6];
  static {
    setComponentTemplate(precompileTemplate("{{!-- @glint-nocheck --}}\n{{#if @renderInPlace}}\n  <div class=\"tooltip\n      {{if this.fade \"fade\"}}\n      {{this.actualPlacementClass}}\n      {{if this.showHelp \"show\"}}\" role=\"tooltip\" ...attributes {{popperTooltip @popperTarget this.popperOptions}} {{this.trackPopperElement}}>\n    <div class={{this.arrowClass}}></div>\n    <div class=\"tooltip-inner\">\n      {{yield}}\n    </div>\n  </div>\n{{else}}\n  {{#in-element @destinationElement insertBefore=null}}\n    <div class=\"tooltip\n        {{if this.fade \"fade\"}}\n        {{this.actualPlacementClass}}\n        {{if this.showHelp \"show\"}}\" role=\"tooltip\" ...attributes {{popperTooltip @popperTarget this.popperOptions}} {{this.trackPopperElement}}>\n      <div class={{this.arrowClass}}></div>\n      <div class=\"tooltip-inner\">\n        {{yield}}\n      </div>\n    </div>\n  {{/in-element}}\n{{/if}}", {
      strictMode: true,
      scope: () => ({
        popperTooltip
      })
    }), this);
  }
}

export { TooltipElement as default };
//# sourceMappingURL=element.js.map
