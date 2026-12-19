import { ArrowUpRight } from "lucide-react";
import Link from "next/link";
import { Reveal } from "@/components/ui/Reveal";
import { services } from "@/data/services";

/** Grid of all services. Heading levels adapt to the page (h2 sections → h3 cards). */
export function ServiceGrid() {
  return (
    <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5">
      {services.map((service, i) => {
        const Icon = service.icon;
        return (
          <li key={service.slug}>
            <Reveal delay={(i % 5) * 0.04} className="h-full">
              <Link
                href={`/services/${service.slug}`}
                className="surface group flex h-full flex-col p-5 transition-all duration-300 hover:-translate-y-1 hover:border-brand-blue/40 hover:bg-white/[0.05]"
              >
                <span className="grid size-11 place-items-center rounded-xl bg-gradient-to-br from-brand-blue/20 to-brand-purple/20 text-brand-sky ring-1 ring-white/10">
                  <Icon aria-hidden="true" className="size-5" />
                </span>
                <h3 className="mt-5 flex items-center justify-between gap-2 text-base font-semibold text-white">
                  {service.name}
                  <ArrowUpRight
                    aria-hidden="true"
                    className="size-4 text-subtle transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-brand-sky"
                  />
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">{service.short}</p>
              </Link>
            </Reveal>
          </li>
        );
      })}
    </ul>
  );
}
