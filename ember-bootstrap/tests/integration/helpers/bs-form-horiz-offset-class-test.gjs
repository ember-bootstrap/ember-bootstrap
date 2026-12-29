import { module, test } from 'qunit';
import { setupRenderingTest } from 'ember-qunit';
import { render } from '@ember/test-helpers';
import bsFormHorizOffsetClass from 'ember-bootstrap/helpers/bs-form-horiz-offset-class';

module('Integration | Helper | bs-form-horiz-offset-class', function (hooks) {
  setupRenderingTest(hooks);

  test('it renders', async function (assert) {
    await render(<template>{{bsFormHorizOffsetClass "col-md-1"}}</template>);
    assert.dom(this.element).hasText('offset-md-1');

    await render(<template>{{bsFormHorizOffsetClass "col-md-3"}}</template>);
    assert.dom(this.element).hasText('offset-md-3');
  });
});
