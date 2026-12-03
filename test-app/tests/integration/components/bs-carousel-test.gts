import { module, skip } from 'qunit';
import {
  click,
  getContext,
  render,
  settled,
  triggerEvent,
  waitFor,
} from '@ember/test-helpers';
import { setupRenderingTest } from 'ember-qunit';
import {
  delay,
  test,
  testBS5,
  visuallyHiddenClass,
} from '../../helpers/bootstrap';
import setupNoDeprecations from '../../helpers/setup-no-deprecations';
import a11yAudit from 'ember-a11y-testing/test-support/audit';
import sinon from 'sinon';
import BsCarousel from 'ember-bootstrap/components/bs-carousel';
import { getConfig, macroCondition } from '@embroider/macros';
import type { EmberBootstrapMacrosConfig } from 'ember-bootstrap/macros-config';
import { tracked } from '@glimmer/tracking';
import type { RenderingTestContext } from '@ember/test-helpers';
import Component from '@glimmer/component';
import { registerDestructor } from '@ember/destroyable';
import type Owner from '@ember/owner';

const TRANSITION_DURATION = 50;

const INDICATOR_ELEMENT = macroCondition(
  getConfig<EmberBootstrapMacrosConfig | undefined>('ember-bootstrap')?.isBS4 ??
    false,
)
  ? 'li'
  : 'button';

const DIRECTION_NEXT = macroCondition(
  getConfig<EmberBootstrapMacrosConfig | undefined>('ember-bootstrap')?.isBS4 ??
    false,
)
  ? 'left'
  : 'start';

const DIRECTION_PREVIOUS = macroCondition(
  getConfig<EmberBootstrapMacrosConfig | undefined>('ember-bootstrap')?.isBS4 ??
    false,
)
  ? 'right'
  : 'end';

function clickIndicator(index: number) {
  return click(`.carousel-indicators ${INDICATOR_ELEMENT}:nth-child(${index})`);
}

function clickToNextSlide() {
  const rootEl = (getContext() as RenderingTestContext)!.element;
  let control = rootEl.querySelector('.carousel-control.right');
  if (control !== null) {
    return click('.carousel-control.right');
  }
  control = rootEl.querySelector('.carousel-control-next');
  if (control !== null) {
    return click('.carousel-control-next');
  }
  return null;
}

function clickToPrevSlide() {
  const rootEl = (getContext() as RenderingTestContext)!.element;
  let control = rootEl.querySelector('.carousel-control.left');
  if (control !== null) {
    return click('.carousel-control.left');
  }
  control = rootEl.querySelector('.carousel-control-prev');
  if (control !== null) {
    return click('.carousel-control-prev');
  }
  return null;
}

function getActivatedSlide(index: number) {
  const rootEl = (getContext() as RenderingTestContext)!.element;
  return rootEl.querySelector(`.carousel-inner div:nth-child(${index}).active`);
}

function waitTransitionTime(interval = 450) {
  return delay(TRANSITION_DURATION + interval);
}

module('Integration | Component | bs-carousel', function (hooks) {
  setupRenderingTest(hooks);
  setupNoDeprecations(hooks);

  class State {
    @tracked interval = 300;
    stopCarousel = () => (this.interval = 0);
  }

  // Markup

  test('carousel has correct markup', async function (assert) {
    await render(<template><BsCarousel @interval={{0}} /></template>);

    assert.dom('.carousel').exists('has carousel class');
    assert.dom('.carousel').hasClass('slide', 'has slide class');
    assert.dom('.carousel-inner').exists({ count: 1 }, 'has carousel-inner');
  });

  test('carousel has correct controls markup', async function (this: RenderingTestContext, assert) {
    await render(<template><BsCarousel @interval={{0}} /></template>);

    const prev = this.element.querySelectorAll('.carousel-control-prev')!;
    const next = this.element.querySelectorAll('.carousel-control-next')!;
    assert.equal(prev.length, 1, 'has left control class names');
    assert.equal(next.length, 1, 'has right control class names');
    assert.ok(
      prev[0]!.querySelector(`.${visuallyHiddenClass()}`),
      'left control has sr-only',
    );
    assert.ok(
      next[0]!.querySelector(`.${visuallyHiddenClass()}`),
      'right control has sr-only',
    );
  });

  test('carousel has correct indicators and slides markup', async function (assert) {
    await render(
      <template>
        <BsCarousel @interval={{0}} as |car|>
          <car.slide />
          <car.slide />
        </BsCarousel>
      </template>,
    );

    assert
      .dom(`.carousel-indicators ${INDICATOR_ELEMENT}`)
      .exists({ count: 2 }, 'has right number of indicators');
    assert
      .dom('.carousel-inner .carousel-item')
      .exists({ count: 2 }, 'has right number of slides');
  });

  // Parameters

  test('carousel transition="fade" has correct markup', async function (assert) {
    await render(
      <template><BsCarousel @interval={{0}} @transition="fade" /></template>,
    );
    assert
      .dom('.carousel')
      .hasClass('carousel-fade', 'has carousel-fade class');
  });

  test('carousel autoPlay=false must not start sliding', async function (assert) {
    await render(
      <template>
        <BsCarousel
          @autoPlay={{false}}
          @interval={{300}}
          @transitionDuration={{TRANSITION_DURATION}}
          as |car|
        >
          <car.slide />
          <car.slide />
        </BsCarousel>
      </template>,
    );
    await waitTransitionTime();
    assert.ok(getActivatedSlide(1), 'autoPlay has correct behavior');
    assert.notOk(getActivatedSlide(2), 'autoPlay has correct behavior');
  });

  test('carousel autoPlay=true must start sliding', async function (assert) {
    const state = new State();

    render(
      <template>
        <BsCarousel
          @autoPlay={{true}}
          @interval={{state.interval}}
          @transitionDuration={{TRANSITION_DURATION}}
          as |car|
        >
          <car.slide />
          <car.slide />
        </BsCarousel>
      </template>,
    );
    await waitTransitionTime();
    assert.notOk(getActivatedSlide(1), 'autoPlay has correct behavior');
    assert.ok(getActivatedSlide(2), 'autoPlay has correct behavior');
    state.stopCarousel();
  });

  test('carousel calls onSlideChanged when slide changes', async function (assert) {
    const slideChangeAction = sinon.spy();

    await render(
      <template>
        <BsCarousel
          @onSlideChanged={{slideChangeAction}}
          @wrap={{false}}
          @transitionDuration={{TRANSITION_DURATION}}
          as |car|
        >
          <car.slide />
          <car.slide />
        </BsCarousel>
      </template>,
    );
    clickToNextSlide();
    assert.ok(
      slideChangeAction.notCalled,
      'onSlideChanged action has not been called.',
    );
    await waitTransitionTime();
    assert.ok(
      slideChangeAction.calledWith(1),
      'onSlideChanged action has been called.',
    );
  });

  test('carousel wrap=false must not cross lower bound', async function (assert) {
    await render(
      <template>
        <BsCarousel
          @wrap={{false}}
          @transitionDuration={{TRANSITION_DURATION}}
          as |car|
        >
          <car.slide />
          <car.slide />
        </BsCarousel>
      </template>,
    );
    clickToPrevSlide();
    await waitTransitionTime();
    assert.ok(getActivatedSlide(1), 'wrap has correct behavior');
    assert.notOk(getActivatedSlide(2), 'wrap has correct behavior');
  });

  test('carousel wrap=false must not cross upper bound', async function (assert) {
    await render(
      <template>
        <BsCarousel
          @wrap={{false}}
          @index={{1}}
          @transitionDuration={{TRANSITION_DURATION}}
          as |car|
        >
          <car.slide />
          <car.slide />
        </BsCarousel>
      </template>,
    );
    clickToNextSlide();
    await waitTransitionTime();
    assert.ok(getActivatedSlide(2), 'wrap has correct behavior');
    assert.notOk(getActivatedSlide(1), 'wrap has correct behavior');
  });

  test('carousel wrap=true must cross lower bound', async function (assert) {
    await render(
      <template>
        <BsCarousel
          @interval={{0}}
          @wrap={{true}}
          @transitionDuration={{TRANSITION_DURATION}}
          as |car|
        >
          <car.slide />
          <car.slide />
        </BsCarousel>
      </template>,
    );
    await clickToPrevSlide();
    assert.notOk(getActivatedSlide(1), 'wrap has correct behavior');
    assert.ok(getActivatedSlide(2), 'wrap has correct behavior');
  });

  test('carousel wrap=true must cross upper bound', async function (assert) {
    await render(
      <template>
        <BsCarousel
          @interval={{0}}
          @wrap={{true}}
          @index={{1}}
          @transitionDuration={{TRANSITION_DURATION}}
          as |car|
        >
          <car.slide />
          <car.slide />
        </BsCarousel>
      </template>,
    );
    await clickToNextSlide();
    assert.ok(getActivatedSlide(1), 'wrap has correct behavior');
    assert.notOk(getActivatedSlide(2), 'wrap has correct behavior');
  });

  test('carousel index=N specifies starting slide', async function (assert) {
    await render(
      <template>
        <BsCarousel @index={{1}} as |car|>
          <car.slide />
          <car.slide />
        </BsCarousel>
      </template>,
    );
    assert.notOk(getActivatedSlide(1), 'index has correct behavior');
    assert.ok(getActivatedSlide(2), 'index has correct behavior');
  });

  test('carousel interval=0 must not trigger automatic sliding', async function (assert) {
    await render(
      <template>
        <BsCarousel
          @autoPlay={{true}}
          @interval={{0}}
          @transitionDuration={{TRANSITION_DURATION}}
          as |car|
        >
          <car.slide />
          <car.slide />
        </BsCarousel>
      </template>,
    );
    await waitTransitionTime();
    assert.ok(getActivatedSlide(1), 'interval has correct behavior');
    assert.notOk(getActivatedSlide(2), 'interval has correct behavior');
  });

  test('carousel ltr=false does right-to-left automatic sliding', async function (assert) {
    const state = new State();

    render(
      <template>
        <BsCarousel
          @autoPlay={{true}}
          @interval={{state.interval}}
          @transitionDuration={{TRANSITION_DURATION}}
          @ltr={{false}}
          as |car|
        >
          <car.slide />
          <car.slide />
          <car.slide />
        </BsCarousel>
      </template>,
    );
    await waitTransitionTime();
    assert.notOk(getActivatedSlide(1), 'ltr has correct behavior');
    assert.notOk(getActivatedSlide(2), 'ltr has correct behavior');
    assert.ok(getActivatedSlide(3), 'ltr has correct behavior');
    state.stopCarousel();
  });

  test('carousel ltr=true does left-to-right automatic sliding', async function (assert) {
    const state = new State();

    render(
      <template>
        <BsCarousel
          @autoPlay={{true}}
          @interval={{state.interval}}
          @transitionDuration={{TRANSITION_DURATION}}
          @ltr={{true}}
          as |car|
        >
          <car.slide />
          <car.slide />
          <car.slide />
        </BsCarousel>
      </template>,
    );
    await waitTransitionTime();
    assert.ok(getActivatedSlide(2), 'ltr has correct behavior');
    state.stopCarousel();
  });

  test('carousel pauseOnMouseEnter=false must not pause automatic sliding', async function (assert) {
    const state = new State();

    render(
      <template>
        <BsCarousel
          @autoPlay={{true}}
          @interval={{state.interval}}
          @transitionDuration={{TRANSITION_DURATION}}
          @pauseOnMouseEnter={{false}}
          as |car|
        >
          <car.slide />
          <car.slide />
        </BsCarousel>
      </template>,
    );
    await waitTransitionTime(10);
    triggerEvent('.carousel', 'mouseenter');
    await waitTransitionTime();
    assert.notOk(
      getActivatedSlide(1),
      'pauseOnMouseEnter has correct behavior',
    );
    assert.ok(getActivatedSlide(2), 'pauseOnMouseEnter has correct behavior');
    state.stopCarousel();
  });

  test('carousel pauseOnMouseEnter=true must pause automatic sliding', async function (assert) {
    const state = new State();

    render(
      <template>
        <BsCarousel
          @autoPlay={{true}}
          @interval={{state.interval}}
          @transitionDuration={{TRANSITION_DURATION}}
          @pauseOnMouseEnter={{true}}
          as |car|
        >
          <car.slide />
          <car.slide />
        </BsCarousel>
      </template>,
    );
    await waitTransitionTime(10);
    triggerEvent('.carousel', 'mouseenter');
    await waitTransitionTime();
    assert.ok(getActivatedSlide(1), 'pauseOnMouseEnter has correct behavior');
    assert.notOk(
      getActivatedSlide(2),
      'pauseOnMouseEnter has correct behavior',
    );
    state.stopCarousel();
  });

  // User clicks

  test('carousel has functional right control', async function (assert) {
    await render(
      <template>
        <BsCarousel
          @interval={{0}}
          @transitionDuration={{TRANSITION_DURATION}}
          as |car|
        >
          <car.slide />
          <car.slide />
        </BsCarousel>
      </template>,
    );
    clickToNextSlide();
    await waitFor(`.carousel-item-${DIRECTION_NEXT}`);
    assert
      .dom('.carousel-inner div:nth-child(1)')
      .hasClass(
        `carousel-item-${DIRECTION_NEXT}`,
        'transition to next slide sets correct direction class to source slide',
      );
    assert
      .dom('.carousel-inner div:nth-child(2)')
      .hasClass(
        `carousel-item-${DIRECTION_NEXT}`,
        'transition to next slide sets correct direction class to target slide',
      )
      .hasClass(
        'carousel-item-next',
        'transition to next slide sets correct order class to target slide',
      );
    await settled();
    assert.notOk(getActivatedSlide(1), 'right control changes slide');
    assert.ok(getActivatedSlide(2), 'right control changes slide');
  });

  test('carousel has functional left control', async function (assert) {
    await render(
      <template>
        <BsCarousel
          @interval={{0}}
          @transitionDuration={{TRANSITION_DURATION}}
          @index={{1}}
          as |car|
        >
          <car.slide />
          <car.slide />
        </BsCarousel>
      </template>,
    );
    clickToPrevSlide();
    await waitFor(`.carousel-item-${DIRECTION_PREVIOUS}`);
    assert
      .dom('.carousel-inner div:nth-child(2)')
      .hasClass(
        `carousel-item-${DIRECTION_PREVIOUS}`,
        'transition to previous slide sets correct direction class to source slide',
      );
    assert
      .dom('.carousel-inner div:nth-child(1)')
      .hasClass(
        `carousel-item-${DIRECTION_PREVIOUS}`,
        'transition to previous slide sets correct direction class to target slide',
      )
      .hasClass(
        'carousel-item-prev',
        'transition to previous slide sets correct order class to target slide',
      );
    await settled();
    assert.ok(getActivatedSlide(1), 'left control changes slide');
    assert.notOk(getActivatedSlide(2), 'autoPlay has correct behavior');
  });

  testBS5('indicators have an accessible label', async function (assert) {
    await render(
      <template>
        <BsCarousel as |car|>
          <car.slide>Slide 1</car.slide>
          <car.slide>Slide 2</car.slide>
        </BsCarousel>
      </template>,
    );

    assert
      .dom('.carousel-indicators button:nth-child(1)')
      .hasAttribute('aria-label', 'Slide 1');
    assert
      .dom('.carousel-indicators button:nth-child(2)')
      .hasAttribute('aria-label', 'Slide 2');
  });

  test('carousel has functional indicators', async function (assert) {
    await render(
      <template>
        <BsCarousel
          @interval={{0}}
          @transitionDuration={{TRANSITION_DURATION}}
          as |car|
        >
          <car.slide />
          <car.slide />
        </BsCarousel>
      </template>,
    );

    await clickIndicator(2);
    assert
      .dom(`.carousel-indicators > ${INDICATOR_ELEMENT}:nth-child(2).active`)
      .exists('indicators changes indicator index');
    assert.notOk(getActivatedSlide(1), 'indicators changes slide index');
    assert.ok(getActivatedSlide(2), 'indicators changes slide index');
  });

  test('carousel can move right then back to the left', async function (assert) {
    await render(
      <template>
        <BsCarousel
          @interval={{0}}
          @transitionDuration={{TRANSITION_DURATION}}
          as |car|
        >
          <car.slide />
          <car.slide />
        </BsCarousel>
      </template>,
    );
    await clickToNextSlide();
    await clickToPrevSlide();
    assert.ok(
      getActivatedSlide(1),
      'carousel can move right then back to the left',
    );
    assert.notOk(
      getActivatedSlide(2),
      'carousel can move right then back to the left',
    );
  });

  test('Can render custom slide components', async function (assert) {
    interface CustomSlideSignature {
      Args: {
        // This means any component. Component and Component<unknown> don't work for this purpose.
        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        currentSlide?: Component<any>;
        // This means any component. Component and Component<unknown> don't work for this purpose.
        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        registerChild?: (slide: any) => void;
        // This means any component. Component and Component<unknown> don't work for this purpose.
        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        unregisterChild?: (slide: any) => void;
      };
      Blocks: { default: [] };
      Element: HTMLElement;
    }

    class CustomSlide extends Component<CustomSlideSignature> {
      constructor(owner: Owner, args: CustomSlideSignature['Args']) {
        super(owner, args);
        this.args.registerChild?.(this);

        registerDestructor(this, () => {
          this.args.unregisterChild?.(this);
        });
      }

      get isCurrentSlide() {
        return this.args.currentSlide === this;
      }

      <template>
        <div
          class="custom-carousel-slide carousel-item
            {{if this.isCurrentSlide 'active'}}"
        >
          {{yield}}
        </div>
      </template>
    }

    await render(
      <template>
        <BsCarousel
          @interval={{0}}
          @transitionDuration={{TRANSITION_DURATION}}
          @slideComponent={{CustomSlide}}
          as |car|
        >
          <car.slide />
          <car.slide />
        </BsCarousel>
      </template>,
    );

    assert
      .dom('.custom-carousel-slide:nth-child(1)')
      .hasClass('active', 'First slide is active');
    assert
      .dom('.custom-carousel-slide:nth-child(2)')
      .hasNoClass('active', 'Second slide is inactive');

    await clickToNextSlide();

    assert
      .dom('.custom-carousel-slide:nth-child(1)')
      .hasNoClass('active', 'After pressing next, the first slide is inactive');
    assert
      .dom('.custom-carousel-slide:nth-child(2)')
      .hasClass('active', 'After pressing next, the second slide is active');
  });

  // Default carousel markup has a11y issues (buttons w/o content)
  // Quote from https://getbootstrap.com/docs/4.0/components/carousel/:
  // carousels are generally not compliant with accessibility standards.
  skip('it passes accessibility checks', async function (assert) {
    await render(
      <template>
        <BsCarousel @interval={{0}} as |car|>
          <car.slide />
          <car.slide />
        </BsCarousel>
      </template>,
    );

    await a11yAudit();
    assert.ok(true, 'A11y audit passed');
  });
});
