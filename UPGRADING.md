# Upgrading from v6 to v7

Ember Bootstrap v7 is a v2 addon. Most of its breaking changes come from that: the addon no longer touches your app's build, so a few things it used to do for you are now done in your app. This guide walks through every change you may need to make, in an order that gets your app building again as early as possible.

Upgrade to the latest 6.x release first and fix all deprecation warnings Ember Bootstrap logs. Then go through the steps below.

1. [Check the requirements](#1-check-the-requirements)
2. [Bootstrap 4: configure it with `@embroider/macros`](#2-bootstrap-4-configure-it-with-embroidermacros)
3. [Import Bootstrap's CSS yourself](#3-import-bootstraps-css-yourself)
4. [Bootstrap 4: import the overwrites CSS](#4-bootstrap-4-import-the-overwrites-css)
5. [Add the wormhole target](#5-add-the-wormhole-target)
6. [Remove the `include` and `exclude` options](#6-remove-the-include-and-exclude-options)
7. [Use nested components through their parent](#7-use-nested-components-through-their-parent)
8. [Dropdowns: use `dd.toggle` instead of `dd.button`](#8-dropdowns-use-ddtoggle-instead-of-ddbutton)
9. [Navs and dropdown menus: use `linkTo` instead of `link-to`](#9-navs-and-dropdown-menus-use-linkto-instead-of-link-to)
10. [Update CSS and test selectors for changed markup](#10-update-css-and-test-selectors-for-changed-markup)
11. [Replace removed features](#11-replace-removed-features)

## 1. Check the requirements

|                                         | v6                | v7                |
| --------------------------------------- | ----------------- | ----------------- |
| Node                                    | 18, 20 and above  | 22, 24, 26+       |
| `ember-source`                          | 4.8 and above     | 5.12 and above    |
| Ember CLI                               | 4.8 and above     | 5.12 and above    |
| `ember-auto-import` (classic apps)      | not needed        | v2                |
| `ember-concurrency`                     | v2, v3 or v4      | v5                |
| `@ember/test-helpers` (if installed)    | no requirement    | v5                |
| `@glimmer/component`, `@glimmer/tracking` | peer dependencies | not needed        |

Ember Bootstrap depends on `ember-concurrency` v5. If your app uses `ember-concurrency` itself, upgrade it to v5 too, so that only one copy is installed. v5 only supports tasks defined with an async arrow function:

```js
// Before
import { task } from 'ember-concurrency';

export default class SaveButton extends Component {
  @task *save() {
    yield this.args.model.save();
  }
}
```

```js
// After
import { task } from 'ember-concurrency';

export default class SaveButton extends Component {
  save = task(async () => {
    await this.args.model.save();
  });
}
```

These tasks need ember-concurrency's Babel plugin. If your app doesn't register it yet, add it:

```js
// Classic app: ember-cli-build.js
const app = new EmberApp(defaults, {
  babel: {
    plugins: [
      require.resolve('ember-concurrency/async-arrow-task-transform'),
    ],
  },
});
```

If your app has its own Babel config file, as Vite apps do, add the plugin to `plugins` there instead.

See the [ember-concurrency changelog](https://github.com/machty/ember-concurrency/blob/master/CHANGELOG.md) for everything else v5 changed.

## 2. Bootstrap 4: configure it with `@embroider/macros`

The `bootstrapVersion` option is gone. v7 ignores it without an error and renders Bootstrap 5 markup.

```js
// Before: ember-cli-build.js
const app = new EmberApp(defaults, {
  'ember-bootstrap': {
    bootstrapVersion: 4,
  },
});
```

```js
// After: ember-cli-build.js
const app = new EmberApp(defaults, {
  '@embroider/macros': {
    setConfig: {
      'ember-bootstrap': {
        isBS4: true,
      },
    },
  },
});
```

Your app needs `@embroider/macros` as its own dependency. Otherwise a classic build ignores this configuration and renders Bootstrap 5 markup. Install it if it's not in your `package.json` yet:

```bash
npm install --save-dev @embroider/macros
```

Bootstrap 5 is the default and needs no configuration. If you use Bootstrap 5, remove the `'ember-bootstrap'` options from `ember-cli-build.js` entirely.

## 3. Import Bootstrap's CSS yourself

Ember Bootstrap no longer adds Bootstrap's CSS to your app. The `importBootstrapCSS` option and the `ember-bootstrap/bootstrap` Sass alias are removed.

```js
// Before: ember-cli-build.js (importBootstrapCSS was true by default)
const app = new EmberApp(defaults, {
  'ember-bootstrap': {
    importBootstrapCSS: true,
  },
});
```

```js
// After, classic app: ember-cli-build.js
const app = new EmberApp(defaults, {});

app.import('node_modules/bootstrap/dist/css/bootstrap.css');
```

```js
// After, Embroider or Vite app: app/app.js
import 'bootstrap/dist/css/bootstrap.css';
```

If you use Sass:

```scss
// Before: app/styles/app.scss
@import 'ember-bootstrap/bootstrap';
```

```scss
// After: app/styles/app.scss
@import 'bootstrap/scss/bootstrap';
```

See the [assets guide](https://www.ember-bootstrap.com/getting-started/assets) for more ways to include Bootstrap's styles.

## 4. Bootstrap 4: import the overwrites CSS

With Bootstrap 4, Ember Bootstrap needs a few CSS overwrites so that tooltips and popovers work with Popper.js v2. These used to be added automatically.

```js
// Before: nothing to do
```

```js
// After: app/app.js
import 'ember-bootstrap/overwrites-for-bs4.css';
```

## 5. Add the wormhole target

Modals, tooltips and popovers render into an element with the ID `ember-bootstrap-wormhole`. Ember Bootstrap no longer adds it to your `index.html`. Without it, these components don't show up.

```js
// Before: ember-cli-build.js (insertEmberWormholeElementToDom was true by default)
const app = new EmberApp(defaults, {
  'ember-bootstrap': {
    insertEmberWormholeElementToDom: true,
  },
});
```

```html
<!-- After: app/index.html, inside <body>, or in your application template -->
<div id="ember-bootstrap-wormhole"></div>
```

## 6. Remove the `include` and `exclude` options

Picking components by hand is no longer supported. Embroider and Vite leave out components your app doesn't use.

```js
// Before: ember-cli-build.js
const app = new EmberApp(defaults, {
  'ember-bootstrap': {
    include: ['bs-button', 'bs-modal'],
  },
});
```

```js
// After: ember-cli-build.js
const app = new EmberApp(defaults, {});
```

## 7. Use nested components through their parent

Only these 18 components can still be used by name in templates: `BsAccordion`, `BsAlert`, `BsButton`, `BsButtonGroup`, `BsCarousel`, `BsCollapse`, `BsDropdown`, `BsForm`, `BsListGroup`, `BsModal`, `BsModalSimple`, `BsNav`, `BsNavbar`, `BsPopover`, `BsProgress`, `BsSpinner`, `BsTab` and `BsTooltip`.

Nested components such as `<BsForm::Element>` or `<BsModal::Header>`, the `bs-*` helpers such as `bs-eq`, and the `bs-conditional-attribute` modifier were never meant to be used directly and can't be resolved by name anymore.

```hbs
{{! Before }}
<BsForm::Element @label="Name" @property="name" />

{{#if (bs-eq this.status "active")}}
  …
{{/if}}
```

```hbs
{{! After: use the component the parent yields }}
<BsForm @model={{this.user}} as |form|>
  <form.element @label="Name" @property="name" />
</BsForm>
```

```gjs
// After: if you need the class itself, import it. Write your own helper.
import BsFormElement from 'ember-bootstrap/components/bs-form/element';

const eq = (a, b) => a === b;
```

Also new in v7: in `.gjs` and `.gts` files, you can import all 18 components from the package root.

```gjs
import { BsButton, BsDropdown } from 'ember-bootstrap';
```

## 8. Dropdowns: use `dd.toggle` instead of `dd.button`

`<BsDropdown>` yields a single toggle component. `dd.button` is removed, and `dd.toggle` renders a `<button>` instead of an `<a>`.

```hbs
{{! Before }}
<BsDropdown as |dd|>
  <dd.button @type="primary">Actions</dd.button>
  …
</BsDropdown>

<BsDropdown as |dd|>
  <dd.toggle>Actions</dd.toggle>
  {{! renders <a href="#" class="dropdown-toggle"> }}
  …
</BsDropdown>
```

```hbs
{{! After }}
<BsDropdown as |dd|>
  <dd.toggle @type="primary">Actions</dd.toggle>
  …
</BsDropdown>

<BsDropdown as |dd|>
  <dd.toggle>Actions</dd.toggle>
  {{! renders <button class="btn btn-secondary dropdown-toggle"> }}
  …
</BsDropdown>
```

To keep an `<a>` element, pass `@htmlTag="a"`. It's styled as a button too. `@type="link"` comes closest to the old look:

```hbs
<dd.toggle @htmlTag="a" @type="link">Actions</dd.toggle>
{{! renders <a href="#" class="btn btn-link dropdown-toggle"> }}
```

Inside a nav (`nav.dropdown`), the toggle is still `<a class="nav-link dropdown-toggle">`.

## 9. Navs and dropdown menus: use `linkTo` instead of `link-to`

`<BsNav>` and the dropdown menu no longer yield the old `link-to` name.

```hbs
{{! Before }}
<BsNav as |nav|>
  <nav.item>
    <nav.link-to @route="index">Home</nav.link-to>
  </nav.item>
</BsNav>

<dd.menu as |ddm|>
  <ddm.item>
    <ddm.link-to @route="about">About</ddm.link-to>
  </ddm.item>
</dd.menu>
```

```hbs
{{! After }}
<BsNav as |nav|>
  <nav.item>
    <nav.linkTo @route="index">Home</nav.linkTo>
  </nav.item>
</BsNav>

<dd.menu as |ddm|>
  <ddm.item>
    <ddm.linkTo @route="about">About</ddm.linkTo>
  </ddm.item>
</dd.menu>
```

## 10. Update CSS and test selectors for changed markup

Besides the dropdown toggle (step 8), three elements render different markup. Update CSS rules and test selectors that depend on the old markup.

```html
<!-- Before: a dropdown in a nav -->
<li class="dropdown">…</li>

<!-- After -->
<li class="dropdown nav-item">…</li>
```

```html
<!-- Before: carousel -->
<div class="carousel-inner" role="listbox">…</div>

<!-- After -->
<div class="carousel-inner">…</div>
```

```html
<!-- Before: radio inputs of <form.element @controlType="radio" @property="color"> -->
<input type="radio" class="form-check-input" id="…">

<!-- After -->
<input type="radio" class="form-check-input" id="…" name="color">
```

The `name` is the element's `@property`, or a generated ID if `@property` isn't set. The browser now treats the options as one native radio group. To use a different name, set it on the control:

```hbs
<form.element @controlType="radio" @property="color" @options={{this.colors}} as |el|>
  <el.control name="favorite-color" />
</form.element>
```

## 11. Replace removed features

**`ember bootstrap:info`** is removed. When you report a bug, add the versions of `ember-bootstrap`, `bootstrap` and `ember-source` by hand.

**The warning for a mismatched Bootstrap version** is removed. Make sure `isBS4` matches the major version of the `bootstrap` package you install.

**Reading the configuration in app code:** if your app reads Ember Bootstrap's macros config, it gets `undefined` when the config isn't set, instead of `false`.

```js
// Before
import { getConfig } from '@embroider/macros';

const isBS4 = getConfig('ember-bootstrap').isBS4;
```

```js
// After
import { getConfig } from '@embroider/macros';

const isBS4 = getConfig('ember-bootstrap')?.isBS4 ?? false;
```

## Something missing?

See the [changelog](https://www.ember-bootstrap.com/changelog) for the full list of changes in v7. If you hit a problem this guide doesn't cover, please [open an issue](https://github.com/ember-bootstrap/ember-bootstrap/issues).
