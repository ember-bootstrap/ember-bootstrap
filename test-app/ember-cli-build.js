'use strict';

const EmberApp = require('ember-cli/lib/broccoli/ember-app');
const { maybeEmbroider } = require('@embroider/test-setup');

const bootstrapVersion = parseInt(process.env.BOOTSTRAPVERSION) || 5;

module.exports = function (defaults) {
  const trees = {};

  const options = {
    'ember-cli-babel': {
      includePolyfill: !!process.env.BABELPOLYFILL,
      enableTypeScriptTransform: true,
    },
    autoImport: {
      forbidEval: true,
      watchDependencies: ['ember-bootstrap'],
    },
    trees,
  };

  // Bootstrap 5 is the default. Only configure ember-bootstrap for Bootstrap 4,
  // so that the Bootstrap 5 test runs cover apps without any config.
  if (bootstrapVersion === 4) {
    options['@embroider/macros'] = {
      setConfig: {
        'ember-bootstrap': {
          isBS4: true,
        },
      },
    };
  }

  const app = new EmberApp(defaults, options);

  // import Bootstrap CSS
  app.import('node_modules/bootstrap/dist/css/bootstrap.css');
  if (bootstrapVersion === 4) {
    app.import('node_modules/ember-bootstrap/src/overwrites-for-bs4.css');
  }

  /*
    This build file specifies the options for the test-app of this
    addon, located in `/test-app`
    This build file does *not* influence how the addon or the app using it
    behave. You most likely want to be modifying `./index.js` or app's build file
  */

  return maybeEmbroider(app, {
    skipBabel: [
      {
        package: 'qunit',
      },
      {
        package: 'axe-core',
      },
    ],
    packageRules: [
      {
        package: 'test-app',
        components: {
          '{{test-component}}': {
            safeToIgnore: true,
          },
        },
      },
    ],
    packagerOptions: {
      webpackConfig: {
        devtool: false,
      },
    },
  });
};
