import RouteTemplate from 'ember-route-template';
import BsDropdown from 'ember-bootstrap/components/bs-dropdown';

export default RouteTemplate(
  <template>
    <BsDropdown as |dd|>
      <dd.toggle>
        Dropdown
        <span class="caret"></span>
      </dd.toggle>
      <dd.menu as |menu|>
        <menu.item>
          <menu.linkTo @route="index">Home</menu.linkTo>
        </menu.item>
        <menu.divider />
        <menu.item>
          <menu.linkTo @route="fastboot.dropdown">Dropdowns</menu.linkTo>
        </menu.item>
        <menu.divider />
        <menu.item>
          <a href="https://example.com" class="dropdown-item">External</a>
        </menu.item>
      </dd.menu>
    </BsDropdown>
  </template>,
);
