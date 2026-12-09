import { useId, useState } from 'react';
import type { FaqItem } from '../data/faq';

interface Props {
  title: string;
  items: FaqItem[];
  /** Keep each card's full size when an answer is closed, so nothing shifts. Set false to collapse. */
  reserveSpace?: boolean;
}

/**
 * Accordion built from native buttons (Enter/Space toggle, Tab order, aria-expanded/aria-controls).
 * All answers start open, as in the reference. The grid uses auto-rows-fr, so every card takes the
 * height of the largest one in the group.
 */
export default function FAQ({ title, items, reserveSpace = true }: Props) {
  const base = useId();
  const [open, setOpen] = useState<Set<number>>(() => new Set(items.map((_, i) => i)));
  const toggle = (i: number) =>
    setOpen((prev) => {
      const next = new Set(prev);
      next.has(i) ? next.delete(i) : next.add(i);
      return next;
    });

  return (
    <section id="faq" className="bg-white pb-fl-52 pt-fl-50">
      <div className="container-x">
        <h2 className="text-center text-fl-h2-faq font-bold leading-[1.25] text-ink lg:leading-[2.125rem]">{title}</h2>
        <ol className="mx-auto mt-fl-35 grid max-w-[54.625rem] auto-rows-fr grid-cols-1 gap-5 md:grid-cols-2 md:gap-x-5 md:gap-y-[1.625rem]">
          {items.map((f, i) => {
            const isOpen = open.has(i);
            const panelId = `${base}-panel-${i}`;
            const btnId = `${base}-btn-${i}`;
            return (
              <li key={f.q} className="flex rounded-[0.875rem] bg-card-lavender shadow-soft transition-transform duration-200 hover:-translate-y-0.5">
                <div className="flex w-full flex-col px-[1.375rem] pb-[1.40625rem] pt-[1.1875rem]">
                  <h3 className="m-0">
                    <button
                      id={btnId}
                      type="button"
                      aria-expanded={isOpen}
                      aria-controls={panelId}
                      onClick={() => toggle(i)}
                      className="group flex w-full cursor-pointer flex-col items-start gap-[0.78125rem] rounded-md text-left"
                    >
                      <span className="flex w-full items-center justify-between">
                        <span aria-hidden="true" className="grid h-8 w-8 place-items-center rounded-full bg-primary text-[0.9375rem] font-bold leading-none text-white">{i + 1}</span>
                        <span aria-hidden="true" className="grid h-7 w-7 place-items-center rounded-full text-[1.25rem] font-medium leading-none text-primary transition-transform duration-200 group-hover:bg-white/70">
                          {isOpen ? '−' : '+'}
                        </span>
                      </span>
                      <span className="text-[1.1875rem] font-semibold leading-[1.6875rem] text-primary-dark">{f.q}</span>
                    </button>
                  </h3>
                  <div
                    id={panelId}
                    role="region"
                    aria-labelledby={btnId}
                    className={
                      reserveSpace
                        ? `mt-[0.5625rem] transition-opacity duration-200 ${isOpen ? 'visible opacity-100' : 'invisible opacity-0'}`
                        : `grid transition-[grid-template-rows] duration-200 ${isOpen ? 'mt-[0.5625rem] grid-rows-[1fr]' : 'grid-rows-[0fr]'}`
                    }
                  >
                    <p className={`text-[1.0625rem] leading-[1.6875rem] text-[#6b6b7e] ${reserveSpace ? '' : 'overflow-hidden'}`}>{f.a}</p>
                  </div>
                </div>
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}
