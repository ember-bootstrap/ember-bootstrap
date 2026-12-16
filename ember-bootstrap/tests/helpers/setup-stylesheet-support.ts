import type { CustomTestContext } from '.';

/**
 * Adds `this.insertCSSRule()` to the test context. The rules are added to a
 * constructed stylesheet owned by the test, which is removed again after each
 * test. So it does not depend on the stylesheets of the app running the tests.
 * Constructed stylesheets are not subject to the `style-src` directive of a
 * Content Security Policy.
 */
export default function ({ beforeEach, afterEach }: NestedHooks) {
  let styleSheet: CSSStyleSheet | undefined;

  beforeEach(function (this: CustomTestContext) {
    this.insertCSSRule = function (rule: string) {
      if (!styleSheet) {
        styleSheet = new CSSStyleSheet();
        document.adoptedStyleSheets = [
          ...document.adoptedStyleSheets,
          styleSheet,
        ];
      }
      styleSheet.insertRule(rule, styleSheet.cssRules.length);
    };
  });

  afterEach(function () {
    if (styleSheet) {
      document.adoptedStyleSheets = document.adoptedStyleSheets.filter(
        (sheet) => sheet !== styleSheet,
      );
      styleSheet = undefined;
    }
  });
}
