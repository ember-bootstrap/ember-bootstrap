import { module, test } from 'qunit';
import { setupRenderingTest } from 'ember-qunit';
import { click, render, resetOnerror, setupOnerror } from '@ember/test-helpers';
import setupNoDeprecations from '../../../helpers/setup-no-deprecations';
import sinon from 'sinon';
import BsDropdown from 'ember-bootstrap/components/bs-dropdown';
import BsNav from 'ember-bootstrap/components/bs-nav';

module('Integration | Component | bs-dropdown/toggle', function (hooks) {
  setupRenderingTest(hooks);
  setupNoDeprecations(hooks);

  hooks.afterEach(function () {
    resetOnerror();
  });

  test('toggle is a button by default', async function (assert) {
    await render(
      <template>
        <BsDropdown as |dd|><dd.toggle>Test</dd.toggle></BsDropdown>
      </template>,
    );

    assert.dom('a').doesNotExist('no anchor is rendered');
    assert.dom('button').exists('toggle is a button by default');
    assert.dom('button').hasClass('btn', 'has btn class');
    assert.dom('button').hasClass('btn-secondary', 'has default type class');
    assert
      .dom('button')
      .hasClass('dropdown-toggle', 'has dropdown-toggle class');
    assert.dom('button').hasAttribute('type', 'button', 'has type=button');
  });

  test('toggle can be rendered as anchor', async function (assert) {
    await render(
      <template>
        <BsDropdown as |dd|><dd.toggle
            @htmlTag="a"
          >Test</dd.toggle></BsDropdown>
      </template>,
    );

    assert.dom('button').doesNotExist('no button is rendered');
    assert.dom('a').exists('toggle is an anchor');
    assert.dom('a').hasAttribute('href', '#', 'has href attribute');
    assert.dom('a').hasClass('btn', 'has btn class');
    assert.dom('a').hasClass('btn-secondary', 'has default type class');
    assert.dom('a').hasClass('dropdown-toggle', 'has dropdown-toggle class');
    assert.dom('a').doesNotHaveClass('nav-link', 'has no nav-link class');
    assert.dom('a').hasAttribute('role', 'button', 'has role=button');
  });

  test('toggle is an anchor with nav-link class within a nav', async function (assert) {
    await render(
      <template>
        <BsNav as |nav|>
          <nav.dropdown as |dd|><dd.toggle>Test</dd.toggle></nav.dropdown>
        </BsNav>
      </template>,
    );

    assert.dom('button').doesNotExist('no button is rendered');
    assert.dom('a.dropdown-toggle').exists('toggle is an anchor');
    assert.dom('a.dropdown-toggle').hasClass('nav-link', 'has nav-link class');
    assert
      .dom('a.dropdown-toggle')
      .doesNotHaveClass('btn', 'is not styled as button');
    assert
      .dom('a.dropdown-toggle')
      .doesNotHaveClass('btn-secondary', 'has no type class');
  });

  test('toggle can be rendered as button within a nav', async function (assert) {
    await render(
      <template>
        <BsNav as |nav|>
          <nav.dropdown as |dd|><dd.toggle
              @htmlTag="button"
            >Test</dd.toggle></nav.dropdown>
        </BsNav>
      </template>,
    );

    assert.dom('a.dropdown-toggle').doesNotExist('no anchor is rendered');
    assert.dom('button.dropdown-toggle').exists('toggle is a button');
  });

  test('toggle asserts unsupported htmlTag', async function (assert) {
    assert.expect(1);
    setupOnerror((error) => {
      assert.true(
        error.message.includes(
          '<BsDropdown> toggle only supports "button" and "a" as @htmlTag, got "div"',
        ),
        'throws assertion with helpful message',
      );
    });

    await render(
      <template>
        <BsDropdown as |dd|><dd.toggle
            @htmlTag="div"
          >Test</dd.toggle></BsDropdown>
      </template>,
    );
  });

  test('clicking toggle sends onClick action', async function (assert) {
    const onClick = sinon.stub();
    await render(
      <template>
        <BsDropdown as |dd|>
          <dd.toggle @onClick={{onClick}}>Test</dd.toggle>
        </BsDropdown>
      </template>,
    );
    await click('button');
    assert.ok(onClick.calledOnce, 'onClick action has been called.');
  });

  test('clicking toggle rendered as anchor sends onClick action', async function (assert) {
    const onClick = sinon.stub();
    await render(
      <template>
        <BsDropdown as |dd|>
          <dd.toggle @htmlTag="a" @onClick={{onClick}}>Test</dd.toggle>
        </BsDropdown>
      </template>,
    );
    await click('a');
    assert.ok(onClick.calledOnce, 'onClick action has been called.');
  });

  for (const htmlTag of ['button', 'a']) {
    test(`toggle rendered as ${htmlTag} supports button arguments`, async function (assert) {
      await render(
        <template>
          <BsDropdown as |dd|><dd.toggle
              @htmlTag={{htmlTag}}
              @type="primary"
              @size="lg"
              @active={{true}}
            >Test</dd.toggle></BsDropdown>
        </template>,
      );

      assert.dom(htmlTag).hasClass('btn', 'has btn class');
      assert.dom(htmlTag).hasClass('btn-primary', 'has type class');
      assert
        .dom(htmlTag)
        .doesNotHaveClass('btn-secondary', 'has no default type class');
      assert.dom(htmlTag).hasClass('btn-lg', 'has size class');
      assert.dom(htmlTag).hasClass('active', 'has active class');
    });

    test(`toggle rendered as ${htmlTag} supports outline argument`, async function (assert) {
      await render(
        <template>
          <BsDropdown as |dd|><dd.toggle
              @htmlTag={{htmlTag}}
              @type="danger"
              @outline={{true}}
            >Test</dd.toggle></BsDropdown>
        </template>,
      );

      assert
        .dom(htmlTag)
        .hasClass('btn-outline-danger', 'has outline type class');
      assert
        .dom(htmlTag)
        .doesNotHaveClass('btn-danger', 'has no solid type class');
    });

    test(`toggle rendered as ${htmlTag} supports link type`, async function (assert) {
      await render(
        <template>
          <BsDropdown as |dd|><dd.toggle
              @htmlTag={{htmlTag}}
              @type="link"
            >Test</dd.toggle></BsDropdown>
        </template>,
      );

      assert.dom(htmlTag).hasClass('btn-link', 'has link type class');
    });
  }
});
