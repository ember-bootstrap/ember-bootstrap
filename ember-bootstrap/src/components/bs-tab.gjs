import { action } from '@ember/object';
import Component from '@glimmer/component';
import isBlank from '../utils/is-blank.ts';
import TabPane from './bs-tab/pane.gjs';
import { tracked } from '@glimmer/tracking';
import { schedule } from '@ember/runloop';
import didUpdate from '@ember/render-modifiers/modifiers/did-update';
import { hash, fn } from '@ember/helper';
import bsDefault from '../helpers/bs-default.ts';
import BsNav from './bs-nav.gjs';
import bsContains from '../helpers/bs-contains.js';
import bsEq from '../helpers/bs-eq.ts';
import { on } from '@ember/modifier';

/**
  Tab component for dynamic tab functionality that mimics the behaviour of Bootstrap's tab.js plugin,
  see http://getbootstrap.com/javascript/#tabs

  ### Usage

  Just nest any number of yielded [Components.TabPane](Components.TabPane.html) components that hold the tab content.
  The tab navigation is automatically generated from the tab panes' `title` property:

  ```hbs
  <BsTab as |tab|>
    <tab.pane @title="Tab 1">
      <p> ... </p>
    </tab.pane>
    <tab.pane @title="Tab 2">
      <p> ... </p>
    </tab.pane>
  </BsTab>
  ```

  ### Groupable (dropdown) tabs

  Bootstrap's support for dropdown menus as tab navigation is mimiced by the use of the `groupTitle` property.
  All panes with the same `groupTitle` will be put inside the menu of a [Components.Dropdown](Components.Dropdown.html)
  component with `groupTitle` being the dropdown's title:

  ```hbs
  <BsTab as |tab|>
    <tab.pane @title="Tab 1">
      <p> ... </p>
    </tab.pane>
    <tab.pane @title="Tab 2">
      <p> ... </p>
    </tab.pane>
    <tab.pane @title="Tab 3" @groupTitle="Dropdown">
      <p> ... </p>
    </tab.pane>
    <tab.pane @title="Tab 4" @groupTitle="Dropdown">
      <p> ... </p>
    </tab.pane>
  </BsTab>
  ```

  ### Custom tabs

  When having the tab pane's `title` as the tab navigation title is not sufficient, for example because you want to
  integrate some other dynamic content, maybe even other components in the tab navigation item, then you have to set up
  your navigation by yourself.

  Set `customTabs` to true to deactivate the automatic tab navigation generation. Then set up your navigation, probably
  using a [Components.Nav](Components.Nav.html) component. The tab component yields the `activeId` property as well as
  its `select` action, which you would have to use to manually set the `active` state of the navigation items and to
  trigger the selection of the different tab panes, using their ids:

  ```gjs
  import { fn } from '@ember/helper';
  import { on } from '@ember/modifier';
  import BsNav from 'ember-bootstrap/components/bs-nav';
  import BsTab from 'ember-bootstrap/components/bs-tab';

  const eq = (a, b) => a === b;

  <template>
    <BsTab @customTabs={{true}} as |tab|>
      <BsNav @type="tabs" as |nav|>
        <nav.item @active={{eq tab.activeId "pane1"}}><a href="#pane1" role="tab" {{on "click" (fn tab.select "pane1")}}>Tab 1</a></nav.item>
        <nav.item @active={{eq tab.activeId "pane2"}}><a href="#pane2" role="tab" {{on "click" (fn tab.select "pane2")}}>Tab 2 <span class="badge">5</span></a></nav.item>
      </BsNav>
      <div class="tab-content">
        <tab.pane @id="pane1" @title="Tab 1">
          <p> ... </p>
        </tab.pane>
        <tab.pane @id="pane2" @title="Tab 2">
          <p> ... </p>
        </tab.pane>
      </div>
    </BsTab>
  </template>
  ```

  The `eq` function in the example above is a plain function used as a helper. You may use the `eq` helper of the
  [ember-truth-helpers](https://github.com/jmurphyau/ember-truth-helpers) addon instead.

  ### Routable tabs

  The tab component purpose is to have panes of content, that are all in DOM at the same time and that are activated and
  deactivated dynamically, just as the  original Bootstrap implementation.

  If you want to have the content delivered through individual sub routes, just use
  the [Components.Nav](Components.Nav.html) component and an `{{outlet}}` that show the nested routes' content:

  ```hbs
  <div>
    <BsNav @type="tabs" as |nav|>
      <nav.item>
        <nav.linkTo @route="tabs.index">Tab 1</nav.linkTo>
      </nav.item>
      <nav.item>
        <nav.linkTo @route="tabs.other">Tab 3</nav.linkTo>
      </nav.item>
    </BsNav>
  </div>
  ```

  *Note that only invoking the component in a template as shown above is considered part of its public API. Extending from it (subclassing) is generally not supported, and may break at any time.*

  @class Tab
  @namespace Components
  @extends Component
  @public
*/
export default class Tab extends Component {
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
   */

  /**
   * @property navComponent
   * @type {String}
   * @private
   */

  /**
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

  @tracked
  children = [];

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
  @tracked
  selectedId;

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
   */

  /**
   * All `TabPane` child components
   *
   * @property childPanes
   * @type array
   * @readonly
   * @private
   */
  get childPanes() {
    return this.children.filter((child) => child instanceof TabPane);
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
    this.childPanes.forEach((pane) => {
      let groupTitle = pane.groupTitle;
      let item = { id: pane.id, title: pane.title };
      if (!isBlank(groupTitle)) {
        let group = items.find((item) => item.groupTitle === groupTitle);
        if (group) {
          group.children.push(item);
          group.childIds.push(item.id);
        } else {
          items.push({
            isGroup: true,
            groupTitle,
            children: [item],
            childIds: [item.id],
          });
        }
      } else {
        items.push(item);
      }
    });
    return items;
  }

  @action
  handleTabClick(id, event) {
    event.preventDefault();
    this.select(id, event);
  }

  @action
  select(id) {
    let previous = this.activeId;
    if (this.args.onChange?.(id, previous) !== false) {
      // change active tab when `onChange` does not return false
      this.selectedId = id;
    }
  }

  @action
  registerChild(element) {
    schedule('actions', this, () => {
      this.children = [...this.children, element];
    });
  }

  @action
  unregisterChild(element) {
    schedule('actions', this, () => {
      this.children = this.children.filter((value) => value !== element);
    });
  }

  @action
  listenToActiveId() {
    this.selectedId = this.args.activeId;
  }

  <template>
    {{! @glint-nocheck }}
    <div ...attributes {{didUpdate this.listenToActiveId @activeId}}>
      {{#if this.customTabs}}
        {{yield
          (hash
            pane=(component
              (bsDefault @paneComponent (component TabPane))
              parent=this
              activeId=this.activeId
              fade=this.fade
              fadeTransition=this.fadeTransition
              registerChild=this.registerChild
              unregisterChild=this.unregisterChild
            )
            activeId=this.activeId
            select=this.select
          )
        }}
      {{else}}
        {{#let (bsDefault @navComponent (component BsNav)) as |NavComponent|}}
          <NavComponent @type={{this.type}} role='tablist' as |Nav|>
            {{#each this.navItems as |item|}}
              {{#if item.isGroup}}
                <Nav.dropdown
                  class={{if (bsContains item.childIds this.activeId) 'active'}}
                  role='presentation'
                  as |DD|
                >
                  <DD.toggle>{{item.groupTitle}}
                    <span class='caret'></span></DD.toggle>
                  <DD.menu as |Menu|>
                    {{#each item.children as |subItem|}}
                      <Menu.item>
                        {{! template-lint-disable require-context-role }}
                        <a
                          href='#{{subItem.id}}'
                          role='tab'
                          class='dropdown-item
                            {{if (bsEq this.activeId subItem.id) "active"}}'
                          {{on 'click' (fn this.handleTabClick subItem.id)}}
                        >
                          {{subItem.title}}
                        </a>
                      </Menu.item>
                    {{/each}}
                  </DD.menu>
                </Nav.dropdown>
              {{else}}
                <Nav.item
                  @active={{bsEq item.id this.activeId}}
                  role='presentation'
                >
                  <a
                    href='#{{item.id}}'
                    role='tab'
                    class='nav-link
                      {{if (bsEq this.activeId item.id) "active"}}'
                    aria-selected={{if
                      (bsEq this.activeId item.id)
                      'true'
                      'false'
                    }}
                    {{on 'click' (fn this.handleTabClick item.id)}}
                  >
                    {{item.title}}
                  </a>
                </Nav.item>
              {{/if}}
            {{/each}}
          </NavComponent>
        {{/let}}

        <div class='tab-content'>
          {{yield
            (hash
              pane=(component
                (bsDefault @paneComponent (component TabPane))
                parent=this
                activeId=this.activeId
                fade=this.fade
                fadeTransition=this.fadeTransition
                registerChild=this.registerChild
                unregisterChild=this.unregisterChild
              )
              activeId=this.activeId
              select=this.select
            )
          }}
        </div>
      {{/if}}

    </div>
  </template>
}
