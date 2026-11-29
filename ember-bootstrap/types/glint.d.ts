import '@glint/environment-ember-loose';

import type EmberBootstrapRegistry from '../addon/template-registry';
import type { EmbroiderMacrosRegistry } from '@embroider/macros';
import type { EmbroiderUtilRegistry } from '@embroider/util';
import type EmberElementHelperRegistry from 'ember-element-helper/template-registry';
import type EmberFocusTrapRegistry from 'ember-focus-trap/template-registry';
// We should avoid `@ember/render-modifiers` as it is an oudated pattern. But as long
// as haven't had the time refactoring away from it, we need the types.
//
// eslint-disable-next-line ember/no-at-ember-render-modifiers
import type RenderModifiersRegistry from '@ember/render-modifiers/template-registry';
import type RenderHelpersRegistry from 'ember-render-helpers/template-registry';
import type EmberStyleModifierRegistry from 'ember-style-modifier/template-registry';
import type defaultHelper from '../addon/helpers/bs-default';
import type eqHelper from '../addon/helpers/bs-eq';
import type noopHelper from '../addon/helpers/bs-noop';
import type sizeClassHelper from '../addon/helpers/bs-size-class';
import type typeClassHelper from '../addon/helpers/bs-type-class';
import type BsConditionalAttribute from '../addon/modifiers/bs-conditional-attribute';

import type { HelperLike } from '@glint/template';
import type { EmberBootstrapMacrosConfig } from '../addon/macros-config';
import type BsAccordionItem from '../addon/components/bs-accordion/item';
import type BsAccordionItemBody from '../addon/components/bs-accordion/item/body';
import type BsAccordionItemTitle from '../addon/components/bs-accordion/item/title';
import type BsButton from '../addon/components/bs-button';
import type BsCarouselSlide from '../addon/components/bs-carousel/slide';
import type BsModalHeaderClose from '../addon/components/bs-modal/header/close';
import type BsModalHeaderTitle from '../addon/components/bs-modal/header/title';
import type BsModalHeader from '../addon/components/bs-modal/header';
import type BsModalBody from '../addon/components/bs-modal/body';
import type BsModalFooter from '../addon/components/bs-modal/footer';
import type BsModalDialog from '../addon/components/bs-modal/footer';
import type BsProgressBar from '../addon/components/bs-progress/bar';

type macroGetOwnConfig = HelperLike<{
  Args: {
    Positional: [keyof EmberBootstrapMacrosConfig];
  };
  Return: boolean;
}>;

declare module '@glint/environment-ember-loose/registry' {
  export default interface Registry
    extends EmberBootstrapRegistry,
      EmberElementHelperRegistry,
      EmberFocusTrapRegistry,
      EmberStyleModifierRegistry,
      EmbroiderUtilRegistry,
      RenderModifiersRegistry,
      RenderHelpersRegistry {
    'bs-default': typeof defaultHelper;
    'bs-eq': typeof eqHelper;
    'bs-noop': typeof noopHelper;
    'bs-size-class': typeof sizeClassHelper;
    'bs-type-class': typeof typeClassHelper;
    'bs-conditional-attribute': typeof BsConditionalAttribute;

    'bs-accordion/item': typeof BsAccordionItem;
    'bs-accordion/item/body': typeof BsAccordionItemBody;
    'bs-accordion/item/title': typeof BsAccordionItemTitle;
    'bs-button': typeof BsButton;
    'bs-carousel/slide': typeof BsCarouselSlide;
    'bs-modal/header/close': typeof BsModalHeaderClose;
    'bs-modal/header/title': typeof BsModalHeaderTitle;
    'bs-modal/header': typeof BsModalHeader;
    'bs-modal/body': typeof BsModalBody;
    'bs-modal/footer': typeof BsModalFooter;
    'bs-modal/dialog': typeof BsModalDialog;
    'bs-progress/bar': typeof BsProgressBar;

    macroGetOwnConfig: macroGetOwnConfig;
    macroCondition: EmbroiderMacrosRegistry['macroCondition'];
  }
}
