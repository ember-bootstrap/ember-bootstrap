import { module, test } from 'qunit';
import { visit, currentURL } from '@ember/test-helpers';
import { setupApplicationTest } from 'ember-qunit';

module('Acceptance | getting started/upgrade to v7', function (hooks) {
  setupApplicationTest(hooks);

  test('visiting /getting-started/upgrade-to-v7', async function (assert) {
    await visit('/getting-started/upgrade-to-v7');

    assert.strictEqual(currentURL(), '/getting-started/upgrade-to-v7');
    assert.dom('h1').hasText('Upgrading from v6 to v7');
    assert.dom('table').exists('renders the requirements table');
  });
});
