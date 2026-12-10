import { getOwnConfig, macroCondition } from '@embroider/macros';
import type { EmberBootstrapMacrosConfig } from '../macros-config.ts';

const classes = macroCondition(
  getOwnConfig<EmberBootstrapMacrosConfig | undefined>()?.isBS4 ?? false,
)
  ? {
      accordionBody: 'card-body',
      accordionItem: 'card',
      btnBlock: 'btn-block',
      carouselItemLeft: 'carousel-item-left',
      carouselItemRight: 'carousel-item-right',
      closeButton: 'close',
      formGroup: 'form-group',
      formGroupHorizontal: 'row',
      formGroupVerticalSpacing: '',
      formLabel: '',
      screenReaderOnly: 'sr-only',
      switchGroup: 'custom-control custom-switch',
      switchInput: 'custom-control-input',
      switchLabel: 'custom-control-label',
    }
  : {
      accordionBody: 'accordion-body',
      accordionItem: 'accordion-item',
      btnBlock: '',
      carouselItemLeft: 'carousel-item-start',
      carouselItemRight: 'carousel-item-end',
      closeButton: 'btn-close',
      formGroup: '',
      formGroupHorizontal: 'row mb-3',
      formGroupVerticalSpacing: 'mb-3',
      formLabel: 'form-label',
      screenReaderOnly: 'visually-hidden',
      switchGroup: 'form-check form-switch',
      switchInput: 'form-check-input',
      switchLabel: 'form-check-label',
    };

export default classes;
