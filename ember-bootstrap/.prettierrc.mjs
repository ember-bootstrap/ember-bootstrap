export default {
  plugins: ['prettier-plugin-ember-template-tag'],
  overrides: [
    {
      files: '*.{js,gjs,ts,gts,mjs,mts,cjs,cts}',
      options: {
        singleQuote: true,
      },
    },
    {
      // The tests were formatted with double quotes in templates.
      files: 'tests/**/*.{gjs,gts}',
      options: {
        templateSingleQuote: false,
      },
    },
  ],
};
