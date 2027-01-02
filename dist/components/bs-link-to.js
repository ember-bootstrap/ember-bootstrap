import Component from '@glimmer/component';
import { service } from '@ember/service';
import { assert } from '@ember/debug';
import { LinkTo } from '@ember/routing';
import { precompileTemplate } from '@ember/template-compilation';
import { setComponentTemplate } from '@ember/component';
import { g, i } from 'decorator-transforms/runtime-esm';

/**
 This is largely copied from Ember.LinkComponent. It is used as extending from Ember.LinkComponent has been deprecated.
 We need this to
 * register ourselves to a parent component that needs to know `active` state due to Bootstrap markup requirements, see Nav/LinkTo
 * continue supporting positional params until we can remove support

 @class LinkComponent
 @namespace Components
 @extends Component
 @private
*/
class LinkComponent extends Component {
  static {
    g(this.prototype, "router", [service]);
  }
  #router = (i(this, "router"), void 0);
  get active() {
    if (!this.args.route) {
      return false;
    }
    return this.router.isActive(this.args.route, ...this.models, {
      queryParams: this.query
    });
  }
  get models() {
    const {
      model,
      models
    } = this.args;
    if (model !== undefined) {
      return [model];
    } else if (models !== undefined) {
      assert('The `@models` argument must be an array.', Array.isArray(models));
      return models;
    } else {
      return [];
    }
  }
  get query() {
    return this.args.query ?? {};
  }
  static {
    setComponentTemplate(precompileTemplate("<LinkTo @route={{@route}} @models={{this.models}} @query={{this.query}} @disabled={{@disabled}} class={{@attrClassInternal}} ...attributes>\n  {{yield}}\n</LinkTo>", {
      strictMode: true,
      scope: () => ({
        LinkTo
      })
    }), this);
  }
}

export { LinkComponent as default };
//# sourceMappingURL=bs-link-to.js.map
