import bootstrapClasses from '../../../../utils/bootstrap-classes.ts';
import { action } from '@ember/object';
import Control from '../control.js';
import { on } from '@ember/modifier';

/**

 @class FormElementControlSwitch
 @namespace Components
 @extends Components.FormElementControl
 @private
 */
export default class FormElementControlSwitch extends Control {
  @action
  handleClick(event) {
    this.args.onChange(event.target.checked);
  }

  <template>
    {{! @glint-nocheck }}
    <input
      type='checkbox'
      id={{@id}}
      disabled={{@disabled}}
      readonly={{@readonly}}
      aria-describedby={{@ariaDescribedBy}}
      checked={{@value}}
      class='{{bootstrapClasses.switchInput}} {{this.formValidationClass}}'
      ...attributes
      {{on 'click' this.handleClick}}
    />
  </template>
}
