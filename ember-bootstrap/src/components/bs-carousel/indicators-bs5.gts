import { fn } from '@ember/helper';
import { on } from '@ember/modifier';
import bsEq from '../../helpers/bs-eq.ts';
import type { TemplateOnlyComponent } from '@ember/component/template-only';
import type { CarouselIndicatorsSignature } from './indicators-signature.ts';

export default <template>
  <div class='carousel-indicators'>
    {{#each @indicators as |_indicator index|}}
      <button
        data-bs-target
        type='button'
        class={{if (bsEq @currentIndex index) 'active'}}
        aria-current='{{bsEq @currentIndex index}}'
        {{on 'click' (fn @toSlide index)}}
      />
    {{/each}}
  </div>
</template> satisfies TemplateOnlyComponent<CarouselIndicatorsSignature>;
