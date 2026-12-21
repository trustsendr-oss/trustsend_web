import { ArrowRight, TrendingUp } from "lucide-react";
import { useContent } from "../../hooks/useContent";
import { AuthLink } from "../AuthLink";
import { Reveal } from "../Reveal";
import heroPhoto from "../../assets/agent_hero.webp";

export const PLAY_STORE_URL = "https://play.google.com/store/apps/details?id=com.reemite.app";

export function HomeHero() {
  const { homeV2, mobileMoneyProviders } = useContent();
  const copy = homeV2.hero;

  return (
    <section className="mx-auto grid max-w-[90rem] gap-14 px-5 pt-8 pb-16 md:px-10 lg:pt-[3.125rem] xl:grid-cols-[minmax(0,1fr)_35.6875rem] xl:grid-rows-[auto_1fr] xl:gap-6 xl:px-20 xl:pb-16">
      <Reveal className="flex flex-col items-center text-center xl:items-start xl:text-left">
        <h1 className="hv2-display text-[clamp(2.75rem,0.25rem+5.1vw,4.75rem)] leading-[1.05] text-balance">{copy.title}</h1>
        <p className="mt-4 max-w-[33rem] text-base leading-[1.8] text-[var(--hv2-subtle)]">{copy.subtitle}</p>
        <div className="mt-10 flex flex-wrap items-center justify-center gap-x-[3.25rem] gap-y-5 xl:justify-start">
          <a href={PLAY_STORE_URL} target="_blank" rel="noopener noreferrer" className="hv2-btn hv2-btn-dark w-[16rem] !justify-between !px-[1.375rem]">
            {copy.ctaPrimary} <ArrowRight size={24} aria-hidden="true" />
          </a>
          <AuthLink to="/signup" className="hv2-link">
            {copy.ctaSecondary}
          </AuthLink>
        </div>
      </Reveal>

      {/* Visuel : photo, statistique, carte sombre */}
      <Reveal className="grid grid-cols-2 gap-3 sm:grid-cols-[minmax(0,18.875rem)_minmax(0,1fr)] sm:gap-6 lg:grid-cols-[18.875rem_16.125rem_minmax(0,1fr)] lg:grid-rows-[17.1875rem] xl:col-start-2 xl:row-span-2 xl:row-start-1 xl:mt-[2.1875rem] xl:-me-4 xl:grid-cols-[18.875rem_minmax(0,1fr)] xl:grid-rows-[17.1875rem_13.5rem]">
        <div className="relative h-[12.5rem] sm:h-auto">
          <img
            src={heroPhoto}
            alt={copy.photoAlt}
            className="size-full rounded-3xl rounded-tl-[100%] object-cover"
            loading="eager"
            fetchPriority="high"
          />
          <span className="absolute -top-5 right-2 grid size-16 place-items-center rounded-full bg-[var(--hv2-ink)] text-[var(--hv2-lime)] shadow-[0_1.25rem_2.5rem_-0.5rem_rgb(1_2_5/0.35)] sm:-top-8 sm:right-auto sm:left-[9.625rem] sm:size-[6.75rem]">
            <TrendingUp strokeWidth={2.25} className="size-8 sm:size-12" aria-hidden="true" />
          </span>
        </div>

        <div className="flex flex-col rounded-3xl bg-[var(--hv2-muted)] px-4 pt-6 pb-5 sm:px-6 sm:pt-10 sm:pb-9">
          <p className="hv2-display text-[3.25rem] leading-[0.8] tracking-[-0.06em] sm:text-[5.5rem]">{copy.statValue}</p>
          <p className="mt-4 text-sm leading-[1.4] text-[#5c5d5f] sm:mt-8 sm:text-[1.0625rem]">{copy.statLabel}</p>
          <div className="mt-5 h-1.5 bg-[var(--hv2-emphasis)] sm:mt-8 xl:mt-auto" aria-hidden="true">
            <div className="h-full w-[67%] bg-[var(--hv2-ink)]" />
          </div>
        </div>

        <div className="hv2-panel relative col-span-2 flex min-h-[13.5rem] overflow-hidden rounded-3xl bg-[url(/assets/home-v2/bg-1.png)] bg-left lg:col-span-1 lg:max-xl:flex-col xl:col-span-2">
          <div className="relative z-[1] self-center py-8 ps-8 pe-4 lg:max-xl:self-start lg:max-xl:pb-0">
            <p className="mb-3 flex items-center gap-3 text-[0.9375rem] font-medium tracking-[-0.03em]">
              <span className="h-px w-[3.3125rem] bg-white" />
              {copy.cardEyebrow}
            </p>
            <h2 className="hv2-heading max-w-[17rem] text-[2rem] leading-[1.3]">{copy.cardTitle}</h2>
          </div>
          <div className="ms-auto hidden items-end gap-2.5 pe-[1.3125rem] sm:flex lg:max-xl:mt-auto lg:max-xl:gap-2" aria-hidden="true">
            <span className="hv2-bar h-[5.875rem] w-[4.3125rem] bg-[var(--hv2-lime-light)] lg:max-xl:h-14 lg:max-xl:w-10" />
            <span className="hv2-bar h-[8.4375rem] w-[4.3125rem] bg-[var(--hv2-lime-dark)] [animation-delay:0.15s] lg:max-xl:h-20 lg:max-xl:w-10" />
            <span className="hv2-bar h-[10.3125rem] w-[4.3125rem] bg-[var(--hv2-lime-darker)] [animation-delay:0.3s] lg:max-xl:h-[6.25rem] lg:max-xl:w-10" />
          </div>
        </div>
      </Reveal>

      {/* Mobile Money compatibles : sous le visuel sur petit écran, en bas à gauche sur desktop */}
      <Reveal className="flex flex-col items-center gap-x-[3.5rem] gap-y-5 text-center xl:col-start-1 xl:row-start-2 xl:flex-row xl:self-end xl:text-left">
        <p className="text-base leading-[1.4] font-medium tracking-[-0.02em] xl:w-[11rem] xl:shrink-0">{copy.trustedLabel}</p>
        <ul className="flex flex-wrap items-center justify-center gap-5 sm:gap-7 xl:justify-start">
          {mobileMoneyProviders.slice(0, 5).map((provider) => (
            <li key={provider.name}>
              <img
                src={provider.src}
                alt={provider.name}
                loading="lazy"
                className="h-7 w-auto opacity-60 grayscale transition hover:opacity-100 hover:grayscale-0 sm:h-8"
              />
            </li>
          ))}
        </ul>
      </Reveal>
    </section>
  );
}
