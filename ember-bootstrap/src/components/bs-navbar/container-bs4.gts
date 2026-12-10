import type { TemplateOnlyComponent } from '@ember/component/template-only';
import type { NavbarContainerSignature } from './container-signature.ts';

export default <template>
  {{#if @fluid}}
    {{yield}}
  {{else}}
    <div class='container'>
      {{yield}}
    </div>
  {{/if}}
</template> satisfies TemplateOnlyComponent<NavbarContainerSignature>;
