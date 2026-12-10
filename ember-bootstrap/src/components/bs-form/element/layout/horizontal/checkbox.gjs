import bootstrapClasses from '../../../../../utils/bootstrap-classes.ts';
import bsFormHorizInputClass from '../../../../../helpers/bs-form-horiz-input-class.js';
import bsFormHorizOffsetClass from '../../../../../helpers/bs-form-horiz-offset-class.js';
import bsEq from '../../../../../helpers/bs-eq.ts';

<template>
  {{! @glint-nocheck }}
  <div
    class='{{bsFormHorizInputClass @horizontalLabelGridClass}}
      {{bsFormHorizOffsetClass @horizontalLabelGridClass}}'
  >
    <div
      class='{{if
          (bsEq "switch" @controlType)
          bootstrapClasses.switchGroup
          "form-check"
        }}'
    >
      {{yield}}
      <@labelComponent />
      <@errorsComponent />
      <@helpTextComponent />
    </div>
  </div>
</template>
