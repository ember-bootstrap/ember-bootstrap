import { babel } from '@rollup/plugin-babel';
import { Addon } from '@embroider/addon-dev/rollup';
import { readFileSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const addon = new Addon({
  srcDir: 'src',
  destDir: 'dist',
});

const rootDirectory = dirname(fileURLToPath(import.meta.url));

export default {
  output: addon.output(),
  plugins: [
    {
      name: 'bootstrap-4-css',
      buildStart() {
        const path = resolve(rootDirectory, 'src/overwrites-for-bs4.css');
        this.addWatchFile(path);
        this.emitFile({
          type: 'asset',
          fileName: 'overwrites-for-bs4.css',
          source: readFileSync(path),
        });
      },
    },
    addon.publicEntrypoints([
      '**/*.js',
      '**/*.ts',
      '**/*.gjs',
      '**/*.gts',
      'index.gts',
    ]),
    addon.appReexports([
      'components/bs-accordion.js',
      'components/bs-alert.js',
      'components/bs-button-group.js',
      'components/bs-button.js',
      'components/bs-carousel.js',
      'components/bs-collapse.js',
      'components/bs-dropdown.js',
      'components/bs-form.js',
      'components/bs-list-group.js',
      'components/bs-modal-simple.js',
      'components/bs-modal.js',
      'components/bs-nav.js',
      'components/bs-navbar.js',
      'components/bs-popover.js',
      'components/bs-progress.js',
      'components/bs-spinner.js',
      'components/bs-tab.js',
      'components/bs-tooltip.js',
    ]),
    addon.dependencies(),
    addon.importMetaGlob(),
    babel({
      extensions: ['.js', '.gjs', '.ts', '.gts'],
      babelHelpers: 'bundled',
      configFile: resolve(rootDirectory, './babel.publish.config.cjs'),
    }),
    addon.hbs(),
    addon.gjs(),
    addon.clean(),
  ],
};
