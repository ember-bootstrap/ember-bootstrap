import { A } from '@ember/array';
import { module } from 'qunit';
import { setupRenderingTest } from 'ember-qunit';
import { render } from '@ember/test-helpers';
import { formFeedbackClass, test } from '../../../../helpers/bootstrap';
import setupNoDeprecations from '../../../../helpers/setup-no-deprecations';
import BsFormElementErrors from 'ember-bootstrap/components/bs-form/element/errors';

module('Integration | Component | bs form/element/errors', function (hooks) {
  setupRenderingTest(hooks);
  setupNoDeprecations(hooks);

  test('is empty by default', async function (assert) {
    const messages = ['foo', 'bar'];

    await render(
      <template>
        <BsFormElementErrors @show={{false}} @messages={{messages}} />
      </template>,
    );

    assert.dom(`.${formFeedbackClass()}`).doesNotExist();
  });

  test('shows first message', async function (assert) {
    const messages = A(['foo', 'bar']);

    await render(
      <template>
        <BsFormElementErrors @show={{true}} @messages={{messages}} />
      </template>,
    );

    assert.dom(`.${formFeedbackClass()}`).exists({ count: 1 });
    assert.dom(`.${formFeedbackClass()}`).hasText('foo');
  });

  test('shows multiple errors', async function (assert) {
    const messages = A(['foo', 'bar']);
    await render(
      <template>
        <BsFormElementErrors
          @messages={{messages}}
          @show={{true}}
          @showMultipleErrors={{true}}
        />
      </template>,
    );
    assert.dom(`.${formFeedbackClass()}`).exists({ count: 2 });
    assert.dom(`.${formFeedbackClass()}:first-child`).hasText('foo');
    assert.dom(`.${formFeedbackClass()}:last-child`).hasText('bar');
  });
});
