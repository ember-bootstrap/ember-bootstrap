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
declare const _default: TemplateOnlyComponent<never> & (abstract new () => import("@glint/template/-private/integration").InvokableInstance<(named?: import("@glint/template/-private/integration").NamedArgs<{
    onClick?: (event: MouseEvent) => void;
}> | undefined) => import("@glint/template/-private/integration").ComponentReturn<import("@glint/template/-private/integration").FlattenBlockParams<{
    default: {
        Params: {
            Positional: [];
        };
    };
}>, HTMLButtonElement>> & import("@glint/template/-private/integration").HasContext<import("node_modules/@glint/environment-ember-loose/-private/dsl/integration-declarations").ComponentContext<null, CloseSignature>>);
export default _default;
