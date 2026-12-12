import BsButton from 'ember-bootstrap/components/bs-button';
import BsDropdown from 'ember-bootstrap/components/bs-dropdown';
import CodeSnippet from 'ember-bootstrap-docs/components/code-snippet';

<template>
  <div class="bs-example" data-test-fastboot-container>
    <!-- BEGIN-SNIPPET dropdown-demo -->
    <BsDropdown @htmlTag="span" as |dd|>
      <dd.toggle>
        Dropdown
        <span class="caret"></span>
      </dd.toggle>
      <dd.menu as |menu|>
        <menu.item>
          <menu.linkTo @route="index">Home</menu.linkTo>
        </menu.item>
        <menu.divider />
        <menu.item>
          <menu.linkTo @route="demo.dropdown">Dropdowns</menu.linkTo>
        </menu.item>
        <menu.divider />
        <menu.item>
          <a href="https://example.com" class="dropdown-item">External</a>
        </menu.item>
      </dd.menu>
    </BsDropdown>
    <BsDropdown @direction="up" @htmlTag="span" as |dd|>
      <dd.toggle>
        Dropup
        <span class="caret"></span>
      </dd.toggle>
      <dd.menu @align="right" as |menu|>
        <menu.item>
          <menu.linkTo @route="index">Home</menu.linkTo>
        </menu.item>
        <menu.divider />
        <menu.item>
          <menu.linkTo @route="demo.dropdown">Dropdowns</menu.linkTo>
        </menu.item>
      </dd.menu>
    </BsDropdown>
    <!-- END-SNIPPET -->
  </div>
  <div class="highlight">
    <CodeSnippet @name="dropdown-demo.gjs" />
  </div>
  <h2>
    Split button dropdowns
  </h2>
  <div class="bs-example">
    <!-- BEGIN-SNIPPET dropdown-split-button -->
    <BsDropdown class="btn-group" as |dd|>
      <BsButton @type="primary">Dropdown</BsButton>
      <dd.toggle @type="primary" class="dropdown-toggle-split">
        <span class="visually-hidden">Toggle Dropdown</span>
      </dd.toggle>
      <dd.menu as |menu|>
        <menu.item>
          <menu.linkTo @route="index">Home</menu.linkTo>
        </menu.item>
        <menu.item>
          <menu.linkTo @route="demo.dropdown">Dropdowns</menu.linkTo>
        </menu.item>
      </dd.menu>
    </BsDropdown>
    <!-- END-SNIPPET -->
  </div>
  <div class="highlight">
    <CodeSnippet @name="dropdown-split-button.gjs" />
  </div>
  <h2>
    Anchor as toggle
  </h2>
  <div class="bs-example">
    <!-- BEGIN-SNIPPET dropdown-anchor -->
    <BsDropdown @htmlTag="span" as |dd|>
      <dd.toggle @htmlTag="a">
        Dropdown
        <span class="caret"></span>
      </dd.toggle>
      <dd.menu as |menu|>
        <menu.item>
          <menu.linkTo @route="index">Home</menu.linkTo>
        </menu.item>
        <menu.item>
          <menu.linkTo @route="demo.dropdown">Dropdowns</menu.linkTo>
        </menu.item>
      </dd.menu>
    </BsDropdown>
    <!-- END-SNIPPET -->
  </div>
  <div class="highlight">
    <CodeSnippet @name="dropdown-anchor.gjs" />
  </div>
</template>
