import { module, test } from 'qunit';
import { setupRenderingTest } from 'ember-qunit';
import { render } from '@ember/test-helpers';
import setupNoDeprecations from '../../../helpers/setup-no-deprecations';
import BsNavbar from 'ember-bootstrap/components/bs-navbar';
import BsNavbarNav from 'ember-bootstrap/components/bs-navbar/nav';

module('Integration | Component | bs-navbar/nav', function (hooks) {
  setupRenderingTest(hooks);
  setupNoDeprecations(hooks);

  test('it renders', async function (assert) {
    await render(<template><BsNavbarNav /></template>);

    assert.dom('*').hasText('');

    // Template block usage:
    await render(
      <template>
        <BsNavbarNav>
          template block text
        </BsNavbarNav>
      </template>,
    );

    assert.dom('*').hasText('template block text');
  });

  test('it has correct markup', async function (assert) {
    await render(
      <template>
        <BsNavbarNav>
          Nav
        </BsNavbarNav>
      </template>,
    );

    assert.dom('*').hasText('Nav');
    assert
      .dom('.navbar-nav')
      .exists(
        { count: 1 },
        'there is only one element with the navbar-nav class',
      );
    assert
      .dom('.navbar-nav')
      .hasClass(
        'nav',
        'it has the nav class indicating it derives from bs-nav',
      );
  });

  test('it no longer supports the justified option', async function (assert) {
    await render(<template><BsNavbarNav @justified={{true}} /></template>);

    assert
      .dom('.navbar-justified')
      .doesNotExist('the justified class was not applied');
  });

  test('link has nav-link class', async function (assert) {
    this.owner.setupRouter();

    await render(
      <template>
        <BsNavbar as |navbar|>
          <navbar.nav as |nav|>
            <nav.item>
              <nav.link-to @route="index">Link</nav.link-to>
            </nav.item>
          </navbar.nav>
        </BsNavbar>
      </template>,
    );
    assert.dom('a').hasClass('nav-link');
  });

  test('link has href attribute', async function (assert) {
    this.owner.setupRouter();

    await render(
      <template>
        <BsNavbar as |navbar|>
          <navbar.nav as |nav|>
            <nav.item>
              <nav.link-to @route="acceptance.modal">Link</nav.link-to>
            </nav.item>
          </navbar.nav>
        </BsNavbar>
      </template>,
    );
    assert.dom('a').hasAttribute('href', '/acceptance/modal');
  });
});
