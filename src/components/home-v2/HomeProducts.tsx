import { useRef, useState } from "react";
import { useContent } from "../../hooks/useContent";
import { Reveal } from "../Reveal";
import { SmartLink } from "./SmartLink";
import virtualCard from "../../assets/virtual_card.webp";

/** Images importées par le bundler, référencées par clé dans le contenu. */
const BUNDLED_IMAGES: Record<string, string> = { "virtual-card": virtualCard };

export function HomeProducts() {
  const { homeV2 } = useContent();
  const copy = homeV2.products;
  const [filter, setFilter] = useState("all");
  const trackRef = useRef<HTMLUListElement>(null);
  const items = copy.items.filter((item) => filter === "all" || item.category === filter);

  const countFor = (id: string) => (id === "all" ? copy.items.length : copy.items.filter((item) => item.category === id).length);

  const selectFilter = (id: string) => {
    setFilter(id);
    trackRef.current?.scrollTo({ left: 0, behavior: "smooth" });
  };

  return (
    <section id="produits" className="px-2 py-2 sm:px-4 sm:py-4">
      <div className="hv2-panel mx-auto max-w-[88rem] overflow-hidden rounded-[2rem] bg-[url(/assets/home-v2/bg-2.png)] bg-[length:100%_100%] py-16 lg:pt-[4.25rem] lg:pb-[6.375rem]">
        <Reveal className="px-4 text-center">
          <h2 className="hv2-heading mx-auto max-w-[80rem] text-[clamp(2rem,1.4rem+2vw,3.4375rem)] text-balance text-white">{copy.title}</h2>
          <div className="mt-10 flex flex-wrap justify-center gap-3 lg:mt-12 lg:gap-6" role="group" aria-label={copy.filtersLabel}>
            {copy.filters.map((f) => (
              <button
                key={f.id}
                type="button"
                className="hv2-btn hv2-btn-sm hv2-btn-outline-light font-medium lg:w-[14.6875rem]"
                aria-pressed={filter === f.id}
                onClick={() => selectFilter(f.id)}
              >
                {f.label} [{countFor(f.id)}]
              </button>
            ))}
          </div>
        </Reveal>

        <ul
          ref={trackRef}
          aria-live="polite"
          className="mt-14 flex snap-x snap-mandatory gap-8 overflow-x-auto scroll-ps-4 px-4 py-3 [scrollbar-width:none] sm:scroll-ps-16 sm:px-16 lg:mt-[3.75rem] lg:gap-14 [&::-webkit-scrollbar]:hidden"
        >
          {items.map((item, i) => {
            const featured = i === 0;
            return (
              <li key={item.title} className="group/case w-[min(28.75rem,80vw)] shrink-0 snap-start">
                <SmartLink
                  href={item.href}
                  className={`relative block aspect-square overflow-hidden text-white ring-[0.625rem] transition-[border-radius] duration-500 ${
                    featured ? "rounded-full ring-white/40" : "rounded-3xl ring-white/30"
                  }`}
                >
                  <img
                    src={BUNDLED_IMAGES[item.image] ?? item.image}
                    alt=""
                    loading="lazy"
                    className="size-full object-cover transition-transform duration-700 group-hover/case:scale-105"
                  />
                  {featured ? (
                    <span className="absolute top-1/2 left-1/2 grid size-[10.1875rem] -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full bg-[var(--hv2-lime)] px-4 text-center text-lg font-semibold tracking-[-0.03em] text-[var(--hv2-ink)]">
                      {copy.seeDetails}
                    </span>
                  ) : (
                    <>
                      <span className="absolute inset-0 bg-gradient-to-b from-[rgb(1_2_5/0.55)] via-transparent to-[rgb(1_2_5/0.75)]" />
                      <span className="absolute inset-x-8 top-8 flex items-center gap-4 text-base tracking-[-0.02em]">
                        <span className="h-px w-[3.25rem] shrink-0 bg-white" />
                        {item.eyebrow}
                      </span>
                      <span className="absolute inset-x-8 bottom-8 text-[1.625rem] leading-tight font-medium tracking-[-0.04em]">{item.title}</span>
                    </>
                  )}
                  <span className="sr-only">
                    {item.title}, {item.eyebrow}
                  </span>
                </SmartLink>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
