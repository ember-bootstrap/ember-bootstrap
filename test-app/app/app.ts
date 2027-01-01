import Application from '@ember/application';
import Resolver from 'ember-resolver';
import loadInitializers from 'ember-load-initializers';
import config from 'test-app/config/environment';
import { getConfig, importSync, macroCondition } from '@embroider/macros';

// Import the CSS the way the setup guide tells apps to, so that the
// Bootstrap 4 scenarios fail if the package exports don't resolve it.
if (
  macroCondition(
    getConfig<{ isBS4?: boolean } | undefined>('ember-bootstrap')?.isBS4 ??
      false,
  )
) {
  importSync('ember-bootstrap/overwrites-for-bs4.css');
}

export default class App extends Application {
  modulePrefix = config.modulePrefix;
  podModulePrefix = config.podModulePrefix;
  Resolver = Resolver;
}

loadInitializers(App, config.modulePrefix);
