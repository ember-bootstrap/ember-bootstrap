import { module } from 'qunit';
import { setupRenderingTest } from 'ember-qunit';
import {
  click,
  find,
  render,
  rerender,
  settled,
  waitUntil,
} from '@ember/test-helpers';
import { on } from '@ember/modifier';
import { tracked } from '@glimmer/tracking';
import {
  defaultButtonClass,
  test,
  testForBootstrap,
} from '../../helpers/bootstrap';
import { defer } from '../../helpers/defer';
import setupNoDeprecations from '../../helpers/setup-no-deprecations';
import { setupAssertionsForErrorsNotHandledByEmberOnError } from '../../helpers/assert-errors';
import a11yAudit from 'ember-a11y-testing/test-support/audit';
import sinon from 'sinon';
import BsButton from 'ember-bootstrap/components/bs-button';

module('Integration | Component | bs-button', function (hooks) {
  setupRenderingTest(hooks);
  setupNoDeprecations(hooks);
  setupAssertionsForErrorsNotHandledByEmberOnError(hooks);

  test('button has correct default markup', async function (assert) {
    await render(
      <template>
        <BsButton>Test</BsButton>
      </template>,
    );

    assert.dom('button').hasClass('btn', 'button has btn class');
    assert
      .dom('button')
      .hasClass(defaultButtonClass(), 'button has type class');
  });

  test('button has correct size', async function (assert) {
    await render(
      <template>
        <BsButton @size="lg">Test</BsButton>
      </template>,
    );

    assert.dom('button').hasClass('btn-lg', 'button has size class');
  });

  test('button has correct type', async function (assert) {
    await render(
      <template>
        <BsButton @type="primary">Test</BsButton>
      </template>,
    );

    assert.dom('button').hasClass('btn', 'button has btn class');
    assert.dom('button').hasClass('btn-primary', 'button has type class');
    assert
      .dom('button')
      .doesNotHaveClass(
        'btn-outline-primary',
        'button does not have outline class',
      );
  });

  test('button can be active', async function (assert) {
    await render(
      <template>
        <BsButton @active={{true}}>Test</BsButton>
      </template>,
    );

    assert.dom('button').hasClass('active', 'button has active class');
  });

  testForBootstrap([3, 4], 'button can be block', async function (assert) {
    await render(
      <template>
        {{! template-lint-disable no-capital-arguments }}
        <BsButton @block={{true}}>Test</BsButton>
      </template>,
    );

    assert.dom('button').hasClass('btn-block', 'button has block class');
  });

  test('button has HTML attributes', async function (assert) {
    await render(
      <template>
        <BsButton
          id="test"
          disabled={{true}}
          title="title"
          type="submit"
        >Test</BsButton>
      </template>,
    );

    assert.equal(
      this.element.querySelector('button')?.getAttribute('id'),
      'test',
    );
    assert.equal(
      this.element.querySelector('button')?.getAttribute('disabled'),
      '',
    );
    assert.equal(
      this.element.querySelector('button')?.getAttribute('title'),
      'title',
    );
    // assert.equal(this.element.querySelector('button')?.getAttribute('type'), 'submit');
  });

  test('button has default label', async function (assert) {
    await render(<template><BsButton @defaultText="test" /></template>);
    assert.dom('button').hasText('test');
  });

  test('button has default type "button"', async function (assert) {
    await render(<template><BsButton /></template>);
    assert.equal(this.element.querySelector('button')?.type, 'button');
  });

  test('button with icon property shows icon', async function (assert) {
    await render(<template><BsButton @icon="fas fa-check" /></template>);

    assert.dom('button i').hasClass('fas');
    assert.dom('button i').hasClass('fa-check');
  });

  test('button with outline property shows as outline', async function (assert) {
    await render(
      <template><BsButton @type="primary" @outline={{true}} /></template>,
    );
    assert.dom('button').hasClass('btn-outline-primary');
    assert.dom('button').doesNotHaveClass('btn-primary');
  });

  test('button with iconActive and iconInactive properties shows icon depending on active state', async function (assert) {
    class State {
      @tracked active = false;
    }
    const state = new State();
    await render(
      <template>
        <BsButton
          @active={{state.active}}
          @iconInactive="fas fa-plus"
          @iconActive="fas fa-minus"
        />
      </template>,
    );

    assert.dom('button i').hasClass('fas');
    assert.dom('button i').hasClass('fa-plus');

    state.active = true;
    await rerender();

    assert.dom('button i').hasClass('fas');
    assert.dom('button i').hasClass('fa-minus');

    state.active = false;
    await rerender();

    assert.dom('button i').hasClass('fas');
    assert.dom('button i').hasClass('fa-plus');
  });

  test('clicking a button sends onClick action with "value" property as a parameter', async function (assert) {
    const clickAction = sinon.spy();
    await render(
      <template><BsButton @onClick={{clickAction}} @value="dummy" /></template>,
    );

    await click('button');
    assert.ok(
      clickAction.calledWith('dummy'),
      'onClick action has been called with button value',
    );
  });

  test('button text is changed according to button state', async function (assert) {
    let deferredClickAction = defer();
    const clickAction = () => {
      return deferredClickAction.promise as Promise<void>;
    };

    await render(
      <template>
        <BsButton
          @defaultText="default text"
          @pendingText="text for pending state"
          @fulfilledText="text for fulfilled state"
          @rejectedText="text for rejected state"
          @onClick={{clickAction}}
        />
      </template>,
    );
    assert.dom('button').hasText('default text');

    click('button');
    await waitUntil(() => {
      return find('button')?.textContent?.trim() === 'text for pending state';
    });

    deferredClickAction.resolve();
    await settled();
    assert.dom('button').hasText('text for fulfilled state');

    deferredClickAction = defer();
    click('button');
    await waitUntil(() => {
      return find('button')?.textContent?.trim() === 'text for pending state';
    });

    const expectedError = new Error('error thrown for testing');
    await assert.rejectsErrorNotHandledByEmberOnError?.(async () => {
      deferredClickAction.reject(expectedError);
      await settled();
    }, expectedError);
    assert.dom('button').hasText('text for rejected state');
  });

  test("button text remains to default if no state text wasn't set", async function (assert) {
    let deferredClickAction = defer();
    const clickAction = () => {
      return deferredClickAction.promise as Promise<void>;
    };

    await render(
      <template>
        <BsButton @defaultText="default text" @onClick={{clickAction}} />
      </template>,
    );
    assert.dom('button').hasText('default text');

    click('button');
    await waitUntil(() => {
      return find('button')?.textContent?.trim() === 'default text';
    });

    deferredClickAction.resolve();
    await settled();
    assert.dom('button').hasText('default text');

    deferredClickAction = defer();
    click('button');
    await waitUntil(() => {
      return find('button')?.textContent?.trim() === 'default text';
    });

    const expectedError = new Error('error thrown for testing');
    await assert.rejectsErrorNotHandledByEmberOnError?.(async () => {
      deferredClickAction.reject(expectedError);
      await settled();
    }, expectedError);
    assert.dom('button').hasText('default text');
  });

  test('setting reset to true resets button text', async function (assert) {
    const clickAction = () => {
      return Promise.resolve();
    };
    class State {
      @tracked reset?: boolean;
    }
    const state = new State();

    await render(
      <template>
        <BsButton
          @defaultText="default text"
          @fulfilledText="text for fulfilled state"
          @reset={{state.reset}}
          @onClick={{clickAction}}
        />
      </template>,
    );
    assert.dom('button').hasText('default text');

    await click('button');
    assert.dom('button').hasText('text for fulfilled state');

    state.reset = true;
    await rerender();
    assert.dom('button').hasText('default text');
  });

  test('button is disabled while in pending state', async function (assert) {
    const deferredClickAction = defer();
    const clickAction = () => {
      return deferredClickAction.promise as Promise<void>;
    };

    await render(<template><BsButton @onClick={{clickAction}} /></template>);
    assert.dom('button').isNotDisabled();

    await click('button');
    assert.dom('button').isDisabled();

    deferredClickAction.resolve();
    await settled();
    assert.dom('button').isNotDisabled();
  });

  test('button is not disabled while in pending state if preventConcurrency is false', async function (assert) {
    const deferredClickAction = defer();
    const clickAction = () => {
      return deferredClickAction.promise as Promise<void>;
    };

    await render(
      <template>
        <BsButton @onClick={{clickAction}} @preventConcurrency={{false}} />
      </template>,
    );
    await click('button');
    assert.dom('button').isNotDisabled();

    deferredClickAction.resolve();
    await settled();
  });

  test('setting disabled HTML attribute to false prevents button from being disabled while in pending state', async function (assert) {
    const deferredClickAction = defer();
    const clickAction = () => {
      return deferredClickAction.promise as Promise<void>;
    };

    await render(
      <template>
        <BsButton @onClick={{clickAction}} disabled={{false}} />
      </template>,
    );
    await click('button');
    assert.dom('button').isNotDisabled();

    deferredClickAction.resolve();
    await settled();
  });

  test('isPending, isFulfilled and isRejected properties are yielded', async function (assert) {
    let deferredClickAction = defer();
    const clickAction = () => {
      return deferredClickAction.promise as Promise<void>;
    };
    class State {
      @tracked reset?: boolean;
    }
    const state = new State();

    await render(
      <template>
        <BsButton @reset={{state.reset}} @onClick={{clickAction}} as |button|>
          {{#if button.isPending}}isPending{{/if}}
          {{#if button.isFulfilled}}isFulfilled{{/if}}
          {{#if button.isRejected}}isRejected{{/if}}
        </BsButton>
      </template>,
    );
    assert.dom('button').hasText('');

    click('button');
    await waitUntil(() => {
      return find('button')?.textContent?.trim() === 'isPending';
    });

    deferredClickAction.resolve();
    await settled();
    assert.dom('button').hasText('isFulfilled');

    deferredClickAction = defer();
    click('button');
    await waitUntil(() => {
      return find('button')?.textContent?.trim() === 'isPending';
    });

    const expectedError = new Error('error thrown for testing');
    await assert.rejectsErrorNotHandledByEmberOnError?.(async () => {
      deferredClickAction.reject(expectedError);
      await settled();
    }, expectedError);
    assert.dom('button').hasText('isRejected');

    state.reset = true;
    await rerender();

    assert.dom('button').hasText('');
  });

  test('isSettled shorthand is yielded', async function (assert) {
    class State {
      @tracked reset?: boolean;
      @tracked clickAction: () => Promise<void> = () => {
        return Promise.resolve();
      };
    }
    const state = new State();

    await render(
      <template>
        <BsButton
          @reset={{state.reset}}
          @onClick={{state.clickAction}}
          as |button|
        >
          {{#if button.isSettled}}isSettled{{/if}}
        </BsButton>
      </template>,
    );

    assert.dom('button').hasText('');

    await click('button');
    assert.dom('button').hasText('isSettled');

    state.reset = true;
    await rerender();
    assert.dom('button').hasText('');

    const expectedError = new Error('error thrown for testing');
    state.clickAction = async () => {
      throw expectedError;
    };
    await rerender();
    await assert.rejectsErrorNotHandledByEmberOnError?.(async () => {
      await click('button');
    }, expectedError);
    assert.dom('button').hasText('isSettled');
  });

  test('clicking a button with onClick action will prevent event to bubble up', async function (assert) {
    const buttonClick = sinon.spy();
    const parentClick = sinon.spy();

    await render(
      <template>
        {{! template-lint-disable no-invalid-interactive }}
        <div {{on "click" parentClick}}>!
          <BsButton @onClick={{buttonClick}}>Button</BsButton>
        </div>
      </template>,
    );

    await click('button');
    assert.ok(buttonClick.called);
    assert.notOk(parentClick.called);
  });

  test('clicking a button without onClick action will cause event to bubble up', async function (assert) {
    const parentClick = sinon.spy();

    await render(
      <template>
        {{! template-lint-disable no-invalid-interactive }}
        <div {{on "click" parentClick}}>!
          <BsButton>Button</BsButton>
        </div>
      </template>,
    );

    await click('button');
    assert.ok(parentClick.called);
  });

  test('clicking a button with onClick action and bubble=true will cause event to bubble up', async function (assert) {
    const buttonClick = sinon.spy();
    const parentClick = sinon.spy();

    await render(
      <template>
        {{! template-lint-disable no-invalid-interactive }}
        <div {{on "click" parentClick}}>
          <BsButton @bubble={{true}} @onClick={{buttonClick}}>Button</BsButton>
        </div>
      </template>,
    );

    await click('button');
    assert.ok(buttonClick.called);
    assert.ok(parentClick.called);
  });

  test('prevents onClick action to be fired concurrently', async function (assert) {
    const deferredClickAction = defer();
    let clickActionHasBeenExecuted = false;
    class State {
      @tracked clickAction: () => void | Promise<void> = () => {
        clickActionHasBeenExecuted = true;
        return deferredClickAction.promise as Promise<void>;
      };
    }
    const state = new State();

    await render(
      <template><BsButton @onClick={{state.clickAction}} /></template>,
    );
    click('button');
    await waitUntil(() => clickActionHasBeenExecuted);

    state.clickAction = () => {
      assert.ok(false, 'onClick action is not executed concurrently');
    };
    // click helper will throw on a disabled button
    await click('button').catch(() => {});

    deferredClickAction.resolve();
    await settled();

    state.clickAction = () => {
      assert.step('onClick action');
    };
    await rerender();
    await click('button');
    assert.verifySteps(
      ['onClick action'],
      'onClick action is fired again after pending click action is settled',
    );
  });

  test('preventConcurrency=false allows onClick action to be fired concurrently', async function (assert) {
    const deferredClickAction = defer();
    let clickActionExecutionCount = 0;

    const clickAction = () => {
      clickActionExecutionCount++;
      return deferredClickAction.promise as Promise<void>;
    };
    await render(
      <template>
        <BsButton @onClick={{clickAction}} @preventConcurrency={{false}} />
      </template>,
    );

    await click('button');
    assert.equal(clickActionExecutionCount, 1);

    await click('button');
    assert.equal(clickActionExecutionCount, 2);

    deferredClickAction.resolve();
  });

  test('it does not catch errors throws by @onClick event handlers', async function (assert) {
    const expectedError = new Error('error thrown for testing');

    const clickHandler = async () => {
      throw expectedError;
    };

    await render(<template><BsButton @onClick={{clickHandler}} /></template>);

    await assert.rejectsErrorNotHandledByEmberOnError?.(async () => {
      await click('button');
    }, expectedError);
  });

  test('it passes accessibility checks', async function (assert) {
    await render(
      <template>
        <BsButton>Test</BsButton>
      </template>,
    );

    await a11yAudit();
    assert.ok(true, 'A11y audit passed');
  });
});
