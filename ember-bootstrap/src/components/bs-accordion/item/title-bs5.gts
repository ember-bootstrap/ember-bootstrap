import { on } from '@ember/modifier';
import type { TemplateOnlyComponent } from '@ember/component/template-only';
import type { TitleTemplateSignature } from './title-signature.ts';

export default <template>
  {{! template-lint-disable no-nested-interactive }}
  <h2 class='accordion-header' ...attributes>
    <button
      class='accordion-button
        {{if @disabled "disabled"}}
        {{if @collapsed "collapsed"}}'
      type='button'
      disabled={{@disabled}}
      aria-controls={{@controls}}
      aria-expanded={{if @collapsed 'false' 'true'}}
      {{on 'click' @onClick}}
    >
      {{yield}}
    </button>
  </h2>
</template> satisfies TemplateOnlyComponent<TitleTemplateSignature>;
