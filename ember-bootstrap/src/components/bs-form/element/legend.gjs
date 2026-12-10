import bootstrapClasses from '../../../utils/bootstrap-classes.ts';
import FormElementLabel from './label.gjs';
import bsSizeClass from '../../../helpers/bs-size-class.ts';

export default class FormElementLegend extends FormElementLabel {
  <template>
    {{! @glint-nocheck }}
    <legend
      class='{{if @invisibleLabel bootstrapClasses.screenReaderOnly}}
        {{@labelClass}}
        {{if this.isHorizontalAndNotCheckbox "col-form-label"}}
        {{if this.isHorizontal (bsSizeClass "col-form-label" @size)}}'
    >
      {{#if (has-block)}}
        {{yield}}
      {{/if}}
      {{@label}}
    </legend>
  </template>
}
