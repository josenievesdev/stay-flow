import { Icon } from "@/components/casa-raiz/ui/icon";
import { casaRaizAdminContent } from "@/mocks/casa-raiz/admin";

export function PropertySwitcher() {
  const { selectedProperty } = casaRaizAdminContent;

  return (
    <div className="cr-property-switcher" data-classification="demo">
      <p>Propiedad activa</p>
      <div>
        <i aria-hidden="true" />
        <span>
          <strong>{selectedProperty.name}</strong>
          <small>{selectedProperty.locationAndStatus}</small>
        </span>
        <Icon name="chevron-down" size={15} />
      </div>
    </div>
  );
}
