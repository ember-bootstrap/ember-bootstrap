import { defineConfig } from 'vite';
import { extensions, ember, classicEmberSupport } from '@embroider/vite';
import { babel } from '@rollup/plugin-babel';
import { fileURLToPath } from 'node:url';

const testsDir = fileURLToPath(new URL('./tests/', import.meta.url));

/**
 * package.json declares only CSS files to have side effects, for apps
 * consuming this package. The test modules are imported only for their side
 * effects (defining the tests), so they must not be tree-shaken.
 */
function testsHaveSideEffects() {
  return {
    name: 'tests-have-side-effects',
    transform(code, id) {
      if (id.startsWith(testsDir)) {
        return { code, map: null, moduleSideEffects: true };
      }
    },
  };
}

export default defineConfig({
  plugins: [
    // Needed as long as ember-popper-modifier is a v1 addon.
    classicEmberSupport(),
    ember(),
    babel({
      babelHelpers: 'inline',
      extensions,
    }),
    testsHaveSideEffects(),
  ],
  build: {
    rollupOptions: {
      input: {
        tests: 'tests/index.html',
      },
    },
  },
});
