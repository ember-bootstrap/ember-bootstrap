import { on } from '@ember/modifier';
import type { TemplateOnlyComponent } from '@ember/component/template-only';
import type { TitleTemplateSignature } from './title-signature.ts';

export default <template>
  {{! template-lint-disable no-nested-interactive }}
  <div class='card-header'>
    <h2 class='mb-0' ...attributes>
      <button
        class='btn btn-link
          {{if @disabled "disabled"}}
          {{if @collapsed "collapsed" "expanded"}}'
        type='button'
        disabled={{@disabled}}
        aria-controls={{@controls}}
        aria-expanded={{if @collapsed 'false' 'true'}}
        {{on 'click' @onClick}}
      >
        {{yield}}
      </button>
    </h2>
  </div>
</template> satisfies TemplateOnlyComponent<TitleTemplateSignature>;
