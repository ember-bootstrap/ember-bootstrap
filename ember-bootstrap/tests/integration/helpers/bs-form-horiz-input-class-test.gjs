import { module, test } from 'qunit';
import { setupRenderingTest } from 'ember-qunit';
import { render } from '@ember/test-helpers';
import bsFormHorizInputClass from 'ember-bootstrap/helpers/bs-form-horiz-input-class';

module('Integration | Helper | bs-form-horiz-input-class', function (hooks) {
  setupRenderingTest(hooks);

  test('it computes matching class', async function (assert) {
    await render(<template>{{bsFormHorizInputClass "col-md-1"}}</template>);
    assert.dom(this.element).hasText('col-md-11');

    await render(<template>{{bsFormHorizInputClass "col-md-3"}}</template>);
    assert.dom(this.element).hasText('col-md-9');
  });
});
