/**
 * This babel.config is not used for publishing.
 * It's only for the local editing experience,
 * running the tests in this package (with Vite) and linting.
 */
const {
  babelCompatSupport,
  templateCompatSupport,
} = require('@embroider/compat/babel');

// The tests use Embroider's compat build, as long as ember-popper-modifier is a
// v1 addon. The config of @embroider/macros is set in ember-cli-build.cjs.
module.exports = {
  plugins: [
    [
      '@babel/plugin-transform-typescript',
      {
        allowDeclareFields: true,
        onlyRemoveTypeImports: true,
      },
    ],
    [
      'babel-plugin-ember-template-compilation',
      {
        transforms: [...templateCompatSupport()],
      },
    ],
    [
      'module:decorator-transforms',
      {
        runtime: {
          import: require.resolve('decorator-transforms/runtime-esm'),
        },
      },
    ],
    require.resolve('ember-concurrency/async-arrow-task-transform'),
    ...babelCompatSupport(),
  ],

  generatorOpts: {
    compact: false,
  },
};
