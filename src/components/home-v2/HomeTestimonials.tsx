import { useState } from "react";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { useContent } from "../../hooks/useContent";

const pad = (n: number) => String(n).padStart(2, "0");

export function HomeTestimonials() {
  const { homeV2, testimonials } = useContent();
  const copy = homeV2.testimonials;
  const [index, setIndex] = useState(0);
  const count = testimonials.length;

  return (
    <section
      id="temoignages"
      className="mx-auto max-w-[90rem] px-5 py-16 md:px-10 lg:pt-[6.25rem] lg:pb-24 xl:px-20"
      aria-roledescription="carousel"
      aria-label={copy.label}
    >
      <div className="grid" aria-live="polite">
        {testimonials.map((item, i) => (
          <figure
            key={item.name}
            className={`col-start-1 row-start-1 transition-opacity duration-500 ${i === index ? "opacity-100" : "pointer-events-none opacity-0"}`}
            aria-hidden={i !== index}
            aria-roledescription="slide"
            aria-label={`${i + 1} / ${count}`}
          >
            <blockquote className="text-[clamp(1.5rem,1rem+1.65vw,2.5rem)] leading-[1.45] font-medium tracking-[-0.06em]">“ {item.quote}”</blockquote>
            <figcaption className="mt-10 flex items-center gap-6 lg:mt-[3.25rem]">
              {"avatar" in item && typeof item.avatar === "string" ? (
                <img src={item.avatar} alt="" loading="lazy" className="size-[4.375rem] rounded-full object-cover" />
              ) : (
                <span className="grid size-[4.375rem] shrink-0 place-items-center rounded-full bg-[var(--hv2-lime)] text-lg font-semibold" aria-hidden="true">
                  {item.name.split(" ").map((part) => part[0]).join("").slice(0, 2)}
                </span>
              )}
              <span>
                <span className="block text-lg font-semibold tracking-[-0.02em]">{item.name}</span>
                <span className="mt-1.5 block text-base text-[var(--hv2-subtle)]">
                  {item.title}, {item.company}
                </span>
              </span>
            </figcaption>
          </figure>
        ))}
      </div>

      <div className="mt-8 flex items-center justify-center gap-8 sm:-mt-[3.875rem] sm:justify-end sm:ps-80 lg:gap-[3.25rem]">
        <button type="button" className="hv2-btn hv2-btn-outline hv2-btn-arrow" onClick={() => setIndex((i) => (i - 1 + count) % count)} aria-label={copy.prev}>
          <ArrowLeft size={24} aria-hidden="true" />
        </button>
        <p className="text-base text-[var(--hv2-subtle)] tabular-nums">
          <span className="text-[var(--hv2-ink)] underline underline-offset-4">{pad(index + 1)}</span>/{pad(count)}
        </p>
        <button type="button" className="hv2-btn hv2-btn-dark hv2-btn-arrow" onClick={() => setIndex((i) => (i + 1) % count)} aria-label={copy.next}>
          <ArrowRight size={24} aria-hidden="true" />
        </button>
      </div>
    </section>
  );
}
