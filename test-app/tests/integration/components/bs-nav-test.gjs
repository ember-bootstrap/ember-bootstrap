import { module } from 'qunit';
import { setupRenderingTest } from 'ember-qunit';
import { click, render } from '@ember/test-helpers';
import { test } from '../../helpers/bootstrap';
import setupNoDeprecations from '../../helpers/setup-no-deprecations';
import a11yAudit from 'ember-a11y-testing/test-support/audit';
import BsNav from 'ember-bootstrap/components/bs-nav';

module('Integration | Component | bs-nav', function (hooks) {
  setupRenderingTest(hooks);
  setupNoDeprecations(hooks);

  test('it has correct markup', async function (assert) {
    // Template block usage:
    await render(
      <template>
        <BsNav>
          template block text
        </BsNav>
      </template>,
    );

    assert.dom('*').hasText('template block text', 'Shows block content');
    assert.dom('ul').exists({ count: 1 }, 'it is an unordered list');
    assert.dom('ul').hasClass('nav', 'has nav class');
  });

  test('it supports bootstrap options', async function (assert) {
    // Template block usage:
    await render(
      <template>
        <BsNav
          @justified={{true}}
          @stacked={{true}}
          @fill={{true}}
          @type="pills"
        />
      </template>,
    );

    assert.dom('ul').hasClass('nav-pills', 'has pills class');
    assert.dom('ul').hasClass('nav-justified', 'has justified class');
    assert.dom('ul').hasClass('nav-fill', 'has fill class');
    assert.dom('ul').hasClass('flex-column', 'has stacked class');
  });

  test('it exposes contextual components', async function (assert) {
    this.owner.setupRouter();

    await render(
      <template>
        <BsNav as |nav|>
          <nav.item>
            <nav.link-to @route="application">Dummy</nav.link-to>
          </nav.item>
          <nav.item>
            <nav.linkTo @route="application">Dummy</nav.linkTo>
          </nav.item>
          <nav.dropdown as |dd|>
            <dd.toggle>Dropdown <span class="caret"></span></dd.toggle>
            <dd.menu as |ddm|>
              <ddm.item><ddm.link-to
                  @route="index"
                >Home</ddm.link-to></ddm.item>
            </dd.menu>
          </nav.dropdown>
        </BsNav>
      </template>,
    );

    assert.dom('.nav').exists({ count: 1 }, 'it has the nav');
    assert.dom('.nav > li').exists({ count: 3 }, 'it has the nav item');
    assert
      .dom('.nav > li > a[href="/"]')
      .exists({ count: 2 }, 'it has the nav link');
    assert
      .dom('.nav > li.dropdown')
      .exists({ count: 1 }, 'it has a dropdown as a nav item');
    assert
      .dom('.nav > li.dropdown')
      .hasClass('nav-item', 'dropdown has nav-item class');

    await click('.nav a.dropdown-toggle');
    assert.strictEqual(
      this.element.querySelector('.nav > li.dropdown .dropdown-menu').style
        .length,
      0,
      'Dynamic positioning not applied when inNav is set to true',
    );
  });

  test('navigation dropdown can render links before opening', async function (assert) {
    this.owner.setupRouter();

    await render(
      <template>
        <BsNav as |nav|>
          <nav.dropdown as |dd|>
            <dd.toggle>Dropdown</dd.toggle>
            <dd.menu @renderWhenClosed={{true}} as |ddm|>
              <ddm.item><ddm.linkTo @route="index">Home</ddm.linkTo></ddm.item>
            </dd.menu>
          </nav.dropdown>
        </BsNav>
      </template>,
    );

    const menu = '.nav > li.dropdown .dropdown-menu';
    assert.dom(`${menu} a[href="/"]`).hasText('Home');
    assert.dom(menu).doesNotHaveClass('show').isNotVisible();

    await click('.nav a.dropdown-toggle');
    assert.dom(menu).hasClass('show').isVisible();
    await click('.nav a.dropdown-toggle');
    assert.dom(`${menu} a[href="/"]`).exists();
    assert.dom(menu).doesNotHaveClass('show').isNotVisible();
  });

  test('it passes accessibility checks', async function (assert) {
    this.owner.setupRouter();

    await render(
      <template>
        <BsNav as |nav|>
          <nav.item>
            <nav.link-to @route="application">Dummy</nav.link-to>
          </nav.item>
          <nav.item>
            <nav.linkTo @route="application">Dummy</nav.linkTo>
          </nav.item>
          <nav.dropdown as |dd|>
            <dd.toggle>Dropdown <span class="caret"></span></dd.toggle>
            <dd.menu as |ddm|>
              <ddm.item>{{#ddm.link-to "index"}}Home{{/ddm.link-to}}</ddm.item>
            </dd.menu>
          </nav.dropdown>
        </BsNav>
      </template>,
    );

    await a11yAudit();
    assert.ok(true, 'A11y audit passed');
  });
});
