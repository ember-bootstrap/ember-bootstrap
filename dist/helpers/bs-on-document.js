import GlobalEventListenerHelper from '../utils/global-event-listener-helper.js';

/**
 * Adds an event listener to `document` for as long as the helper is rendered:
 * `{{bsOnDocument "click" this.handler capture=true}}`
 *
 * @class BsOnDocumentHelper
 * @private
 */
class BsOnDocumentHelper extends GlobalEventListenerHelper {
  get eventTarget() {
    return typeof document !== 'undefined' ? document : undefined;
  }
}

export { BsOnDocumentHelper as default };
//# sourceMappingURL=bs-on-document.js.map
