import { defineConfig } from 'vite';
import { extensions, classicEmberSupport, ember } from '@embroider/vite';
import { babel } from '@rollup/plugin-babel';
import { realpathSync } from 'node:fs';
import { fileURLToPath } from 'node:url';

/**
 * tests/ember-bootstrap links the tests of ember-bootstrap. Vite resolves
 * symlinks to their real path, so the linked tests would belong to the
 * ember-bootstrap package, which does not depend on the test libraries.
 * Keep the linked path instead, so they are part of this app, like its own
 * tests. Vite's `resolve.preserveSymlinks` cannot be used, as it breaks the
 * resolution of dependencies installed by pnpm.
 */
function keepLinkedTestsInApp() {
  const linkPath = fileURLToPath(
    new URL('./tests/ember-bootstrap', import.meta.url),
  );
  const realPath = realpathSync(linkPath);

  return {
    name: 'keep-linked-tests-in-app',
    enforce: 'pre',
    async resolveId(source, importer, options) {
      const resolved = await this.resolve(source, importer, {
        ...options,
        skipSelf: true,
      });
      if (resolved && resolved.id.startsWith(`${realPath}/`)) {
        return {
          ...resolved,
          id: linkPath + resolved.id.slice(realPath.length),
        };
      }
      return resolved;
    },
  };
}

export default defineConfig({
  plugins: [
    keepLinkedTestsInApp(),
    classicEmberSupport(),
    ember(),
    // extra plugins here
    babel({
      babelHelpers: 'runtime',
      extensions,
    }),
  ],
});
