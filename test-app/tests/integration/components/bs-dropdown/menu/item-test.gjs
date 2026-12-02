import { module, test } from 'qunit';
import { setupRenderingTest } from 'ember-qunit';
import { render } from '@ember/test-helpers';
import setupNoDeprecations from '../../../../helpers/setup-no-deprecations';
import BsDropdownMenuItem from 'ember-bootstrap/components/bs-dropdown/menu/item';

module('Integration | Component | bs-dropdown/menu/item', function (hooks) {
  setupRenderingTest(hooks);
  setupNoDeprecations(hooks);

  test('it has correct markup', async function (assert) {
    // Template block usage:
    await render(
      <template>
        <span>
          <BsDropdownMenuItem>
            template block text
          </BsDropdownMenuItem>
        </span>
      </template>,
    );

    assert.dom('span > div').doesNotExist('renders as no element');
    assert.dom('*').hasText('template block text');
  });
});
