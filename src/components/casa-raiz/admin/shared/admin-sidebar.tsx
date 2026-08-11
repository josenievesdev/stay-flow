import Link from "next/link";

import { Icon } from "@/components/ui/icon";
import { casaRaizAdminContent } from "@/mocks/casa-raiz/admin";

function AdminNavigation() {
  return (
    <div className="cr-admin-nav">
      {casaRaizAdminContent.navigation.map((group) => (
        <div className="cr-admin-nav__group" key={group.label}>
          <p>{group.label}</p>
          <ul>
            {group.items.map((item) => (
              <li key={item.href}>
                {item.enabled ? (
                  <Link
                    aria-current={"active" in item && item.active ? "page" : undefined}
                    className="cr-admin-nav__item"
                    href={item.href}
                  >
                    <Icon name={item.icon} size={17} />
                    <span>{item.label}</span>
                  </Link>
                ) : (
                  <span aria-disabled="true" className="cr-admin-nav__item">
                    <Icon name={item.icon} size={17} />
                    <span>{item.label}</span>
                  </span>
                )}
              </li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  );
}

export function CasaRaizAdminSidebar() {
  const { brand, operator } = casaRaizAdminContent;

  return (
    <aside className="cr-admin-sidebar">
      <div className="cr-admin-sidebar__header">
        <Link aria-label={`${brand.name}, inicio de la consola`} className="cr-admin-brand" href="/admin">
          <strong>{brand.name}</strong>
          <span>{brand.descriptor}</span>
        </Link>

        <details className="cr-admin-mobile-nav">
          <summary aria-label="Abrir navegación administrativa">
            <Icon name="menu" size={20} />
          </summary>
          <nav aria-label="Navegación administrativa móvil">
            <AdminNavigation />
          </nav>
        </details>
      </div>

      <nav aria-label="Navegación administrativa" className="cr-admin-sidebar__desktop-nav">
        <AdminNavigation />
      </nav>

      <div className="cr-admin-sidebar__operator">
        <span>{operator.initials}</span>
        <div>
          <strong>{operator.name}</strong>
          <small>{operator.role}</small>
        </div>
      </div>
    </aside>
  );
}
