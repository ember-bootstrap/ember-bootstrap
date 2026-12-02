import { on } from '@ember/modifier';
import { fn } from '@ember/helper';
import { LinkTo } from '@ember/routing';
import BsNav from 'ember-bootstrap/components/bs-nav';
import BsTab from 'ember-bootstrap/components/bs-tab';
import CodeSnippet from 'ember-bootstrap-docs/components/code-snippet';

const eq = (a, b) => a === b;

<template>
  <h2>Simple example</h2>
  <div class="bs-example" data-test-fastboot-container>
    <!-- BEGIN-SNIPPET tab-demo -->
    <BsTab as |tab|>
      <tab.pane @title="Tab 1">
        <p>Sed ut perspiciatis unde omnis iste natus error sit voluptatem
          accusantium doloremque laudantium, totam rem aperiam, eaque ipsa quae
          ab illo inventore veritatis et quasi architecto beatae vitae dicta
          sunt explicabo. Nemo enim ipsam voluptatem quia voluptas sit
          aspernatur aut odit aut fugit, sed quia consequuntur magni dolores eos
          qui ratione voluptatem sequi nesciunt. Neque porro quisquam est, qui
          dolorem ipsum quia dolor sit amet, consectetur, adipisci velit, sed
          quia non numquam eius modi tempora incidunt ut labore et dolore magnam
          aliquam quaerat voluptatem. Ut enim ad minima veniam, quis nostrum
          exercitationem ullam corporis suscipit laboriosam, nisi ut aliquid ex
          ea commodi consequatur? Quis autem vel eum iure reprehenderit qui in
          ea voluptate velit esse quam nihil molestiae consequatur, vel illum
          qui dolorem eum fugiat quo voluptas nulla pariatur?</p>
      </tab.pane>
      <tab.pane @title="Tab 2">
        <p>At vero eos et accusamus et iusto odio dignissimos ducimus qui
          blanditiis praesentium voluptatum deleniti atque corrupti quos dolores
          et quas molestias excepturi sint occaecati cupiditate non provident,
          similique sunt in culpa qui officia deserunt mollitia animi, id est
          laborum et dolorum fuga. Et harum quidem rerum facilis est et expedita
          distinctio. Nam libero tempore, cum soluta nobis est eligendi optio
          cumque nihil impedit quo minus id quod maxime placeat facere possimus,
          omnis voluptas assumenda est, omnis dolor repellendus. Temporibus
          autem quibusdam et aut officiis debitis aut rerum necessitatibus saepe
          eveniet ut et voluptates repudiandae sint et molestiae non recusandae.
          Itaque earum rerum hic tenetur a sapiente delectus, ut aut reiciendis
          voluptatibus maiores alias consequatur aut perferendis doloribus
          asperiores repellat.</p>
      </tab.pane>
    </BsTab>
    <!-- END-SNIPPET -->
  </div>
  <div class="highlight">
    <CodeSnippet @name="tab-demo.gjs" />
  </div>
  <h2>Grouped tabs</h2>
  <p>Use the
    <code>groupTitle</code>
    property to group tabs under a Dropdown</p>
  <div class="bs-example">
    <!-- BEGIN-SNIPPET tab-groups -->
    <BsTab as |tab|>
      <tab.pane @title="Tab 1">
        <p>Sed ut perspiciatis unde omnis iste natus error sit voluptatem
          accusantium doloremque laudantium, totam rem aperiam, eaque ipsa quae
          ab illo inventore veritatis et quasi architecto beatae vitae dicta
          sunt explicabo. Nemo enim ipsam voluptatem quia voluptas sit
          aspernatur aut odit aut fugit, sed quia consequuntur magni dolores eos
          qui ratione voluptatem sequi nesciunt. Neque porro quisquam est, qui
          dolorem ipsum quia dolor sit amet, consectetur, adipisci velit, sed
          quia non numquam eius modi tempora incidunt ut labore et dolore magnam
          aliquam quaerat voluptatem. Ut enim ad minima veniam, quis nostrum
          exercitationem ullam corporis suscipit laboriosam, nisi ut aliquid ex
          ea commodi consequatur? Quis autem vel eum iure reprehenderit qui in
          ea voluptate velit esse quam nihil molestiae consequatur, vel illum
          qui dolorem eum fugiat quo voluptas nulla pariatur?</p>
      </tab.pane>
      <tab.pane @title="Tab 2">
        <p>At vero eos et accusamus et iusto odio dignissimos ducimus qui
          blanditiis praesentium voluptatum deleniti atque corrupti quos dolores
          et quas molestias excepturi sint occaecati cupiditate non provident,
          similique sunt in culpa qui officia deserunt mollitia animi, id est
          laborum et dolorum fuga. Et harum quidem rerum facilis est et expedita
          distinctio. Nam libero tempore, cum soluta nobis est eligendi optio
          cumque nihil impedit quo minus id quod maxime placeat facere possimus,
          omnis voluptas assumenda est, omnis dolor repellendus. Temporibus
          autem quibusdam et aut officiis debitis aut rerum necessitatibus saepe
          eveniet ut et voluptates repudiandae sint et molestiae non recusandae.
          Itaque earum rerum hic tenetur a sapiente delectus, ut aut reiciendis
          voluptatibus maiores alias consequatur aut perferendis doloribus
          asperiores repellat.</p>
      </tab.pane>
      <tab.pane @title="Tab 3" @groupTitle="Dropdown">
        <p>Sed ut perspiciatis unde omnis iste natus error sit voluptatem
          accusantium doloremque laudantium, totam rem aperiam, eaque ipsa quae
          ab illo inventore veritatis et quasi architecto beatae vitae dicta
          sunt explicabo. Nemo enim ipsam voluptatem quia voluptas sit
          aspernatur aut odit aut fugit, sed quia consequuntur magni dolores eos
          qui ratione voluptatem sequi nesciunt. Neque porro quisquam est, qui
          dolorem ipsum quia dolor sit amet, consectetur, adipisci velit, sed
          quia non numquam eius modi tempora incidunt ut labore et dolore magnam
          aliquam quaerat voluptatem. Ut enim ad minima veniam, quis nostrum
          exercitationem ullam corporis suscipit laboriosam, nisi ut aliquid ex
          ea commodi consequatur? Quis autem vel eum iure reprehenderit qui in
          ea voluptate velit esse quam nihil molestiae consequatur, vel illum
          qui dolorem eum fugiat quo voluptas nulla pariatur?</p>
      </tab.pane>
      <tab.pane @title="Tab 4" @groupTitle="Dropdown">
        <p>At vero eos et accusamus et iusto odio dignissimos ducimus qui
          blanditiis praesentium voluptatum deleniti atque corrupti quos dolores
          et quas molestias excepturi sint occaecati cupiditate non provident,
          similique sunt in culpa qui officia deserunt mollitia animi, id est
          laborum et dolorum fuga. Et harum quidem rerum facilis est et expedita
          distinctio. Nam libero tempore, cum soluta nobis est eligendi optio
          cumque nihil impedit quo minus id quod maxime placeat facere possimus,
          omnis voluptas assumenda est, omnis dolor repellendus. Temporibus
          autem quibusdam et aut officiis debitis aut rerum necessitatibus saepe
          eveniet ut et voluptates repudiandae sint et molestiae non recusandae.
          Itaque earum rerum hic tenetur a sapiente delectus, ut aut reiciendis
          voluptatibus maiores alias consequatur aut perferendis doloribus
          asperiores repellat.</p>
      </tab.pane>
    </BsTab>
    <!-- END-SNIPPET -->
  </div>
  <div class="highlight">
    <CodeSnippet @name="tab-groups.gjs" />
  </div>
  <h2>
    Custom tabs
  </h2>
  <p>
    Set
    <code>
      customtabs
    </code>
    to true to disable automatic nav generation and create a custom one:
  </p>
  <div class="bs-example">
    <!-- BEGIN-SNIPPET tab-custom -->
    <BsTab @customTabs={{true}} as |tab|>
      <BsNav
        aria-owns="tab-custom-pane-1 tab-custom-pane-2"
        role="tablist"
        @type="tabs"
        as |nav|
      >
        <nav.item>
          {{! The tab is connected to the nav by the `aria-owns` of the <BsNav> }}
          {{! template-lint-disable require-context-role }}
          <a
            id="tab-custom-pane-1"
            href="#pane1"
            class="nav-link {{if (eq tab.activeId 'pane1') 'active'}}"
            role="tab"
            {{on "click" (fn tab.select "pane1")}}
          >
            Tab 1
            <span class="badge bg-primary">
              5
            </span>
          </a>
        </nav.item>
        <nav.item>
          {{! The tab is connected to the nav by the `aria-owns` of the <BsNav> }}
          {{! template-lint-disable require-context-role }}
          <a
            id="tab-custom-pane-2"
            href="#pane1"
            class="nav-link {{if (eq tab.activeId 'pane2') 'active'}}"
            role="tab"
            {{on "click" (fn tab.select "pane2")}}
          >
            Tab 2
          </a>
        </nav.item>
      </BsNav>
      <div class="tab-content">
        <tab.pane @id="pane1" @title="Tab 1">
          <p>Sed ut perspiciatis unde omnis iste natus error sit voluptatem
            accusantium doloremque laudantium, totam rem aperiam, eaque ipsa
            quae ab illo inventore veritatis et quasi architecto beatae vitae
            dicta sunt explicabo. Nemo enim ipsam voluptatem quia voluptas sit
            aspernatur aut odit aut fugit, sed quia consequuntur magni dolores
            eos qui ratione voluptatem sequi nesciunt. Neque porro quisquam est,
            qui dolorem ipsum quia dolor sit amet, consectetur, adipisci velit,
            sed quia non numquam eius modi tempora incidunt ut labore et dolore
            magnam aliquam quaerat voluptatem. Ut enim ad minima veniam, quis
            nostrum exercitationem ullam corporis suscipit laboriosam, nisi ut
            aliquid ex ea commodi consequatur? Quis autem vel eum iure
            reprehenderit qui in ea voluptate velit esse quam nihil molestiae
            consequatur, vel illum qui dolorem eum fugiat quo voluptas nulla
            pariatur?</p>
        </tab.pane>
        <tab.pane @id="pane2" @title="Tab 2">
          <p>At vero eos et accusamus et iusto odio dignissimos ducimus qui
            blanditiis praesentium voluptatum deleniti atque corrupti quos
            dolores et quas molestias excepturi sint occaecati cupiditate non
            provident, similique sunt in culpa qui officia deserunt mollitia
            animi, id est laborum et dolorum fuga. Et harum quidem rerum facilis
            est et expedita distinctio. Nam libero tempore, cum soluta nobis est
            eligendi optio cumque nihil impedit quo minus id quod maxime placeat
            facere possimus, omnis voluptas assumenda est, omnis dolor
            repellendus. Temporibus autem quibusdam et aut officiis debitis aut
            rerum necessitatibus saepe eveniet ut et voluptates repudiandae sint
            et molestiae non recusandae. Itaque earum rerum hic tenetur a
            sapiente delectus, ut aut reiciendis voluptatibus maiores alias
            consequatur aut perferendis doloribus asperiores repellat.</p>
        </tab.pane>
      </div>
    </BsTab>
    <!-- END-SNIPPET -->
  </div>
  <div class="highlight">
    <CodeSnippet @name="tab-custom.gjs" />
  </div>
  <p>
    <code>eq</code>
    is a plain function used as a helper, defined as
    <code>const eq = (a, b) =&gt; a === b;</code>
  </p>
  <h2>
    Routable tabs
  </h2>
  <p>The
    <code>&lt;BsTab&gt;</code>
    component is to be used for tab content that is rendered on a single page.
    If you want to have the tab content be loaded from a nested route, simply
    use the
    <LinkTo @route="demo.navs">
      <code>&lt;BsNav&gt;</code>
    </LinkTo>
    component and a
    <code>outlet</code>
    :
  </p>
  <div class="bs-example">
    <!-- BEGIN-SNIPPET tab-route-->
    <div>
      <BsNav @type="tabs" as |nav|>
        <nav.item>
          <nav.link-to @route="demo.tabs.index">Tab 1</nav.link-to>
        </nav.item>
        <nav.item>
          <nav.link-to @route="demo.tabs.other">Tab 2</nav.link-to>
        </nav.item>
      </BsNav>
      {{outlet}}
    </div>
    <!-- END-SNIPPET -->
  </div>
  <div class="highlight">
    <CodeSnippet @name="tab-route.gjs" />
  </div>
</template>
