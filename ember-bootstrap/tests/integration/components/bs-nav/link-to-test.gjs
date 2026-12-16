import { module, test } from 'qunit';
import { setupRenderingTest } from 'ember-qunit';
import { render } from '@ember/test-helpers';
import { hash } from '@ember/helper';
import setupNoDeprecations from '../../../helpers/setup-no-deprecations';
import BsNav from 'ember-bootstrap/components/bs-nav';

module('Integration | Component | bs-nav/link-to', function (hooks) {
  setupRenderingTest(hooks);
  setupNoDeprecations(hooks);
  hooks.beforeEach(function () {
    this.owner.setupRouter();
  });

  module('<LinkTo> properties', function () {
    test('simple route link', async function (assert) {
      await render(
        <template>
          <BsNav as |nav|>
            <nav.item>
              <nav.link-to @route="index">Link</nav.link-to>
            </nav.item>
          </BsNav>
        </template>,
      );

      assert.dom('a').exists({ count: 1 });
      assert.dom('a').hasText('Link');
      assert.dom('a').hasAttribute('href', '/');
    });

    test('link with model', async function (assert) {
      await render(
        <template>
          <BsNav as |nav|>
            <nav.item>
              <nav.link-to
                @route="acceptance.link"
                @model="1"
                @query={{hash foo="bar"}}
              >Link</nav.link-to>
            </nav.item>
          </BsNav>
        </template>,
      );

      assert.dom('a').exists({ count: 1 });
      assert.dom('a').hasAttribute('href', '/acceptance/link/1?foo=bar');
    });

    test('link has nav-link class', async function (assert) {
      await render(
        <template>
          <BsNav as |nav|>
            <nav.item>
              <nav.link-to @route="index">Link</nav.link-to>
            </nav.item>
          </BsNav>
        </template>,
      );

      assert.dom('a').hasClass('nav-link');
    });

    test('disabled link', async function (assert) {
      await render(
        <template>
          <BsNav as |nav|>
            <nav.item>
              <nav.link-to @route="index" @disabled={{true}}>Link</nav.link-to>
            </nav.item>
          </BsNav>
        </template>,
      );
      assert.dom('a').hasClass('disabled');
    });
  });
});
