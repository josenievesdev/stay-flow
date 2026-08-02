import Link from "next/link";

import { buttonStyles } from "@/components/ui/button";

export default function PropertyNotFound() {
  return (
    <main className="grid min-h-svh place-items-center bg-primary-strong px-5 py-32 text-center text-surface" id="main-content">
      <div>
        <p className="text-xs font-bold uppercase tracking-[0.12em] text-sand">Sede no encontrada</p>
        <h1 className="mt-5 font-display text-5xl leading-none sm:text-7xl">
          Este capítulo todavía no existe.
        </h1>
        <p className="mx-auto mt-5 max-w-lg text-base leading-7 text-surface/74">
          Revisa la dirección o vuelve a la colección para conocer las sedes publicadas.
        </p>
        <Link
          className={buttonStyles({ className: "mt-8", variant: "light" })}
          href="/sedes"
        >
          Ver todas las sedes
        </Link>
      </div>
    </main>
  );
}
