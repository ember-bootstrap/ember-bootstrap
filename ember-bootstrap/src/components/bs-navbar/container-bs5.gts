import type { TemplateOnlyComponent } from '@ember/component/template-only';
import type { NavbarContainerSignature } from './container-signature.ts';

export default <template>
  <div class={{@containerClass}}>
    {{yield}}
  </div>
</template> satisfies TemplateOnlyComponent<NavbarContainerSignature>;
