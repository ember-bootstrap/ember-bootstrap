import { fn } from '@ember/helper';
import { on } from '@ember/modifier';
import bsEq from '../../helpers/bs-eq.ts';
import type { TemplateOnlyComponent } from '@ember/component/template-only';
import type { CarouselIndicatorsSignature } from './indicators-signature.ts';

export default <template>
  <ol class='carousel-indicators'>
    {{#each @indicators as |_indicator index|}}
      <li
        role='button'
        class={{if (bsEq @currentIndex index) 'active'}}
        {{on 'click' (fn @toSlide index)}}
      />
    {{/each}}
  </ol>
</template> satisfies TemplateOnlyComponent<CarouselIndicatorsSignature>;
