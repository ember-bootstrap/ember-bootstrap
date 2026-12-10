import { action } from '@ember/object';
import Component from '@glimmer/component';
import TitleTemplate from './title-template.gts';
import type { TitleSignature } from './title-signature.ts';

export type { TitleSignature } from './title-signature.ts';
/**
 Component for an accordion item title.

 See [Components.Accordion](Components.Accordion.html) for examples.

 @class AccordionItemTitle
 @namespace Components
 @extends Glimmer.Component
 @public
 */
export default class AccordionItemTitle extends Component<TitleSignature> {
  /**
   * @property collapsed
   * @type boolean
   * @public
   */

  /**
   * @property disabled
   * @type boolean
   * @private
   */

  /**
   * @event onClick
   * @public
   */

  @action
  handleClick(e: Event) {
    e.preventDefault();
    if (!this.args.disabled) {
      this.args.onClick?.();
    }
  }

  <template>
    <TitleTemplate
      @controls={{@controls}}
      @collapsed={{@collapsed}}
      @disabled={{@disabled}}
      @onClick={{this.handleClick}}
      ...attributes
    >
      {{yield}}
    </TitleTemplate>
  </template>
}
