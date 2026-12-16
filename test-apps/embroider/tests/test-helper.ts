import Application from 'test-app-embroider/app';
import Router from 'test-app-embroider/router';
import config from 'test-app-embroider/config/environment';
import * as QUnit from 'qunit';
import { setApplication } from '@ember/test-helpers';
import { setup } from 'qunit-dom';
import { loadTests } from 'ember-qunit/test-loader';
import { start, setupEmberOnerrorValidation } from 'ember-qunit';
import setupSinon from 'ember-sinon-qunit';
import { setRunOptions } from 'ember-a11y-testing/test-support';
import {
  mapAcceptanceRoutes,
  registerAcceptanceFixtures,
} from './ember-bootstrap/fixtures/acceptance';
import { configureTestEnvironment } from './ember-bootstrap/helpers/test-environment';

// Components are resolved statically at build time (`staticComponents`).
configureTestEnvironment({ staticComponents: true });

Router.map(mapAcceptanceRoutes);
const application = Application.create(config.APP);
registerAcceptanceFixtures(application);
setApplication(application);

setup(QUnit.assert);
setupEmberOnerrorValidation();

setupSinon();

setRunOptions({
  rules: {
    // color checks unfortunately fail for colors defined in tests, but are controlled at the end by
    // the user, so not a primary concern of the addon
    'color-contrast': { enabled: false },
  },
});

loadTests();
start();
