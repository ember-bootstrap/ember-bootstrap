'use strict';

module.exports = {
  plugins: ['ember-template-lint-plugin-prettier'],
  extends: ['recommended', 'ember-template-lint-plugin-prettier:recommended'],
  // tests/helpers links the test helpers of ember-bootstrap, which lints them.
  ignore: ['tests/helpers/**'],
  rules: {
    'no-html-comments': false,
    'attribute-indentation': false,
    'no-pointer-down-event-binding': false,
  },
  overrides: [
    {
      files: ['**/*.{gjs,gts}'],
      rules: {
        prettier: 'off',
      },
    },
  ],
};
