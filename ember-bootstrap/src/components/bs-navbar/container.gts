import { getOwnConfig, importSync, macroCondition } from '@embroider/macros';
import type { ComponentLike } from '@glint/template';
import type { EmberBootstrapMacrosConfig } from '../../macros-config.ts';
import type { NavbarContainerSignature } from './container-signature.ts';

type ContainerComponent = typeof import('./container-bs4.gts').default;

const NavbarContainer: ComponentLike<NavbarContainerSignature> = macroCondition(
  getOwnConfig<EmberBootstrapMacrosConfig | undefined>()?.isBS4 ?? false,
)
  ? (
      importSync('./container-bs4.js') as {
        default: ContainerComponent;
      }
    ).default
  : (
      importSync('./container-bs5.js') as {
        default: ContainerComponent;
      }
    ).default;

export default NavbarContainer;
