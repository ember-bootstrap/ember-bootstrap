import { module, test } from 'qunit';
import { setupRenderingTest } from 'ember-qunit';
import { render } from '@ember/test-helpers';
import setupNoDeprecations from '../../../../helpers/setup-no-deprecations';
import BsFormElementFeedbackIcon from 'ember-bootstrap/components/bs-form/element/feedback-icon';

module(
  'Integration | Component | bs form/element/feedback icon',
  function (hooks) {
    setupRenderingTest(hooks);
    setupNoDeprecations(hooks);

    test('is empty by default', async function (assert) {
      await render(
        <template><BsFormElementFeedbackIcon @show={{false}} /></template>,
      );

      assert.dom('.form-control-feedback').doesNotExist();
    });

    test('shows icon', async function (assert) {
      await render(
        <template>
          <BsFormElementFeedbackIcon @show={{true}} @iconName="foo" />
        </template>,
      );

      assert.dom('.form-control-feedback.foo').exists({ count: 1 });
    });
  },
);
