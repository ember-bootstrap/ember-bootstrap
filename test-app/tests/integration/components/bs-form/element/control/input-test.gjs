import { module, test } from 'qunit';
import { setupRenderingTest } from 'ember-qunit';
import { render } from '@ember/test-helpers';
import setupNoDeprecations from '../../../../../helpers/setup-no-deprecations';
import BsFormElementControlInput from 'ember-bootstrap/components/bs-form/element/control/input';

module(
  'Integration | Component | bs form/element/control/input',
  function (hooks) {
    setupRenderingTest(hooks);
    setupNoDeprecations(hooks);

    test('it renders', async function (assert) {
      await render(<template><BsFormElementControlInput /></template>);

      assert.dom('input[type=text]').exists({ count: 1 });
    });

    test('it sets value', async function (assert) {
      await render(
        <template><BsFormElementControlInput @value="FOO" /></template>,
      );

      assert.dom('input[type=text]').hasValue('FOO');
    });

    test('support size classes', async function (assert) {
      await render(
        <template><BsFormElementControlInput @size="lg" /></template>,
      );
      assert.dom('input').hasClass('form-control-lg', 'input has large class');

      await render(
        <template><BsFormElementControlInput @size="sm" /></template>,
      );
      assert.dom('input').hasClass('form-control-sm', 'input has small class');
    });
  },
);
