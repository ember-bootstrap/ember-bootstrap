/**
 * This babel.config is not used for publishing.
 * It's only for the local editing experience,
 * running the tests in this package (with Vite) and linting.
 */
const { buildMacros } = require('@embroider/macros/babel');
const {
  babelCompatSupport,
  templateCompatSupport,
} = require('@embroider/compat/babel');

// Ember < 6.1 is not a v2 addon and needs Embroider's compat build. There, the
// config of @embroider/macros is set in ember-cli-build.cjs.
const isCompat = Boolean(process.env.ENABLE_COMPAT_BUILD);
const isBS4 = process.env.BOOTSTRAPVERSION === '4';

const macros = isCompat
  ? {
      babelMacros: babelCompatSupport(),
      templateMacros: templateCompatSupport(),
    }
  : buildMacros({
      dir: __dirname,
      // Same config an app sets for ember-bootstrap to use Bootstrap 4.
      setOwnConfig: isBS4 ? { isBS4: true } : {},
    });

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
        transforms: [...macros.templateMacros],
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
    ...macros.babelMacros,
  ],

  generatorOpts: {
    compact: false,
  },
};
