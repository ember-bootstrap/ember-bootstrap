import type { TemplateOnlyComponent } from '@ember/component/template-only';
export interface TitleSignature {
    Blocks: {
        default: [];
    };
    Element: HTMLHeadingElement;
}
declare const _default: TemplateOnlyComponent<never> & (abstract new () => import("@glint/template/-private/integration").InvokableInstance<() => import("@glint/template/-private/integration").ComponentReturn<import("@glint/template/-private/integration").FlattenBlockParams<{
    default: {
        Params: {
            Positional: [];
        };
    };
}>, HTMLHeadingElement>> & import("@glint/template/-private/integration").HasContext<import("node_modules/@glint/environment-ember-loose/-private/dsl/integration-declarations").ComponentContext<null, TitleSignature>>);
export default _default;
