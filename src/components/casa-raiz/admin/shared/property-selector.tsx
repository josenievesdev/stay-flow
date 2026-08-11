import { Select } from "@/components/casa-raiz/ui/form-controls";
import { PropertyStatus } from "@/components/casa-raiz/ui/status";
import { PropertyNumber } from "@/components/casa-raiz/ui/typography";
import { casaRaizAdminContent } from "@/mocks/casa-raiz/admin";

export function CasaRaizPropertySelector() {
  const { properties, selectedProperty } = casaRaizAdminContent;
  const options = properties.map((property) => ({
    label: `${property.registryNumber} · ${property.name}`,
    value: property.id,
  }));

  return (
    <div className="cr-admin-property-selector">
      <Select
        defaultValue={selectedProperty.id}
        id="cr-admin-property"
        label="Propiedad activa"
        options={options}
      />
      <div className="cr-admin-property-selector__status">
        <PropertyNumber number={selectedProperty.registryNumber} size="small" />
        <PropertyStatus status={selectedProperty.status} />
      </div>
    </div>
  );
}
