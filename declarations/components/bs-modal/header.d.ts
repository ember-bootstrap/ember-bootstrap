import type { ComponentLike } from '@glint/template';
import type { TitleSignature } from './header/title.gts';
import type { CloseSignature } from './header/close.gts';
import type { TemplateOnlyComponent } from '@ember/component/template-only';
export interface HeaderSignature {
    Args: {
        closeButton?: boolean;
        title?: string;
        titleComponent?: ComponentLike<TitleSignature>;
        closeComponent?: ComponentLike<CloseSignature>;
        onClose?: () => void;
    };
    Blocks: {
        default: [
            {
                title: ComponentLike<TitleSignature>;
                close: ComponentLike<CloseSignature>;
            }
        ];
    };
    Element: HTMLDivElement;
}
declare const _default: TemplateOnlyComponent<never> & (abstract new () => import("@glint/template/-private/integration").InvokableInstance<(named?: import("@glint/template/-private/integration").NamedArgs<{
    closeButton?: boolean;
    title?: string;
    titleComponent?: ComponentLike<TitleSignature>;
    closeComponent?: ComponentLike<CloseSignature>;
    onClose?: () => void;
}> | undefined) => import("@glint/template/-private/integration").ComponentReturn<import("@glint/template/-private/integration").FlattenBlockParams<{
    default: {
        Params: {
            Positional: [{
                title: ComponentLike<TitleSignature>;
                close: ComponentLike<CloseSignature>;
            }];
        };
    };
}>, HTMLDivElement>> & import("@glint/template/-private/integration").HasContext<import("node_modules/@glint/environment-ember-loose/-private/dsl/integration-declarations").ComponentContext<null, HeaderSignature>>);
export default _default;
