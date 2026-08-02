import { Icon } from "@/components/ui/icon";
import type { ContactContent } from "@/types/public";

interface ContactChannelsProps {
  readonly content: ContactContent;
}

export function ContactChannels({ content }: ContactChannelsProps) {
  return (
    <section className="public-section" id="canales">
      <div className="content-shell">
        <div className="grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <p className="text-xs font-bold uppercase tracking-[0.12em] text-accent">
              Canales directos
            </p>
            <h2 className="mt-4 font-display text-4xl leading-tight sm:text-5xl">
              Elige cómo quieres conversar.
            </h2>
            <p className="mt-5 text-sm leading-6 text-muted">{content.responseNote}</p>
          </div>
          <ul className="divide-y divide-border border-y border-border lg:col-span-7 lg:col-start-6">
            {content.channels.map((channel) => (
              <li key={channel.id}>
                <a
                  className="group grid min-h-24 grid-cols-[auto_1fr_auto] items-center gap-4 py-5"
                  href={channel.href}
                >
                  <span className="grid size-11 place-items-center rounded-full border border-border text-primary transition-colors group-hover:border-primary group-hover:bg-primary group-hover:text-surface">
                    <Icon name={channel.icon} size={19} />
                  </span>
                  <span className="min-w-0">
                    <span className="block text-xs font-bold uppercase tracking-[0.1em] text-muted">
                      {channel.label}
                    </span>
                    <span className="mt-1 block break-words font-display text-xl sm:text-2xl">
                      {channel.value}
                    </span>
                  </span>
                  <Icon className="text-primary transition-transform group-hover:translate-x-1" name="arrow-right" size={18} />
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
