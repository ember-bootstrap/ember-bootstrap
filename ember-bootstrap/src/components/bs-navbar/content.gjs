import BsCollapse from '../bs-collapse.gts';

<template>
  {{! @glint-nocheck }}
  {{#if @alwaysExpanded}}
    <div ...attributes>{{yield}}</div>
  {{else}}
    <BsCollapse
      @collapsed={{@collapsed}}
      @onHidden={{@onHidden}}
      @onShown={{@onShown}}
      class='navbar-collapse'
      ...attributes
    >
      {{yield}}
    </BsCollapse>
  {{/if}}
</template>
