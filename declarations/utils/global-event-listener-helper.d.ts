import Helper from '@ember/component/helper';
export interface GlobalEventListenerSignature<EventMap> {
    Args: {
        Positional: [
            eventName: keyof EventMap & string,
            callback: (event: Event) => void
        ];
        Named: Pick<AddEventListenerOptions, 'capture' | 'once' | 'passive'>;
    };
    Return: void;
}
type Positional<EventMap> = GlobalEventListenerSignature<EventMap>['Args']['Positional'];
type Named<EventMap> = GlobalEventListenerSignature<EventMap>['Args']['Named'];
interface Listener {
    target: EventTarget;
    eventName: string;
    callback: (event: Event) => void;
    options: AddEventListenerOptions;
}
/**
 * Base class for the `bs-on-document` and `bs-on-window` helpers. It adds an event listener to the global event
 * target returned by `eventTarget`, replaces it when the arguments change, and removes it when the helper is
 * destroyed. Named arguments (e.g. `capture=true`) are passed as listener options.
 *
 * When the global is missing or is not an event target (FastBoot defines a `window` without `addEventListener`), it
 * does nothing.
 *
 * @class GlobalEventListenerHelper
 * @private
 */
export default class GlobalEventListenerHelper<EventMap> extends Helper<GlobalEventListenerSignature<EventMap>> {
    /**
     * @property eventTarget
     * @type EventTarget|undefined
     * @private
     */
    get eventTarget(): EventTarget | undefined;
    listener: Listener | null;
    compute([eventName, callback]: Positional<EventMap>, options: Named<EventMap>): void;
    removeListener(): void;
    willDestroy(): void;
}
export {};
