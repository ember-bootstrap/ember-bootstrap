import { module, test } from 'qunit';
import { setupRenderingTest } from 'ember-qunit';
import { render } from '@ember/test-helpers';
import { formHelpTextClass } from '../../../../helpers/bootstrap';
import setupNoDeprecations from '../../../../helpers/setup-no-deprecations';
import BsFormElementHelpText from 'ember-bootstrap/components/bs-form/element/help-text';

module('Integration | Component | bs form/element/help text', function (hooks) {
  setupRenderingTest(hooks);
  setupNoDeprecations(hooks);

  test('it renders help text', async function (assert) {
    await render(
      <template><BsFormElementHelpText @text="foo bar" /></template>,
    );

    assert.dom(`.${formHelpTextClass()}`).exists();
    assert.dom('*').hasText('foo bar');
  });
});
