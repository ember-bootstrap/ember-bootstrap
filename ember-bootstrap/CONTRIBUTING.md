# How To Contribute

## Issues

- For general questions please use the #e-bootstrap channel on the [Ember Discord server](https://discord.gg/zT3asNS).

- For bug reports please include the versions of Ember Bootstrap, Bootstrap, and Ember in your description.

## Pull requests

- This addon supports Bootstrap 4 and 5 at the same time. Therefore the build setup is a bit different
  than that of a usual Ember addon. Please read the section on [Dual Bootstrap support](#dual-bootstrap-support)
  for more detailed explanations.

- Add a test for your change. Only refactoring and documentation changes
  require no new tests. In the case of a bug fix, please make sure that the added test is failing without the fix.

- When you create a pull request, please provide a clear PR title, describing your changes in a way
  that other users would easily understand the changes. The title will be used to automatically generate the
  [Changelog](CHANGELOG.md).

## Dual Bootstrap support

This addon supports apps using Bootstrap version 4 as well as 5. The user is able to set the version
in the app's `ember-cli-build-js`.
Therefore the addon needs to support both versions at the same time, which requires the components to be compiled
differently at build time.

This is accomplished using the `@embroider/macros` addon, which provides helpers (called macros) that allow you to
introduce conditionals based on the Bootstrap version, which are compiled away when building the host app, so no
runtime overhead occurs. The most common case is applying different classes based on the Bootstrap version, like in
this example of the `<BsAlert>` component:

```hbs
<label
  class="
    {{unless (macroCondition (macroGetOwnConfig "isBS4")) "form-label"}}
    {{@labelClass}}
  "
  ...attributes
>
```

This will compile to `<label class="form-label {{@labelClass}}" ...attributes>` in a Bootstrap 5 app and to
`<label class="{{@labelClass}}" ...attributes>` for Bootstrap 4.

Please refer to the `@embroider/macros` [documentation](https://github.com/embroider-build/embroider/blob/master/packages/macros/README.md) for further information.

### Testing

The tests live in [tests/](tests). By default all tests run for both Bootstrap versions.

To also accommodate for different testing requirements based on the Bootstrap version, there exist some testing
helpers in [tests/helpers/bootstrap.ts](tests/helpers/bootstrap.ts). In particular if you need a
different test for a specific Bootstrap version, you can use one of `testBS4()` or `testBS5()` as a replacement
for the usual QUnit `test()` function, which will only be used in a test run for that specific version.

See the existing tests for examples of how this is used.

To run tests locally for Bootstrap 4 (as BS5 is the default), you can set the `BOOTSTRAPVERSION` environment
variable to "4", e.g. `BOOTSTRAPVERSION=4 pnpm test`.

The same tests run in several places, all part of the test matrix on GitHub Actions:

- In this package, built with Vite (`pnpm test`), against several Ember versions with
  [@embroider/try](https://github.com/embroider-build/embroider/tree/main/packages/try) (see [.try.mjs](.try.mjs)).
- In the test apps in [test-apps/](../test-apps), which link the tests through `tests/ember-bootstrap`. They cover
  the ways apps are built: `classic` (ember-cli), `embroider` (Embroider with webpack) and `vite`
  (Embroider with Vite). Tests in [tests/app-tree](tests/app-tree) need an app, so they only run there.
- The FastBoot tests live in the `fastboot` test app.

## Project Setup

### Installation

- `git clone https://github.com/kaliber5/ember-bootstrap`
- `cd ember-bootstrap`
- `corepack enable` (once per machine; installs the pnpm version pinned in `package.json#packageManager`)
- `pnpm install`

### Linting

- `pnpm lint`
- `pnpm lint:fix`

### Running tests

In `ember-bootstrap/`:

- `pnpm test` – Runs the test suite
- `pnpm start` – Runs the test suite in "watch mode", visit [http://localhost:5173/tests/](http://localhost:5173/tests/)
- `pnpm dlx @embroider/try apply <scenario>` – Changes the dependencies for a scenario of [.try.mjs](.try.mjs), e.g.
  another Ember version. Run `pnpm install --no-frozen-lockfile` and `pnpm test` afterwards, and revert the changes
  to `package.json` and `pnpm-lock.yaml` when you are done.

In a test app in `test-apps/`:

- `pnpm test:ember` – Runs the test suite in that app

In the root of the repository:

- `pnpm test` – Runs the tests of this package and of all test apps

To run tests in Bootstrap 4 mode, prefix these commands with `BOOTSTRAPVERSION=4` as described [here](#testing).

### Running the documentation

The [documentation app](../docs) shows all components. Run `pnpm start` in `docs/` and visit
[http://localhost:4200](http://localhost:4200).
