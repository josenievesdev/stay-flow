import { Button, IconButton } from "@/components/casa-raiz/ui/button";
import { Icon } from "@/components/casa-raiz/ui/icon";
import { casaRaizAdminContent } from "@/mocks/casa-raiz/admin";

export function AdminTopbar() {
  const { topbar } = casaRaizAdminContent;

  return (
    <header className="cr-admin-topbar">
      <ol aria-label="Ruta actual" className="cr-admin-breadcrumb">
        {topbar.breadcrumb.map((item, index) => (
          <li aria-current={index === topbar.breadcrumb.length - 1 ? "page" : undefined} key={item}>
            {item}
          </li>
        ))}
      </ol>
      <div className="cr-admin-topbar__actions">
        <label className="cr-admin-search">
          <span className="cr-visually-hidden">Buscar</span>
          <Icon name="search" size={15} />
          <input disabled placeholder={topbar.searchPlaceholder} type="search" />
        </label>
        <IconButton aria-label="Notificaciones no disponibles" disabled icon="bell" />
        <IconButton aria-label="Ayuda no disponible" disabled icon="info" />
        <Button disabled icon="arrow-right" variant="primary">
          {topbar.primaryAction}
        </Button>
      </div>
    </header>
  );
}
