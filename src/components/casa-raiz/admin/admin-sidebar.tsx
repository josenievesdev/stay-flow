import Link from "next/link";

import { PropertySwitcher } from "@/components/casa-raiz/admin/property-switcher";
import { Icon } from "@/components/casa-raiz/ui/icon";
import { casaRaizAdminContent } from "@/mocks/casa-raiz/admin";

function AdminNavigation() {
  return (
    <div className="cr-admin-nav">
      {casaRaizAdminContent.navigation.map((group) => (
        <section key={group.label}>
          <h2>{group.label}</h2>
          <ul>
            {group.items.map((item) => (
              <li key={item.href}>
                {item.enabled ? (
                  <Link
                    aria-current={item.active ? "page" : undefined}
                    className="cr-admin-nav__item"
                    href={item.href}
                  >
                    <Icon name={item.icon} size={15} />
                    <span>{item.label}</span>
                  </Link>
                ) : (
                  <span aria-disabled="true" className="cr-admin-nav__item">
                    <Icon name={item.icon} size={15} />
                    <span>{item.label}</span>
                  </span>
                )}
              </li>
            ))}
          </ul>
        </section>
      ))}
    </div>
  );
}

export function AdminSidebar() {
  const { brand, operator } = casaRaizAdminContent;

  return (
    <aside className="cr-admin-sidebar">
      <div className="cr-admin-sidebar__brand-row">
        <Link aria-label={`${brand.name}, inicio de la consola`} className="cr-admin-brand" href="/admin">
          <strong>{brand.name}</strong>
          <span>{brand.descriptor}</span>
        </Link>
        <details className="cr-admin-mobile-menu">
          <summary aria-label="Abrir navegación administrativa">
            <Icon name="menu" size={19} />
          </summary>
          <nav aria-label="Navegación administrativa móvil">
            <AdminNavigation />
          </nav>
        </details>
      </div>
      <PropertySwitcher />
      <nav aria-label="Navegación administrativa" className="cr-admin-sidebar__navigation">
        <AdminNavigation />
      </nav>
      <div className="cr-admin-operator">
        <span aria-hidden="true">{operator.initials}</span>
        <p>
          <strong>{operator.name}</strong>
          <small>{operator.role}</small>
        </p>
        <Icon name="settings" size={14} />
      </div>
    </aside>
  );
}
