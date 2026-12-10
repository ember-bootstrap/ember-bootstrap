import { getOwnConfig, importSync, macroCondition } from '@embroider/macros';
import type { EmberBootstrapMacrosConfig } from '../macros-config.ts';

type CloseIconComponent = typeof import('./bs-close-icon-bs4.gts').default;

const CloseIcon = macroCondition(
  getOwnConfig<EmberBootstrapMacrosConfig | undefined>()?.isBS4 ?? false,
)
  ? (
      importSync('./bs-close-icon-bs4.js') as {
        default: CloseIconComponent;
      }
    ).default
  : (
      importSync('./bs-close-icon-bs5.js') as {
        default: CloseIconComponent;
      }
    ).default;

export default CloseIcon;
