'use strict';

const EmberApp = require('ember-cli/lib/broccoli/ember-app');
const { Funnel } = require('broccoli-funnel');

const { STYLE_NONCE } = require('./config/content-security-policy');

const isBS4 = process.env.BOOTSTRAPVERSION === '4';

module.exports = function (defaults) {
  const app = new EmberApp(defaults, {
    'ember-cli-babel': {
      enableTypeScriptTransform: true,
    },
    autoImport: {
      forbidEval: true,
      watchDependencies: ['ember-bootstrap'],
      // Without FastBoot, ember-auto-import injects the CSS of dependencies
      // (e.g. QUnit) as <style> elements outside of production. Allow them in
      // the Content Security Policy through a nonce.
      styleLoaderOptions: {
        attributes: { nonce: STYLE_NONCE },
      },
    },
    // Bootstrap 5 is the default. Only configure ember-bootstrap for
    // Bootstrap 4, so that the Bootstrap 5 test runs cover apps without any
    // config.
    '@embroider/macros': isBS4
      ? { setConfig: { 'ember-bootstrap': { isBS4: true } } }
      : {},
    trees: {
      // tests/ember-bootstrap links the tests of ember-bootstrap. Leave out
      // the files that only the test setup of ember-bootstrap itself uses.
      tests: new Funnel('tests', {
        exclude: [
          'ember-bootstrap/index.html',
          'ember-bootstrap/styles.ts',
          'ember-bootstrap/test-helper.gts',
          'ember-bootstrap/tsconfig.json',
        ],
      }),
    },
  });

  if (isBS4) {
    app.import('node_modules/bootstrap4/dist/css/bootstrap.css');
    app.import('node_modules/ember-bootstrap/overwrites-for-bs4.css');
  } else {
    app.import('node_modules/bootstrap/dist/css/bootstrap.css');
  }

  return app.toTree();
};
