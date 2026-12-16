/**
 * Scenarios of @embroider/try to run the tests against other Ember versions:
 * every Ember version with Bootstrap 4 and 5.
 *
 *   pnpm dlx @embroider/try list
 *   pnpm dlx @embroider/try apply ember-lts-5.12-bs4
 */
// Ember 7 removed the `ember` module, which @glimmer/component 1 imports.
const glimmerComponent2 = { '@glimmer/component': '^2.0.0' };

const emberVersions = {
  'ember-lts-5.12': { 'ember-source': '~5.12.0' },
  'ember-lts-6.12': { 'ember-source': '~6.12.0' },
  'ember-latest': {
    'ember-source': 'npm:ember-source@latest',
    ...glimmerComponent2,
  },
  'ember-beta': {
    'ember-source': 'npm:ember-source@beta',
    ...glimmerComponent2,
  },
  'ember-alpha': {
    'ember-source': 'npm:ember-source@alpha',
    ...glimmerComponent2,
  },
};

// These may fail without failing CI. Besides the pre-releases, the tests fail
// on Ember 7, as ember-bootstrap still uses APIs deprecated there (e.g.
// `isEmpty` from `@ember/utils` and `A` from `@ember/array`).
const allowedToFail = ['ember-latest', 'ember-beta', 'ember-alpha'];

const bootstrapVersions = [4, 5];

export default {
  scenarios: Object.entries(emberVersions).flatMap(([name, devDependencies]) =>
    bootstrapVersions.map((bootstrap) => ({
      name: `${name}-bs${bootstrap}`,
      npm: {
        devDependencies,
      },
      env: {
        BOOTSTRAPVERSION: `${bootstrap}`,
      },
      allowedToFail: allowedToFail.includes(name),
    })),
  ),
};
