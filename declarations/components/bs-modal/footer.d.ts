import type { ComponentLike } from '@glint/template';
import type { TemplateOnlyComponent } from '@ember/component/template-only';
export interface FooterSignature {
    Args: {
        buttonComponent?: ComponentLike<{
            Element: Element;
            Args: {
                type?: string;
                onClick?: () => void;
            };
            Blocks: {
                default: [unknown];
            };
        }>;
        closeTitle?: string;
        onClose?: (event?: MouseEvent) => void;
        onSubmit?: (event?: SubmitEvent) => void;
        submitButtonType?: string;
        submitDisabled?: boolean;
        submitTitle?: string;
    };
    Blocks: {
        default: [];
    };
    Element: HTMLDivElement;
}
declare const _default: TemplateOnlyComponent<never> & (abstract new () => import("@glint/template/-private/integration").InvokableInstance<(named?: import("@glint/template/-private/integration").NamedArgs<{
    buttonComponent?: ComponentLike<{
        Element: Element;
        Args: {
            type?: string;
            onClick?: () => void;
        };
        Blocks: {
            default: [unknown];
        };
    }>;
    closeTitle?: string;
    onClose?: (event?: MouseEvent) => void;
    onSubmit?: (event?: SubmitEvent) => void;
    submitButtonType?: string;
    submitDisabled?: boolean;
    submitTitle?: string;
}> | undefined) => import("@glint/template/-private/integration").ComponentReturn<import("@glint/template/-private/integration").FlattenBlockParams<{
    default: {
        Params: {
            Positional: [];
        };
    };
}>, HTMLDivElement>> & import("@glint/template/-private/integration").HasContext<import("node_modules/@glint/environment-ember-loose/-private/dsl/integration-declarations").ComponentContext<null, FooterSignature>>);
export default _default;
