import RouteTemplate from 'ember-route-template';
import BsNav from 'ember-bootstrap/components/bs-nav';

export default RouteTemplate(
  <template>
    <BsNav as |nav|>
      <nav.item>
        <nav.linkTo @route="index">Home</nav.linkTo>
      </nav.item>
      <nav.item>
        <nav.linkTo @route="fastboot.navs">Nav</nav.linkTo>
      </nav.item>
      <nav.dropdown as |dd|>
        <dd.toggle>
          Dropdown
          <span class="caret"></span>
        </dd.toggle>
        <dd.menu as |ddm|>
          <ddm.item>
            <ddm.linkTo @route="index">Home</ddm.linkTo>
          </ddm.item>
          <ddm.item>
            <ddm.linkTo @route="fastboot.navs">Nav</ddm.linkTo>
          </ddm.item>
        </dd.menu>
      </nav.dropdown>
    </BsNav>
  </template>,
);
