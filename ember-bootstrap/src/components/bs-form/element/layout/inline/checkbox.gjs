import bootstrapClasses from '../../../../../utils/bootstrap-classes.ts';
import bsEq from '../../../../../helpers/bs-eq.ts';

<template>
  {{! @glint-nocheck }}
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
</template>
