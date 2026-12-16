import EmberApp from 'ember-strict-application-resolver';
import EmberRouter from '@ember/routing/router';
import * as QUnit from 'qunit';
import { setApplication } from '@ember/test-helpers';
import { setup } from 'qunit-dom';
import { start as qunitStart, setupEmberOnerrorValidation } from 'ember-qunit';
import { setTesting } from '@embroider/macros';
import setupSinon from 'ember-sinon-qunit';
import { setRunOptions } from 'ember-a11y-testing/test-support';
import RouteTemplate from 'ember-route-template';
import {
  mapAcceptanceRoutes,
  registerAcceptanceFixtures,
} from './fixtures/acceptance';
import './styles';

class Router extends EmberRouter {
  location = 'none';
  rootURL = '/';
}

Router.map(mapAcceptanceRoutes);

const ApplicationTemplate = RouteTemplate(
  <template>
    <div id="ember-bootstrap-wormhole"></div>

    {{outlet}}
  </template>,
);

class TestApp extends EmberApp {
  modules = {
    './router': Router,
    './templates/application': ApplicationTemplate,
  };
}

export function start() {
  setTesting(true);

  const application = TestApp.create({
    autoboot: false,
    rootElement: '#ember-testing',
  });
  registerAcceptanceFixtures(application);
  setApplication(application);

  setup(QUnit.assert);
  setupEmberOnerrorValidation();
  setupSinon();

  setRunOptions({
    rules: {
      // color checks unfortunately fail for colors defined in tests, but are
      // controlled at the end by the user, so not a primary concern of the addon
      'color-contrast': { enabled: false },
    },
  });

  qunitStart();
}
