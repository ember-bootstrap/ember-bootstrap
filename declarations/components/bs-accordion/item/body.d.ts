import { type TemplateOnlyComponent } from '@ember/component/template-only';
/**
 Component for an accordion item body.

 See [Components.Accordion](Components.Accordion.html) for examples.

 @class AccordionItemBody
 @namespace Components
 @extends Ember.Component
 @public
 */
/**
 * @property collapsed
 * @type boolean
 * @public
 */
export interface BodySignature {
    Args: {
        collapsableId?: string;
        collapsed?: boolean;
        describedby?: string;
    };
    Blocks: {
        default: [];
    };
}
declare const _default: TemplateOnlyComponent<never> & (abstract new () => import("@glint/template/-private/integration").InvokableInstance<(named?: import("@glint/template/-private/integration").NamedArgs<{
    collapsableId?: string;
    collapsed?: boolean;
    describedby?: string;
}> | undefined) => import("@glint/template/-private/integration").ComponentReturn<import("@glint/template/-private/integration").FlattenBlockParams<{
    default: {
        Params: {
            Positional: [];
        };
    };
}>, unknown>> & import("@glint/template/-private/integration").HasContext<import("node_modules/@glint/environment-ember-loose/-private/dsl/integration-declarations").ComponentContext<null, BodySignature>>);
export default _default;
