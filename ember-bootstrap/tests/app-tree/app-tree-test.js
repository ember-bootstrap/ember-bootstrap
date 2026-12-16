import { module, skip, test } from 'qunit';
import { setupTest } from 'ember-qunit';
import testEnvironment from '../helpers/test-environment';

/*
 * ember-bootstrap only re-exports its main components into the app tree, so
 * they can be used by name in loose-mode templates (e.g. `<BsButton>`). All
 * other components, helpers and modifiers are private implementation details.
 * Apps that need them must import them explicitly.
 */
const PUBLIC_COMPONENTS = [
  'bs-accordion',
  'bs-alert',
  'bs-button',
  'bs-button-group',
  'bs-carousel',
  'bs-collapse',
  'bs-dropdown',
  'bs-form',
  'bs-list-group',
  'bs-modal',
  'bs-modal-simple',
  'bs-nav',
  'bs-navbar',
  'bs-popover',
  'bs-progress',
  'bs-spinner',
  'bs-tab',
  'bs-tooltip',
];

const PRIVATE_COMPONENTS = [
  'bs-accordion/item',
  'bs-accordion/item/body',
  'bs-accordion/item/title',
  'bs-button-group/button',
  'bs-carousel/slide',
  'bs-dropdown/button',
  'bs-dropdown/menu',
  'bs-dropdown/menu/divider',
  'bs-dropdown/menu/item',
  'bs-dropdown/toggle',
  'bs-form/element',
  'bs-form/element/control',
  'bs-form/element/control/checkbox',
  'bs-form/element/control/input',
  'bs-form/element/control/radio',
  'bs-form/element/control/switch',
  'bs-form/element/control/textarea',
  'bs-form/element/errors',
  'bs-form/element/feedback-icon',
  'bs-form/element/help-text',
  'bs-form/element/label',
  'bs-form/element/layout/horizontal',
  'bs-form/element/layout/horizontal/checkbox',
  'bs-form/element/layout/inline',
  'bs-form/element/layout/inline/checkbox',
  'bs-form/element/layout/vertical',
  'bs-form/element/layout/vertical/checkbox',
  'bs-form/element/legend',
  'bs-link-to',
  'bs-list-group/item',
  'bs-modal/body',
  'bs-modal/dialog',
  'bs-modal/footer',
  'bs-modal/header',
  'bs-modal/header/close',
  'bs-modal/header/title',
  'bs-nav/item',
  'bs-navbar/content',
  'bs-navbar/link-to',
  'bs-navbar/nav',
  'bs-navbar/toggle',
  'bs-popover/element',
  'bs-progress/bar',
  'bs-tab/pane',
  'bs-tooltip/element',
];

const PRIVATE_HELPERS = [
  'bs-contains',
  'bs-default',
  'bs-eq',
  'bs-form-horiz-input-class',
  'bs-form-horiz-offset-class',
  'bs-noop',
  'bs-size-class',
  'bs-type-class',
];

const PRIVATE_MODIFIERS = ['bs-conditional-attribute'];

module('Unit | app tree re-exports', function (hooks) {
  setupTest(hooks);

  // Embroider's optimized mode resolves components statically at build time and
  // does not register app tree components which are not used in any template.
  // Hence they cannot be looked up at runtime in that mode.
  const testPublic = testEnvironment.staticComponents ? skip : test;

  for (const name of PUBLIC_COMPONENTS) {
    testPublic(
      `main component ${name} is available in the app tree`,
      function (assert) {
        assert.ok(
          this.owner.resolveRegistration(`component:${name}`),
          `component:${name} can be resolved`,
        );
      },
    );
  }

  test('private components are not available in the app tree', function (assert) {
    for (const name of PRIVATE_COMPONENTS) {
      assert.notOk(
        this.owner.resolveRegistration(`component:${name}`),
        `component:${name} cannot be resolved`,
      );
    }
  });

  test('private helpers are not available in the app tree', function (assert) {
    for (const name of PRIVATE_HELPERS) {
      assert.notOk(
        this.owner.resolveRegistration(`helper:${name}`),
        `helper:${name} cannot be resolved`,
      );
    }
  });

  test('private modifiers are not available in the app tree', function (assert) {
    for (const name of PRIVATE_MODIFIERS) {
      assert.notOk(
        this.owner.resolveRegistration(`modifier:${name}`),
        `modifier:${name} cannot be resolved`,
      );
    }
  });
});
