'use strict';

/**
 * Only used to run the tests of this package with Vite. It is not used for
 * publishing.
 *
 * The tests need Embroider's compat build (`classicEmberSupport()` in
 * vite.config.mjs), as long as ember-popper-modifier is a v1 addon.
 */
const EmberApp = require('ember-cli/lib/broccoli/ember-app');
const { compatBuild } = require('@embroider/compat');

const isBS4 = process.env.BOOTSTRAPVERSION === '4';

module.exports = async function (defaults) {
  const { buildOnce } = await import('@embroider/vite');
  const app = new EmberApp(defaults, {
    '@embroider/macros': {
      // Same config an app sets for ember-bootstrap to use Bootstrap 4.
      setOwnConfig: isBS4 ? { isBS4: true } : {},
    },
  });
  return compatBuild(app, buildOnce);
};
