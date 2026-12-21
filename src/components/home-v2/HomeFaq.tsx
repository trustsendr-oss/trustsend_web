import { useId, useState } from "react";
import { Minus, Plus } from "lucide-react";
import { Link } from "react-router-dom";
import { useContent } from "../../hooks/useContent";
import { Reveal } from "../Reveal";

/** Espace insécable avant ? ! : ; pour que la ponctuation ne parte pas seule à la ligne. */
const frenchSpacing = (text: string) => text.replace(/ ([?!:;])/g, "\u00a0$1");

export function HomeFaq() {
  const { homeV2, faqs } = useContent();
  const copy = homeV2.faq;
  const [open, setOpen] = useState<number | null>(0);
  const baseId = useId();

  return (
    <section id="faq" className="px-2 py-2 sm:px-4 sm:py-4">
      <div className="mx-auto grid max-w-[88rem] gap-12 rounded-[2rem] bg-white px-5 py-14 md:px-10 lg:grid-cols-[minmax(0,2fr)_minmax(0,3fr)] lg:gap-14 lg:pt-12 lg:pb-14 xl:grid-cols-[minmax(0,1fr)_39.25rem] xl:px-20">
        <Reveal>
          <h2 className="hv2-heading text-[clamp(2.25rem,1.5rem+2vw,3.125rem)]">{copy.title}</h2>
          <p className="mt-7 max-w-[33rem] text-base leading-[1.8] text-[var(--hv2-subtle)]">{copy.text}</p>
          <div className="mt-10 flex flex-wrap items-center gap-x-12 gap-y-5">
            <Link to="/contact" className="hv2-btn hv2-btn-outline !px-8">
              {copy.more}
            </Link>
            <a href="mailto:hey@reemite.com" className="hv2-link">
              {copy.contact}
            </a>
          </div>
        </Reveal>

        <Reveal className="border-t border-[var(--hv2-ink)] lg:mt-[1.125rem]">
          {faqs.slice(0, 6).map((faq, i) => {
            const expanded = open === i;
            const panelId = `${baseId}-faq-${i}`;
            return (
              <div key={faq.question} className="border-b border-[var(--hv2-ink)]">
                <h3>
                  <button
                    type="button"
                    className="flex w-full items-center justify-between gap-6 py-[1.0625rem] text-start text-xl leading-[1.44] font-medium tracking-[-0.04em] focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-[var(--hv2-ink)] lg:gap-16 lg:px-6 lg:text-[1.5625rem]"
                    aria-expanded={expanded}
                    aria-controls={panelId}
                    onClick={() => setOpen(expanded ? null : i)}
                  >
                    {frenchSpacing(faq.question)}
                    {expanded ? <Minus size={28} strokeWidth={1.5} className="shrink-0" aria-hidden="true" /> : <Plus size={28} strokeWidth={1.5} className="shrink-0" aria-hidden="true" />}
                  </button>
                </h3>
                <div id={panelId} hidden={!expanded} className="pb-6 text-base leading-[1.8] text-[var(--hv2-subtle)] lg:px-6 lg:pe-7">
                  {faq.answer}
                </div>
              </div>
            );
          })}
        </Reveal>
      </div>
    </section>
  );
}
