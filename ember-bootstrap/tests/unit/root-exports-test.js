import { module, test } from 'qunit';
import * as emberBootstrap from 'ember-bootstrap';
import BsAccordion from 'ember-bootstrap/components/bs-accordion';
import BsAlert from 'ember-bootstrap/components/bs-alert';
import BsButtonGroup from 'ember-bootstrap/components/bs-button-group';
import BsButton from 'ember-bootstrap/components/bs-button';
import BsCarousel from 'ember-bootstrap/components/bs-carousel';
import BsCollapse from 'ember-bootstrap/components/bs-collapse';
import BsDropdown from 'ember-bootstrap/components/bs-dropdown';
import BsForm from 'ember-bootstrap/components/bs-form';
import BsListGroup from 'ember-bootstrap/components/bs-list-group';
import BsModalSimple from 'ember-bootstrap/components/bs-modal-simple';
import BsModal from 'ember-bootstrap/components/bs-modal';
import BsNav from 'ember-bootstrap/components/bs-nav';
import BsNavbar from 'ember-bootstrap/components/bs-navbar';
import BsPopover from 'ember-bootstrap/components/bs-popover';
import BsProgress from 'ember-bootstrap/components/bs-progress';
import BsSpinner from 'ember-bootstrap/components/bs-spinner';
import BsTab from 'ember-bootstrap/components/bs-tab';
import BsTooltip from 'ember-bootstrap/components/bs-tooltip';

/*
 * Public components are available as named exports from the package root:
 *
 *   import { BsButton, BsDropdown } from 'ember-bootstrap';
 *
 * Importing them from their module path is still supported.
 */
const PUBLIC_COMPONENTS = {
  BsAccordion,
  BsAlert,
  BsButtonGroup,
  BsButton,
  BsCarousel,
  BsCollapse,
  BsDropdown,
  BsForm,
  BsListGroup,
  BsModalSimple,
  BsModal,
  BsNav,
  BsNavbar,
  BsPopover,
  BsProgress,
  BsSpinner,
  BsTab,
  BsTooltip,
};

module('Unit | root exports', function () {
  test('it exports all public components and nothing else', function (assert) {
    // The module namespace contains a `default` key in classic builds due to
    // interop of ember-auto-import, although the root has no default export.
    const namedExports = Object.keys(emberBootstrap).filter(
      (key) => key !== 'default',
    );

    assert.deepEqual(
      namedExports.sort(),
      Object.keys(PUBLIC_COMPONENTS).sort(),
    );
  });

  for (const [name, component] of Object.entries(PUBLIC_COMPONENTS)) {
    test(`${name} is the same as the default export of its module`, function (assert) {
      assert.ok(component, `${name} is defined`);
      assert.strictEqual(emberBootstrap[name], component);
    });
  }
});
