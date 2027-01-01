import { LinkTo } from '@ember/routing';

<template>
  <div class="jumbotron bg-light rounded h-100 p-5 fs-5 mb-4">
    <h1>Getting started</h1>

    <p>In your ember-cli application:</p>

    <div>
      <pre><code>ember install ember-bootstrap</code></pre>
    </div>

    <p>In your app's <code>index.html</code> or application template:</p>

    <div>
      <pre><code>&lt;div id="ember-bootstrap-wormhole"&gt;&lt;/div&gt;</code></pre>
    </div>

  </div>

  <div class="row row-cols-1 row-cols-sm-2 g-4">
    <div class="col">

      <div class="card h-100">
        <div class="card-body">
          <h3 class="card-title">Setup</h3>
          <p class="card-text">
            Learn how to install the addon and customize the various available
            build options.
          </p>
        </div>
        <div class="card-footer">
          <LinkTo @route="getting-started.setup" class="btn btn-primary">Tell me
            more</LinkTo>
        </div>
      </div>
    </div>

    <div class="col">
      <div class="card h-100">
        <div class="card-body">
          <h3 class="card-title">Bootstrap assets</h3>
          <p class="card-text">
            Ember Bootstrap does not import Bootstrap CSS for you. You have
            different options available how you can import it - depending on 1)
            if you want to use the static Bootstrap CSS or a CSS preprocessor
            such as SASS and 2) if you are using a classic Ember app, Embroider
            with Webpack, or Vite.
          </p>
        </div>
        <div class="card-footer">
          <LinkTo @route="getting-started.assets" class="btn btn-primary">
            Tell me more
          </LinkTo>
        </div>
      </div>
    </div>

    <div class="col">
      <div class="card h-100">
        <div class="card-body">
          <h3 class="card-title">Upgrading to v7</h3>
          <p class="card-text">
            Coming from Ember Bootstrap v6? Follow the step-by-step guide to the
            changes your app needs for v7.
          </p>
        </div>
        <div class="card-footer">
          <LinkTo
            @route="getting-started.upgrade-to-v7"
            class="btn btn-primary"
          >
            Upgrade guide
          </LinkTo>
        </div>
      </div>
    </div>
  </div>
</template>
