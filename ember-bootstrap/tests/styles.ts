/**
 * Loads the CSS of the Bootstrap version under test. `macroCondition` removes
 * the branch of the other version at build time.
 */
import { getOwnConfig, importSync, macroCondition } from '@embroider/macros';
import type { EmberBootstrapMacrosConfig } from '../src/macros-config';

if (
  macroCondition(getOwnConfig<EmberBootstrapMacrosConfig>()?.isBS4 ?? false)
) {
  importSync('bootstrap4/dist/css/bootstrap.css');
  importSync('../overwrites-for-bs4.css');
} else {
  importSync('bootstrap/dist/css/bootstrap.css');
}
