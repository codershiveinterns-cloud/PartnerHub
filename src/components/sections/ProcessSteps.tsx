import { Reveal } from "@/components/ui/Reveal";
import { processSteps } from "@/data/site-content";

export function ProcessSteps() {
  return (
    <div>
      <ol className="relative grid gap-5 md:grid-cols-2 lg:grid-cols-4">
      {processSteps.map((step, i) => {
        const Icon = step.icon;
        return (
          <li key={step.title} className="relative">
            <Reveal delay={i * 0.08} className="h-full">
              <div className="surface h-full p-6">
                <div className="flex items-center gap-3">
                  <span className="relative grid size-14 place-items-center rounded-2xl bg-navy-850 text-brand-sky ring-1 ring-white/10">
                    <Icon aria-hidden="true" className="size-6" />
                  </span>
                  <span className="font-display text-sm font-semibold text-subtle">Step {i + 1}</span>
                </div>
                <h3 className="mt-5 text-lg font-semibold text-white">{step.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">{step.text}</p>
              </div>
            </Reveal>
          </li>
        );
      })}
      </ol>
    </div>
  );
}
