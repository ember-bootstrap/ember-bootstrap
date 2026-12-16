/**
 * Routes, controllers and templates used by the acceptance tests.
 *
 * They are registered by the test-helper of every app that runs the shared
 * tests, so the tests do not depend on files in the app tree of a specific
 * app. Call `mapAcceptanceRoutes` through `Router.map()` and
 * `registerAcceptanceFixtures()` with the application before it boots.
 */
import Controller from '@ember/controller';
import Route from '@ember/routing/route';
import { action } from '@ember/object';
import { tracked } from '@glimmer/tracking';
import RouteTemplate from 'ember-route-template';
import BsButton from 'ember-bootstrap/components/bs-button';
import BsModalSimple from 'ember-bootstrap/components/bs-modal-simple';
import BsNav from 'ember-bootstrap/components/bs-nav';

export function mapAcceptanceRoutes() {
  this.route('acceptance', function () {
    this.route('modal');
    this.route('link', { path: '/link/:model' });
  });
}

class ModalController extends Controller {
  @tracked
  modal = true;
  @tracked
  hasModal = false;

  @action
  addModal() {
    this.hasModal = true;
    this.modal = true;
  }

  @action
  removeModal() {
    this.hasModal = false;
  }
}

class LinkRoute extends Route {
  model({ model }) {
    return model;
  }
}

const ModalTemplate = RouteTemplate(
  <template>
    <BsButton id="openModal" @onClick={{@controller.addModal}}>Open</BsButton>

    {{#if @controller.hasModal}}
      <BsModalSimple
        @open={{@controller.modal}}
        @onHidden={{@controller.removeModal}}
        @title="Dynamic Dialog"
      >
        Hi there
      </BsModalSimple>
    {{/if}}
  </template>,
);

const LinkTemplate = RouteTemplate(
  <template>
    <BsNav as |nav|>
      <nav.item>
        <nav.linkTo @route="acceptance.link" @model="1">
          first
        </nav.linkTo>
      </nav.item>
      <nav.item>
        <nav.linkTo @route="acceptance.link" @model="2">
          second
        </nav.linkTo>
      </nav.item>
      <nav.item>
        <nav.linkTo @route="acceptance.link" @model={{@model}}>
          current
        </nav.linkTo>
      </nav.item>
    </BsNav>
  </template>,
);

export function registerAcceptanceFixtures(registry) {
  registry.register('controller:acceptance/modal', ModalController);
  registry.register('route:acceptance/link', LinkRoute);
  registry.register('template:acceptance/modal', ModalTemplate);
  registry.register('template:acceptance/link', LinkTemplate);
}
