import Link from "next/link";

import { BrandMark } from "@/components/public/brand-mark";
import { Icon } from "@/components/ui/icon";
import type { AdminDashboardContent } from "@/types/content";

interface NavigationListProps {
  readonly items: AdminDashboardContent["navigation"];
}

function NavigationList({ items }: NavigationListProps) {
  return (
    <ul className="space-y-1">
      {items.map((item) => (
        <li key={item.label}>
          <Link
            aria-current={item.active ? "page" : undefined}
            className={`flex min-h-11 items-center gap-3 rounded-xl px-3 text-sm font-semibold transition focus-visible:outline-none ${
              item.active
                ? "bg-surface text-primary-strong"
                : "text-surface/68 hover:bg-surface/8 hover:text-surface"
            }`}
            href={item.href}
          >
            <Icon name={item.icon} size={18} />
            <span className="flex-1">{item.label}</span>
            {item.badge ? (
              <span
                className={`grid size-6 place-items-center rounded-full text-[0.62rem] font-bold ${
                  item.active ? "bg-primary text-surface" : "bg-accent text-surface"
                }`}
              >
                {item.badge}
              </span>
            ) : null}
          </Link>
        </li>
      ))}
    </ul>
  );
}

interface AdminSidebarProps {
  readonly brand: AdminDashboardContent["brand"];
  readonly navigation: AdminDashboardContent["navigation"];
}

export function AdminSidebar({ brand, navigation }: AdminSidebarProps) {
  return (
    <aside className="relative z-30 bg-primary-strong text-surface lg:sticky lg:top-0 lg:flex lg:h-screen lg:flex-col">
      <div className="flex min-h-20 items-center justify-between px-4 sm:px-6 lg:block lg:px-5 lg:py-7">
        <Link aria-label={`${brand.name}, resumen administrativo`} href="/admin">
          <BrandMark descriptor={brand.descriptor} inverse name={brand.name} />
        </Link>

        <details className="group relative lg:hidden">
          <summary className="grid size-11 cursor-pointer list-none place-items-center rounded-full border border-surface/20 bg-surface/8 [&::-webkit-details-marker]:hidden">
            <span className="sr-only">Abrir menú administrativo</span>
            <Icon name="menu" size={20} />
          </summary>
          <nav
            aria-label="Navegación administrativa móvil"
            className="absolute right-0 top-[calc(100%+0.65rem)] w-[min(20rem,calc(100vw-2rem))] rounded-2xl border border-border bg-primary-strong p-3 shadow-floating"
          >
            <NavigationList items={navigation} />
          </nav>
        </details>

        <nav aria-label="Navegación administrativa" className="mt-10 hidden lg:block">
          <NavigationList items={navigation} />
        </nav>
      </div>

      <div className="mt-auto hidden px-5 pb-6 lg:block">
        <div className="rounded-2xl border border-surface/12 bg-surface/6 p-4">
          <p className="text-[0.62rem] font-bold uppercase tracking-[0.16em] text-sand">
            Entorno inicial
          </p>
          <p className="mt-2 text-xs leading-5 text-surface/58">
            Datos simulados, sin acceso ni persistencia.
          </p>
        </div>
      </div>
    </aside>
  );
}
