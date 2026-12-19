import { Plus } from "lucide-react";
import type { Faq } from "@/data/site-content";

/** Accessible FAQ using native <details>, so it works without JavaScript. */
export function FaqList({ faqs }: { faqs: Faq[] }) {
  return (
    <div className="divide-y divide-white/8 overflow-hidden rounded-2xl border border-white/8 bg-white/[0.02]">
      {faqs.map((faq) => (
        <details key={faq.question} className="group">
          <summary className="flex cursor-pointer items-center justify-between gap-6 px-6 py-5 text-left text-base font-medium text-white transition-colors hover:bg-white/[0.03]">
            <span>{faq.question}</span>
            <Plus aria-hidden="true" className="faq-icon size-5 shrink-0 text-brand-sky transition-transform duration-200" />
          </summary>
          <p className="px-6 pb-6 leading-relaxed text-muted">{faq.answer}</p>
        </details>
      ))}
    </div>
  );
}
