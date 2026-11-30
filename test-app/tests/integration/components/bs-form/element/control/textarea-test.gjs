import { module, test } from 'qunit';
import { setupRenderingTest } from 'ember-qunit';
import { render } from '@ember/test-helpers';
import setupNoDeprecations from '../../../../../helpers/setup-no-deprecations';
import BsFormElementControlTextarea from 'ember-bootstrap/components/bs-form/element/control/textarea';

module(
  'Integration | Component | bs form/element/control/textarea',
  function (hooks) {
    setupRenderingTest(hooks);
    setupNoDeprecations(hooks);

    test('it renders', async function (assert) {
      await render(<template><BsFormElementControlTextarea /></template>);

      assert.dom('textarea').exists({ count: 1 });
    });
  },
);
