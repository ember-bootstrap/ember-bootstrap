/**
 * Debugging:
 *   https://eslint.org/docs/latest/use/configure/debug
 *  ----------------------------------------------------
 *
 *   Print a file's calculated configuration
 *
 *     npx eslint --print-config path/to/file.js
 *
 *   Inspecting the config
 *
 *     npx eslint --inspect-config
 *
 */
import babelParser from '@babel/eslint-parser';
import js from '@eslint/js';
import prettier from 'eslint-config-prettier';
import ember from 'eslint-plugin-ember/recommended';
import n from 'eslint-plugin-n';
import qunit from 'eslint-plugin-qunit';
import globals from 'globals';
import ts from 'typescript-eslint';

const esmParserOptions = {
  ecmaFeatures: { modules: true },
  ecmaVersion: 'latest',
  requireConfigFile: false,
  babelOptions: {
    // babel.config.cjs is for building the tests, not for linting.
    configFile: false,
    plugins: [
      ['@babel/plugin-proposal-decorators', { decoratorsBeforeExport: true }],
    ],
  },
};

export default ts.config(
  js.configs.recommended,
  prettier,
  ember.configs.base,
  ember.configs.gjs,
  ember.configs.gts,
  /**
   * Ignores must be in their own object
   * https://eslint.org/docs/latest/use/configure/ignore
   */
  {
    ignores: [
      'declarations/',
      'dist/',
      'dist-tests/',
      'node_modules/',
      'coverage/',
      '!**/.*',
    ],
  },
  /**
   * https://eslint.org/docs/latest/use/configure/configuration-files#configuring-linter-options
   */
  {
    linterOptions: {
      reportUnusedDisableDirectives: 'error',
    },
  },
  {
    files: ['**/*.js'],
    languageOptions: {
      parser: babelParser,
    },
  },
  {
    files: ['**/*.{js,gjs}'],
    languageOptions: {
      parserOptions: esmParserOptions,
      globals: {
        ...globals.browser,
      },
    },
  },
  {
    files: ['**/*.{ts,gts}'],
    languageOptions: {
      parser: ember.parser,
      globals: {
        ...globals.browser,
      },
    },
    extends: [...ts.configs.recommended, ember.configs.gts],
  },
  /**
   * Tests
   */
  {
    files: ['tests/**/*-test.{js,gjs,ts,gts}'],
    plugins: {
      qunit,
    },
  },
  /**
   * CJS node files
   */
  {
    files: ['**/*.cjs', 'addon-main.js', '.template-lintrc.js'],
    plugins: {
      n,
    },
    languageOptions: {
      sourceType: 'script',
      ecmaVersion: 'latest',
      globals: {
        ...globals.node,
      },
    },
  },
  /**
   * ESM node files
   */
  {
    files: ['**/*.mjs'],
    plugins: {
      n,
    },
    languageOptions: {
      sourceType: 'module',
      ecmaVersion: 'latest',
      parserOptions: esmParserOptions,
      globals: {
        ...globals.node,
      },
    },
  },
  /**
   * Project-specific rules, carried over from the former .eslintrc.js
   */
  {
    files: ['**/*.{js,gjs,ts,gts}'],
    rules: {
      'ember/no-jquery': 'error',
      'ember/no-get': 'error',
      'ember/no-get-with-default': 'error',
      'ember/no-actions-hash': 'error',
      'ember/no-classic-classes': 'error',
      'ember/require-tagless-components': 'error',
      'ember/no-observers': 'warn',
      'ember/no-mixins': 'warn',
      'ember/no-runloop': 'warn',
      'no-setter-return': 'off', // computed setters may return a value!
      // turn Octane rules into warnings until all components have been refactored
      'ember/no-computed-properties-in-native-classes': 'warn',
      'ember/no-classic-components': 'warn',
      'ember/classic-decorator-no-classic-methods': 'warn',
      'ember/classic-decorator-hooks': 'warn',
    },
  },
  /**
   * ESLint 9 and typescript-eslint 8 changed the default of `caughtErrors` from
   * "none" to "all". Keep the previous behavior of allowing unused catch bindings.
   */
  {
    files: ['**/*.{js,gjs}'],
    rules: {
      'no-unused-vars': ['error', { caughtErrors: 'none' }],
    },
  },
  {
    files: ['**/*.{ts,gts}'],
    rules: {
      '@typescript-eslint/no-unused-vars': ['error', { caughtErrors: 'none' }],
    },
  },
  {
    files: ['**/*.{gjs,gts}'],
    rules: {
      'ember/no-at-ember-render-modifiers': 'warn',
    },
  },
  /**
   * Tests may use the runloop.
   */
  {
    files: ['tests/**/*.{js,gjs,ts,gts}'],
    rules: {
      'ember/no-runloop': 'off',
    },
  },
);
