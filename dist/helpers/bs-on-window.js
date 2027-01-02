import GlobalEventListenerHelper from '../utils/global-event-listener-helper.js';

/**
 * Adds an event listener to `window` for as long as the helper is rendered:
 * `{{bsOnWindow "resize" this.handler}}`
 *
 * @class BsOnWindowHelper
 * @private
 */
class BsOnWindowHelper extends GlobalEventListenerHelper {
  get eventTarget() {
    return typeof window !== 'undefined' ? window : undefined;
  }
}

export { BsOnWindowHelper as default };
//# sourceMappingURL=bs-on-window.js.map
