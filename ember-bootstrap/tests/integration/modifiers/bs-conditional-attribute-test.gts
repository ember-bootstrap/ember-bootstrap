import { module, test } from 'qunit';
import { setupRenderingTest } from 'ember-qunit';
import { render } from '@ember/test-helpers';
import bsConditionalAttribute from 'ember-bootstrap/modifiers/bs-conditional-attribute';

module('Integration | Modifier | bs-conditional-attribute', function (hooks) {
  setupRenderingTest(hooks);

  test('it adds the attribute when condition argument is `true`', async function (assert) {
    await render(
      <template>
        <button
          type="button"
          {{bsConditionalAttribute "disabled" true "true"}}
        ></button>
      </template>,
    );
    assert.dom('button').hasAttribute('disabled');

    await render(
      <template>
        <button type="button" {{bsConditionalAttribute "disabled" true ""}}>
        </button>
      </template>,
    );
    assert.dom('button').hasAttribute('disabled');
  });

  test('it does not add the attribute when condition argument is `false`', async function (assert) {
    await render(
      <template>
        <button
          type="button"
          {{bsConditionalAttribute "disabled" false "true"}}
        ></button>
      </template>,
    );
    assert.dom('button').doesNotHaveAttribute('disabled');
    assert.dom('button').isNotDisabled('disabled');
  });
});
