import BsCloseIcon from '../../bs-close-icon.gts';
import bootstrapClasses from '../../../utils/bootstrap-classes.ts';
import { on } from '@ember/modifier';
import bsDefault from '../../../helpers/bs-default.ts';
import bsNoop from '../../../helpers/bs-noop.ts';
import type { TemplateOnlyComponent } from '@ember/component/template-only';

export interface CloseSignature {
  Args: {
    onClick?: (event: MouseEvent) => void;
  };
  Blocks: {
    default: [];
  };
  Element: HTMLButtonElement;
}

export default <template>
  <button
    type='button'
    aria-label='Close'
    class={{bootstrapClasses.closeButton}}
    ...attributes
    {{on 'click' (bsDefault @onClick (bsNoop))}}
  >
    <BsCloseIcon />
  </button>
</template> satisfies TemplateOnlyComponent<CloseSignature>;
