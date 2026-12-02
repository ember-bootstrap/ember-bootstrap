import { module } from 'qunit';
import { setupRenderingTest } from 'ember-qunit';
import { render } from '@ember/test-helpers';
import { test, versionDependent } from '../../../helpers/bootstrap';
import setupNoDeprecations from '../../../helpers/setup-no-deprecations';
import BsNavbarToggle from 'ember-bootstrap/components/bs-navbar/toggle';

module('Integration | Component | bs-navbar/toggle', function (hooks) {
  setupRenderingTest(hooks);
  setupNoDeprecations(hooks);

  test('it renders inline usage', async function (assert) {
    await render(<template><BsNavbarToggle /></template>);

    assert.dom('.navbar-toggler > span').hasClass('navbar-toggler-icon');
  });

  test('it renders block usage', async function (assert) {
    await render(
      <template>
        <BsNavbarToggle>
          template block text
        </BsNavbarToggle>
      </template>,
    );

    assert.dom('*').hasText('template block text');
  });

  test('it has correct markup', async function (assert) {
    await render(<template><BsNavbarToggle /></template>);

    assert
      .dom('button')
      .exists({ count: 1 }, 'there is exactly one button element');
    assert
      .dom('button')
      .hasClass(
        versionDependent('navbar-toggler'),
        'the toggle has the appropriate toggle class',
      );
    assert
      .dom('button')
      .hasClass('collapsed', 'the toggle has the collapsed class');
    assert
      .dom('button')
      .doesNotHaveClass('btn', 'the toggle is a simple button without .btn');
  });
});
