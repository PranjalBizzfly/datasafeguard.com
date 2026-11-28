"use client";
import { useId, useState } from "react";
import { ChevronDown } from "lucide-react";
import type { FAQ } from "@content/types";

/**
 * Single-open accordion: opening a question closes the one that was open. Each question is a real button with
 * aria-expanded / aria-controls, so it works with Tab, Enter and Space. Answers stay in the HTML (hidden when
 * closed) so they are indexable and findable with the browser's find-in-page.
 */
export function FaqAccordion({ faqs }: { faqs: FAQ[] }) {
  const id = useId();
  const [open, setOpen] = useState<number | null>(null);
  return (
    <div className="glass divide-y divide-hair rounded-2xl text-left" data-reveal>
      {faqs.map((f, i) => {
        const isOpen = open === i;
        return (
          <div key={f.q} className="px-5 py-1">
              <button
                type="button" data-faq-q id={`${id}-q${i}`} aria-expanded={isOpen} aria-controls={`${id}-a${i}`}
                onClick={() => setOpen(isOpen ? null : i)}
                className="flex w-full items-center justify-between gap-4 py-3 text-left font-medium text-txt hover:text-sky focus-visible:text-sky"
              >
                <span>{f.q}</span>
                <ChevronDown aria-hidden="true" className={`h-4 w-4 shrink-0 text-faint transition-transform ${isOpen ? "rotate-180" : ""}`} />
              </button>
            <div id={`${id}-a${i}`} role="region" aria-labelledby={`${id}-q${i}`} hidden={!isOpen}>
              <p className="pb-4 text-sm leading-relaxed text-mut">{f.a}</p>
            </div>
          </div>
        );
      })}
    </div>
  );
}
