import { getOwnConfig, importSync, macroCondition } from '@embroider/macros';
import type { ComponentLike } from '@glint/template';
import type { EmberBootstrapMacrosConfig } from '../../macros-config.ts';
import type { CarouselIndicatorsSignature } from './indicators-signature.ts';

type IndicatorsComponent = typeof import('./indicators-bs4.gts').default;

const Indicators: ComponentLike<CarouselIndicatorsSignature> = macroCondition(
  getOwnConfig<EmberBootstrapMacrosConfig | undefined>()?.isBS4 ?? false,
)
  ? (
      importSync('./indicators-bs4.js') as {
        default: IndicatorsComponent;
      }
    ).default
  : (
      importSync('./indicators-bs5.js') as {
        default: IndicatorsComponent;
      }
    ).default;

export default Indicators;
