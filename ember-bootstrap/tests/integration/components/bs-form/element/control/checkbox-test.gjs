import { module, test } from 'qunit';
import { setupRenderingTest } from 'ember-qunit';
import { render } from '@ember/test-helpers';
import setupNoDeprecations from '../../../../../helpers/setup-no-deprecations';
import BsFormElementControlCheckbox from 'ember-bootstrap/components/bs-form/element/control/checkbox';

module(
  'Integration | Component | bs form/element/control/checkbox',
  function (hooks) {
    setupRenderingTest(hooks);
    setupNoDeprecations(hooks);

    test('it renders', async function (assert) {
      await render(<template><BsFormElementControlCheckbox /></template>);

      assert.dom('input[type=checkbox]').exists({ count: 1 });
    });

    test('component has form-check-input class', async function (assert) {
      await render(<template><BsFormElementControlCheckbox /></template>);
      assert
        .dom('input[type=checkbox]')
        .hasClass('form-check-input', 'component has form-check-input class');
    });
  },
);
