import EmberApp from 'ember-cli/lib/broccoli/ember-app.js';
import { compatBuild } from '@embroider/compat';

const isBS4 = process.env.BOOTSTRAPVERSION === '4';

export default async function (defaults) {
  const { buildOnce } = await import('@embroider/vite');

  const app = new EmberApp(defaults, {
    // Bootstrap 5 is the default. Only configure ember-bootstrap for
    // Bootstrap 4, so that the Bootstrap 5 test runs cover apps without any
    // config.
    '@embroider/macros': isBS4
      ? { setConfig: { 'ember-bootstrap': { isBS4: true } } }
      : {},
  });

  if (isBS4) {
    app.import('node_modules/bootstrap4/dist/css/bootstrap.css');
    app.import('node_modules/ember-bootstrap/overwrites-for-bs4.css');
  } else {
    app.import('node_modules/bootstrap/dist/css/bootstrap.css');
  }

  return compatBuild(app, buildOnce);
}
