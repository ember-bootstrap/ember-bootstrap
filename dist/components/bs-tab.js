import { action } from '@ember/object';
import Component from '@glimmer/component';
import { isPresent } from '@ember/utils';
import TabPane from './bs-tab/pane.js';
import { tracked } from '@glimmer/tracking';
import { schedule } from '@ember/runloop';
import didUpdate from '@ember/render-modifiers/modifiers/did-update';
import { fn, hash } from '@ember/helper';
import bsDefault from '../helpers/bs-default.js';
import Nav from './bs-nav.js';
import bsContains from '../helpers/bs-contains.js';
import eq from '../helpers/bs-eq.js';
import { on } from '@ember/modifier';
import { precompileTemplate } from '@ember/template-compilation';
import { setComponentTemplate } from '@ember/component';
import { g, i, n } from 'decorator-transforms/runtime-esm';

class Tab extends Component {
  /**
  * Type of nav, either "pills" or "tabs"
  *
  * @property type
  * @type String
  * @default 'tabs'
  * @public
  */
  get type() {
    return this.args.type ?? 'tabs';
  }
  /**
  * @property paneComponent
  * @type {String}
  * @private
  */ /**
     * @property navComponent
     * @type {String}
     * @private
     */ /**
        * By default, the tabs will be automatically generated using the available [TabPane](Components.TabPane.html)
        * components. If set to true, you can deactivate this and set up the tabs manually. See the example above.
        *
        * @property customTabs
        * @type boolean
        * @default false
        * @public
        */
  get customTabs() {
    return this.args.customTabs ?? false;
  }
  static {
    g(this.prototype, "children", [tracked], function () {
      return [];
    });
  }
  #children = (i(this, "children"), void 0);
  /**
  * The id (`id`) of the active [TabPane](Components.TabPane.html).
  * By default, the first tab will be active, but this can be changed by setting this property
  *
  * ```hbs
  * {{#bs-tab activeId="pane2"}}
  *   {{#tab.pane id="pane1" title="Tab 1"}}
  *      ...
  *   {{/tab.pane}}
  *   {{#tab.pane id="pane1" title="Tab 1"}}
  *     ...
  *   {{/tab.pane}}
  * {{/bs-tab}}
  * ```
  *
  * When the selection is changed by user interaction this property will not update by using two-way bindings in order
  * to follow DDAU best practices. If you want to react to such changes, subscribe to the `onChange` action
  *
  * @property activeId
  * @type string
  * @public
  */
  get activeId() {
    return this.selectedId ?? this.childPanes[0]?.id;
  }
  /**
  * @property selectedId
  * @private
  */
  static {
    g(this.prototype, "selectedId", [tracked]);
  }
  #selectedId = (i(this, "selectedId"), void 0);
  /**
  * Set to false to disable the fade animation when switching tabs.
  *
  * @property fade
  * @type boolean
  * @default true
  * @public
  */
  get fade() {
    return this.args.fade ?? true;
  }
  /**
  * The duration of the fade animation
  *
  * @property fadeDuration
  * @type number
  * @default 150
  * @public
  */
  get fadeDuration() {
    return this.args.fadeDuration ?? 150;
  }
  /**
  * This action is called when switching the active tab, with the new and previous pane id
  *
  * You can return false to prevent changing the active tab automatically, and do that in your action by
  * setting `activeId`.
  *
  * @event onChange
  * @public
  */ /**
     * All `TabPane` child components
     *
     * @property childPanes
     * @type array
     * @readonly
     * @private
     */
  get childPanes() {
    return this.children.filter(child => child instanceof TabPane);
  }
  /**
  * Array of objects that define the tab structure
  *
  * @property navItems
  * @type array
  * @readonly
  * @private
  */
  get navItems() {
    let items = [];
    this.childPanes.forEach(pane => {
      let groupTitle = pane.groupTitle;
      let item = {
        id: pane.id,
        title: pane.title
      };
      if (isPresent(groupTitle)) {
        let group = items.find(item => item.groupTitle === groupTitle);
        if (group) {
          group.children.push(item);
          group.childIds.push(item.id);
        } else {
          items.push({
            isGroup: true,
            groupTitle,
            children: [item],
            childIds: [item.id]
          });
        }
      } else {
        items.push(item);
      }
    });
    return items;
  }
  handleTabClick(id, event) {
    event.preventDefault();
    this.select(id, event);
  }
  static {
    n(this.prototype, "handleTabClick", [action]);
  }
  select(id) {
    let previous = this.activeId;
    if (this.args.onChange?.(id, previous) !== false) {
      // change active tab when `onChange` does not return false
      this.selectedId = id;
    }
  }
  static {
    n(this.prototype, "select", [action]);
  }
  registerChild(element) {
    schedule('actions', this, () => {
      this.children = [...this.children, element];
    });
  }
  static {
    n(this.prototype, "registerChild", [action]);
  }
  unregisterChild(element) {
    schedule('actions', this, () => {
      this.children = this.children.filter(value => value !== element);
    });
  }
  static {
    n(this.prototype, "unregisterChild", [action]);
  }
  listenToActiveId() {
    this.selectedId = this.args.activeId;
  }
  static {
    n(this.prototype, "listenToActiveId", [action]);
  }
  static {
    setComponentTemplate(precompileTemplate("{{!-- @glint-nocheck --}}\n<div ...attributes {{didUpdate this.listenToActiveId @activeId}}>\n  {{#if this.customTabs}}\n    {{yield (hash pane=(component (bsDefault @paneComponent (component TabPane)) parent=this activeId=this.activeId fade=this.fade fadeTransition=this.fadeTransition registerChild=this.registerChild unregisterChild=this.unregisterChild) activeId=this.activeId select=this.select)}}\n  {{else}}\n    {{#let (bsDefault @navComponent (component BsNav)) as |NavComponent|}}\n      <NavComponent @type={{this.type}} role=\"tablist\" as |Nav|>\n        {{#each this.navItems as |item|}}\n          {{#if item.isGroup}}\n            <Nav.dropdown class={{if (bsContains item.childIds this.activeId) \"active\"}} role=\"presentation\" as |DD|>\n              <DD.toggle>{{item.groupTitle}}\n                <span class=\"caret\"></span></DD.toggle>\n              <DD.menu as |Menu|>\n                {{#each item.children as |subItem|}}\n                  <Menu.item>\n                    {{!-- template-lint-disable require-context-role --}}\n                    <a href=\"#{{subItem.id}}\" role=\"tab\" class=\"dropdown-item\n                        {{if (bsEq this.activeId subItem.id) \"active\"}}\" {{on \"click\" (fn this.handleTabClick subItem.id)}}>\n                      {{subItem.title}}\n                    </a>\n                  </Menu.item>\n                {{/each}}\n              </DD.menu>\n            </Nav.dropdown>\n          {{else}}\n            <Nav.item @active={{bsEq item.id this.activeId}} role=\"presentation\">\n              <a href=\"#{{item.id}}\" role=\"tab\" class=\"nav-link\n                  {{if (bsEq this.activeId item.id) \"active\"}}\" aria-selected={{if (bsEq this.activeId item.id) \"true\" \"false\"}} {{on \"click\" (fn this.handleTabClick item.id)}}>\n                {{item.title}}\n              </a>\n            </Nav.item>\n          {{/if}}\n        {{/each}}\n      </NavComponent>\n    {{/let}}\n\n    <div class=\"tab-content\">\n      {{yield (hash pane=(component (bsDefault @paneComponent (component TabPane)) parent=this activeId=this.activeId fade=this.fade fadeTransition=this.fadeTransition registerChild=this.registerChild unregisterChild=this.unregisterChild) activeId=this.activeId select=this.select)}}\n    </div>\n  {{/if}}\n\n</div>", {
      strictMode: true,
      scope: () => ({
        didUpdate,
        hash,
        bsDefault,
        TabPane,
        BsNav: Nav,
        bsContains,
        bsEq: eq,
        on,
        fn
      })
    }), this);
  }
}

export { Tab as default };
//# sourceMappingURL=bs-tab.js.map
