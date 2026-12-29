import { module, test } from 'qunit';
import { setupRenderingTest } from 'ember-qunit';
import { render } from '@ember/test-helpers';
import { testBS4, testBS5 } from '../../../../helpers/bootstrap';
import setupNoDeprecations from '../../../../helpers/setup-no-deprecations';
import BsForm from 'ember-bootstrap/components/bs-form';
import BsFormElementLabel from 'ember-bootstrap/components/bs-form/element/label';

module('Integration | Component | bs form/element/label', function (hooks) {
  setupRenderingTest(hooks);
  setupNoDeprecations(hooks);

  test('it renders', async function (assert) {
    await render(<template><BsFormElementLabel /></template>);

    assert.dom('*').hasText('');

    // Template block usage:
    await render(
      <template>
        <BsFormElementLabel>
          template block text
        </BsFormElementLabel>
      </template>,
    );

    assert.dom('*').hasText('template block text');
  });

  testBS5('label has form-label class', async function (assert) {
    await render(<template><BsFormElementLabel /></template>);
    assert.dom('label').hasClass('form-label', 'label has form-label class');
  });

  test('label has col-form-label class when using horizontal forms', async function (assert) {
    await render(
      <template><BsFormElementLabel @formLayout="horizontal" /></template>,
    );
    assert
      .dom('label')
      .hasClass('col-form-label', 'label has col-form-label class');
  });

  test('label has form-check-label class when using control type checkbox', async function (assert) {
    await render(
      <template><BsFormElementLabel @controlType="checkbox" /></template>,
    );
    assert
      .dom('label')
      .hasClass('form-check-label', 'label has form-check-label class');
  });

  testBS4(
    'label has custom-control-label class when using control type switch',
    async function (assert) {
      await render(
        <template>
          <BsForm as |form|>
            <form.element @label="Switch" @controlType="switch" />
          </BsForm>
        </template>,
      );

      assert
        .dom('label')
        .hasClass(
          'custom-control-label',
          'label has custom-control-label class',
        )
        .doesNotHaveClass(
          'form-check-label',
          'label does not have form-check-label class',
        );
    },
  );

  test('support size classes when using horizontal forms', async function (assert) {
    await render(
      <template>
        <BsFormElementLabel @size="lg" @formLayout="horizontal" />
      </template>,
    );
    assert.dom('label').hasClass('col-form-label-lg', 'label has large class');

    await render(
      <template>
        <BsFormElementLabel @size="sm" @formLayout="horizontal" />
      </template>,
    );
    assert.dom('label').hasClass('col-form-label-sm', 'label has small class');

    await render(<template><BsFormElementLabel @size="lg" /></template>);
    assert
      .dom('label')
      .hasNoClass('col-form-label-lg', 'label does not have large class');

    await render(<template><BsFormElementLabel @size="sm" /></template>);
    assert
      .dom('label')
      .hasNoClass('col-form-label-sm', 'label does not have small class');
  });
});
