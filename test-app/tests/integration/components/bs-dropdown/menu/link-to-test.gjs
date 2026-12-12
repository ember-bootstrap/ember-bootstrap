import { module, test } from 'qunit';
import { setupRenderingTest } from 'ember-qunit';
import { click, render } from '@ember/test-helpers';
import { hash } from '@ember/helper';
import setupNoDeprecations from '../../../../helpers/setup-no-deprecations';
import BsDropdown from 'ember-bootstrap/components/bs-dropdown';

module('Integration | Component | bs-dropdown/menu/link-to', function (hooks) {
  setupRenderingTest(hooks);
  setupNoDeprecations(hooks);

  hooks.beforeEach(function () {
    this.owner.setupRouter();
  });

  test('it has correct markup', async function (assert) {
    await render(
      <template>
        <BsDropdown as |dd|>
          <dd.toggle>Dropdown</dd.toggle>
          <dd.menu as |menu|>
            <menu.item><menu.link-to @route="index">template block text</menu.link-to></menu.item>
          </dd.menu>
        </BsDropdown>
      </template>,
    );
    await click('button');

    assert.dom('a').hasText('template block text');
    assert
      .dom('a.dropdown-item')
      .exists(
        { count: 1 },
        'renders as plain element with dropdown item class',
      );
  });

  module('<LinkTo> properties', function () {
    test('simple route link', async function (assert) {
      await render(
        <template>
          <BsDropdown as |dd|>
            <dd.toggle>Dropdown</dd.toggle>
            <dd.menu as |menu|>
              <menu.item><menu.link-to
                  @route="index"
                >Link</menu.link-to></menu.item>
            </dd.menu>
          </BsDropdown>
        </template>,
      );
      await click('button');

      assert.dom('a').exists({ count: 1 });
      assert.dom('a').hasText('Link');
      assert.dom('a').hasAttribute('href', '/');
    });

    test('link with model', async function (assert) {
      await render(
        <template>
          <BsDropdown as |dd|>
            <dd.toggle>Dropdown</dd.toggle>
            <dd.menu as |menu|>
              <menu.item><menu.link-to
                  @route="acceptance.link"
                  @model="1"
                  @query={{hash foo="bar"}}
                >Link</menu.link-to></menu.item>
            </dd.menu>
          </BsDropdown>
        </template>,
      );
      await click('button');

      assert.dom('a').exists({ count: 1 });
      assert.dom('a').hasAttribute('href', '/acceptance/link/1?foo=bar');
    });

    test('disabled link', async function (assert) {
      await render(
        <template>
          <BsDropdown as |dd|>
            <dd.toggle>Dropdown</dd.toggle>
            <dd.menu as |menu|>
              <menu.item><menu.link-to
                  @route="index"
                  @disabled={{true}}
                >Link</menu.link-to></menu.item>
            </dd.menu>
          </BsDropdown>
        </template>,
      );
      await click('button');

      assert.dom('a').hasClass('disabled');
    });
  });
});
