'use strict';

/**
 * Only used to run the tests of this package with Vite. It is not used for
 * publishing.
 *
 * It is only needed for Ember versions that are not a v2 addon (< 6.1). Set
 * ENABLE_COMPAT_BUILD=true to use it (see vite.config.mjs).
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
