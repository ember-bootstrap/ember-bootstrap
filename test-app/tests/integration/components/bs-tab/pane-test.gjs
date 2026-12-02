import { module } from 'qunit';
import { setupRenderingTest } from 'ember-qunit';
import { render, rerender, settled } from '@ember/test-helpers';
import { tracked } from '@glimmer/tracking';
import {
  test,
  testRequiringTransitions,
  visibilityClass,
} from '../../../helpers/bootstrap';
import setupNoDeprecations from '../../../helpers/setup-no-deprecations';
import BsTabPane from 'ember-bootstrap/components/bs-tab/pane';

module('Integration | Component | bs-tab/pane', function (hooks) {
  setupRenderingTest(hooks);
  setupNoDeprecations(hooks);

  test('it has correct markup', async function (assert) {
    await render(
      <template>
        <BsTabPane @fade={{true}} @activeId="pane1" @id="pane1">
          template block text
        </BsTabPane>
      </template>,
    );

    assert.dom('*').hasText('template block text', 'Shows block content');
    assert.dom('div.tab-pane').exists({ count: 1 }, 'has tab-pane class');
    assert.dom('div.tab-pane').hasClass('active', 'tab-pane has active class');
    assert
      .dom('div.tab-pane')
      .hasClass(visibilityClass(), 'tab-pane has visibility class');
  });

  test('it has correct markup when switching active pane and fade=false', async function (assert) {
    class State {
      @tracked activeId = null;
    }
    const state = new State();
    await render(
      <template>
        <BsTabPane @fade={{false}} @activeId={{state.activeId}} @id="pane1">
          template block text
        </BsTabPane>
      </template>,
    );

    assert
      .dom('div.tab-pane')
      .hasNoClass('fade', 'tab-pane does not have fade class');

    assert
      .dom('div.tab-pane')
      .hasNoClass('active', 'tab-pane does not have active class');
    assert
      .dom('div.tab-pane')
      .hasNoClass(visibilityClass(), 'tab-pane does not have visibility class');

    state.activeId = 'pane1';
    await rerender();
    assert.dom('div.tab-pane').hasClass('active', 'tab-pane has active class');
    assert
      .dom('div.tab-pane')
      .hasNoClass(visibilityClass(), 'tab-pane does not have visibility class');

    state.activeId = null;
    await rerender();
    assert
      .dom('div.tab-pane')
      .hasNoClass('active', 'tab-pane does not have active class');
    assert
      .dom('div.tab-pane')
      .hasNoClass(visibilityClass(), 'tab-pane does not have visibility class');
  });

  testRequiringTransitions(
    'it has correct markup when switching active pane and fade=true',
    async function (assert) {
      class State {
        @tracked activeId = null;
      }
      const state = new State();
      await render(
        <template>
          <BsTabPane @fade={{true}} @activeId={{state.activeId}} @id="pane1">
            template block text
          </BsTabPane>
        </template>,
      );

      assert.dom('div.tab-pane').hasClass('fade', 'tab-pane has fade class');
      assert
        .dom('div.tab-pane')
        .hasNoClass('active', 'tab-pane does not have active class');
      assert
        .dom('div.tab-pane')
        .hasNoClass(
          visibilityClass(),
          'tab-pane does not have visibility class',
        );

      state.activeId = 'pane1';
      await rerender();
      assert
        .dom('div.tab-pane')
        .hasNoClass('active', 'tab-pane does not have active class');
      assert
        .dom('div.tab-pane')
        .hasNoClass(
          visibilityClass(),
          'tab-pane does not have visibility class',
        );

      // wait for fade animation
      await settled();
      assert
        .dom('div.tab-pane')
        .hasClass('active', 'tab-pane has active class');
      assert
        .dom('div.tab-pane')
        .hasClass(visibilityClass(), 'tab-pane has visibility class');

      state.activeId = null;
      await rerender();
      assert
        .dom('div.tab-pane')
        .hasClass('active', 'tab-pane has active class');
      assert
        .dom('div.tab-pane')
        .hasNoClass(
          visibilityClass(),
          'tab-pane does not have visibility class',
        );

      // wait for fade animation
      await settled();
      assert
        .dom('div.tab-pane')
        .hasNoClass('active', 'tab-pane does not have active class');
      assert
        .dom('div.tab-pane')
        .hasNoClass(
          visibilityClass(),
          'tab-pane does not have visibility class',
        );
    },
  );
});
