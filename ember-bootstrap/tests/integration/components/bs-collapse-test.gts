import { module } from 'qunit';
import { setupRenderingTest } from 'ember-qunit';
import { render, rerender, settled, waitFor } from '@ember/test-helpers';
import { tracked } from '@glimmer/tracking';
import { delay, test, visibilityClass } from '../../helpers/bootstrap';
import setupNoDeprecations from '../../helpers/setup-no-deprecations';
import a11yAudit from 'ember-a11y-testing/test-support/audit';
import { skipTransition } from 'ember-bootstrap/utils/transition-end';
import sinon from 'sinon';
import BsCollapse from 'ember-bootstrap/components/bs-collapse';

module('Integration | Component | bs-collapse', function (hooks) {
  setupRenderingTest(hooks);
  setupNoDeprecations(hooks);

  hooks.before(function () {
    skipTransition(false);
  });

  hooks.after(function () {
    skipTransition(undefined);
  });

  test('collapse has correct default markup', async function (assert) {
    await render(
      <template>
        <BsCollapse><p>Just some content</p></BsCollapse>
      </template>,
    );
    assert.dom('.collapse').exists('collapse has collapse class');
    assert
      .dom('.collapse')
      .hasNoClass(visibilityClass(), 'collapse does not have visibility class');
  });

  test('expanded collapse has correct default markup', async function (assert) {
    await render(
      <template>
        <BsCollapse @collapsed={{false}}><p>Just some content</p></BsCollapse>
      </template>,
    );
    assert.dom('.collapse').hasClass('collapse', 'collapse has collapse class');
    assert
      .dom('.collapse')
      .hasClass(visibilityClass(), 'collapse has visibility class');
  });

  test('setting collapse to false expands this item', async function (assert) {
    const showAction = sinon.spy();
    const shownAction = sinon.spy();
    class State {
      @tracked collapsed = true;
    }
    const state = new State();

    await render(
      <template>
        <BsCollapse
          @collapsed={{state.collapsed}}
          @onShow={{showAction}}
          @onShown={{shownAction}}
        ><p>Just some content</p></BsCollapse>
      </template>,
    );
    state.collapsed = false;
    await rerender();

    assert.ok(showAction.calledOnce, 'onShow action has been called');
    assert.notOk(shownAction.called, 'onShown action has not been called');
    assert
      .dom('.collapsing')
      .exists('collapse has collapsing class while transition is running');

    // wait for transitions to complete
    await settled();
    assert.ok(shownAction.calledOnce, 'onShown action has been called');
    assert.dom('.collapse').exists('collapse has collapse class');
    assert
      .dom('.collapse')
      .hasClass(visibilityClass(), 'collapse has visibility class');
  });

  test('setting collapse to true collapses this item', async function (assert) {
    const hideAction = sinon.spy();
    const hiddenAction = sinon.spy();
    class State {
      @tracked collapsed = false;
    }
    const state = new State();

    await render(
      <template>
        <BsCollapse
          @collapsed={{state.collapsed}}
          @onHide={{hideAction}}
          @onHidden={{hiddenAction}}
        ><p>Just some content</p></BsCollapse>
      </template>,
    );
    state.collapsed = true;
    await rerender();

    assert.ok(hideAction.calledOnce, 'onHide action has been called');
    assert.notOk(hiddenAction.called, 'onHidden action has not been called');
    assert
      .dom('.collapsing')
      .exists('collapse has collapsing class while transition is running');

    // wait for transitions to complete
    await settled();
    assert.ok(hiddenAction.calledOnce, 'onHidden action has been called');
    assert.dom('.collapse').exists('collapse has collapse class');
    assert.dom('.collapse').hasNoClass('in', 'collapse does not have in class');
  });

  test('after collapsing/expanding height/width is set correctly ', async function (assert) {
    class State {
      @tracked collapsed = true;
    }
    const state = new State();

    await render(
      <template>
        <BsCollapse
          @expandedSize={{200}}
          @transitionDuration={{200}}
          @collapsed={{state.collapsed}}
        ><p>Just some content</p></BsCollapse>
      </template>,
    );
    state.collapsed = false;

    await waitFor('.collapsing[style*=height]');
    await delay(100);

    assert.dom('.collapsing').hasAttribute('style', 'height: 200px;');

    await waitFor('.collapse');

    assert.dom('.collapse').hasAttribute('style', '');
  });

  test('it passes accessibility checks', async function (assert) {
    await render(
      <template>
        <button type="button">Test</button><BsCollapse><p>Just some content</p></BsCollapse>
      </template>,
    );

    await a11yAudit();
    assert.ok(true, 'A11y audit passed');
  });
});
