import { getOwnConfig, importSync, macroCondition } from '@embroider/macros';
import type { ComponentLike } from '@glint/template';
import type { EmberBootstrapMacrosConfig } from '../../../macros-config.ts';
import type { TitleTemplateSignature } from './title-signature.ts';

type TitleComponent = typeof import('./title-bs4.gts').default;

const TitleTemplate: ComponentLike<TitleTemplateSignature> = macroCondition(
  getOwnConfig<EmberBootstrapMacrosConfig | undefined>()?.isBS4 ?? false,
)
  ? (
      importSync('./title-bs4.js') as {
        default: TitleComponent;
      }
    ).default
  : (
      importSync('./title-bs5.js') as {
        default: TitleComponent;
      }
    ).default;

export default TitleTemplate;
