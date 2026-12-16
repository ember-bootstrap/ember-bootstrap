'use strict';

module.exports = {
  plugins: ['ember-template-lint-plugin-prettier'],
  extends: ['recommended', 'ember-template-lint-plugin-prettier:recommended'],
  // tests/ember-bootstrap links the tests of ember-bootstrap, which lints them.
  ignore: ['tests/ember-bootstrap/**'],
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
