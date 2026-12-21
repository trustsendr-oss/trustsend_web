import { ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import { useContent } from "../../hooks/useContent";
import { Reveal } from "../Reveal";

/** Page qui détaille chaque onglet de `featureTabs` (même ordre d'id dans toutes les langues). */
const SERVICE_HREFS: Record<string, string> = {
  "cartes-virtuelles": "/cartes-virtuelles",
  "cryptos-swap": "/cryptomonnaies",
  paiements: "/paiement-marchand",
  transferts: "/transferts-internationaux",
  "retrait-depot": "/agents",
  "epargne-bgame": "/pricing",
};

const DOTS = ["bg-[#3ba0e6]", "bg-[#e8573a]", "bg-[#6b2bea]", "bg-[#77b248]", "bg-[#f5a524]", "bg-[#010205]"];

export function HomeServices() {
  const { homeV2, featureTabs } = useContent();
  const copy = homeV2.services;

  return (
    <section id="services" className="mx-auto max-w-[90rem] px-5 pt-16 pb-16 md:px-10 lg:pt-[4.25rem] lg:pb-[7.9375rem] xl:px-20">
      <Reveal className="grid gap-8 lg:grid-cols-2 lg:gap-6 xl:grid-cols-[minmax(0,1fr)_34.75rem]">
        <h2 className="hv2-heading text-[clamp(2.25rem,1.5rem+2vw,3.125rem)] leading-[1.24]">{copy.title}</h2>
        <div>
          <p className="text-base leading-[1.8] text-[var(--hv2-subtle)]">{copy.text}</p>
          <Link to="/pricing" className="hv2-btn hv2-btn-outline mt-10 !px-14">
            {copy.cta}
          </Link>
        </div>
      </Reveal>

      <div className="mt-12 grid gap-6 md:grid-cols-2 lg:mt-[3.375rem] lg:grid-cols-3">
        {featureTabs.map((tab, i) => (
          <Reveal key={tab.id} delay={(i % 3) * 0.06} className="h-full">
            <article id={`solution-${tab.id}`} className="group/post relative flex h-full flex-col rounded-3xl bg-white p-6 sm:p-8 lg:p-6 xl:p-8">
              <div className="flex items-center justify-between">
                <span className={`size-3.5 rounded-full ${DOTS[i % DOTS.length]}`} aria-hidden="true" />
                <span className="text-base text-[var(--hv2-subtle)]">{tab.badge ? copy.tagNew : tab.label}</span>
              </div>
              <h3 className="hv2-heading mt-4 text-[1.5rem] leading-[1.4] lg:text-[1.375rem] xl:text-[1.75rem]">
                <Link to={SERVICE_HREFS[tab.id] ?? "/"} className="after:absolute after:inset-0">
                  {tab.heading}
                </Link>
              </h3>
              <div className="mt-auto flex items-end justify-between gap-6 pt-7">
                <p className="line-clamp-3 max-w-[18rem] text-base leading-[1.4] text-[var(--hv2-subtle)]">{tab.description}</p>
                <span
                  className={`hv2-btn hv2-btn-arrow pointer-events-none shrink-0 ${
                    i === 0 ? "hv2-btn-dark" : "hv2-btn-outline group-hover/post:bg-[var(--hv2-ink)] group-hover/post:text-white"
                  }`}
                  aria-hidden="true"
                >
                  <ArrowRight size={24} />
                </span>
              </div>
            </article>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
