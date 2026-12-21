import { Plus } from "lucide-react";
import { useContent } from "../../hooks/useContent";
import { Reveal } from "../Reveal";
import { PLAY_STORE_URL } from "./HomeHero";

const AVATARS = ["kariuki", "mensah", "achieng", "rawat"].map((name) => `/assets/testimonials/${name}.jpg`);

export function HomeAbout() {
  const { homeV2 } = useContent();
  const copy = homeV2.about;

  return (
    <section id="a-propos" className="mx-auto max-w-[90rem] px-5 pt-10 pb-16 md:px-10 lg:pt-[3.75rem] lg:pb-[5.625rem] xl:px-20">
      <Reveal className="grid gap-6 lg:grid-cols-2 xl:grid-cols-[minmax(0,1fr)_34.75rem]">
        <h2 className="hv2-heading text-[clamp(2.25rem,1.5rem+2vw,3.125rem)] leading-[1.24]">{copy.title}</h2>
        <p className="text-base leading-[1.8] text-[var(--hv2-subtle)]">{copy.text}</p>
      </Reveal>

      <Reveal className="mt-12 grid gap-6 md:grid-cols-2 lg:mt-[3.875rem] lg:grid-cols-[27.3125rem_minmax(0,1fr)]">
        <div className="hv2-panel flex min-h-[23.8125rem] flex-col rounded-[1.75rem] bg-[url(/assets/home-v2/bg-2.png)] p-10">
          <p className="hv2-display text-[5.5rem] leading-[0.8] tracking-[-0.06em]">
            {copy.statValue}
            <span className="text-[var(--hv2-lime)]">+</span>
          </p>
          <p className="mt-6 text-lg tracking-[-0.02em] text-white/70">{copy.statLabel}</p>
          <div className="mt-auto flex ps-3 pt-10" aria-hidden="true">
            {AVATARS.map((src) => (
              <img
                key={src}
                src={src}
                alt=""
                className="-ms-3 size-14 rounded-full border-[3px] border-[var(--hv2-ink)] object-cover lg:size-[4.5rem]"
              />
            ))}
            <span className="-ms-3 grid size-14 place-items-center rounded-full border-[3px] border-[var(--hv2-ink)] bg-[var(--hv2-lime)] text-[var(--hv2-ink)] lg:size-[4.5rem]">
              <Plus size={28} strokeWidth={3} />
            </span>
          </div>
        </div>

        <div className="relative min-h-[18rem] lg:min-h-0">
          <div className="absolute inset-0 overflow-hidden rounded-[1.75rem]">
            <img src="/assets/images/merchant-shop.webp" alt="" loading="lazy" className="size-full object-cover" />
            <span className="absolute inset-0 bg-[rgb(1_2_5/0.45)]" />
          </div>
          <p className="relative z-[1] grid h-full content-start justify-center pt-14 text-center text-[clamp(1.5rem,0.8rem+2.2vw,3rem)] leading-none font-medium tracking-[0.3em] text-white uppercase sm:content-center sm:pt-0 md:content-start md:pt-14 lg:content-center lg:pt-0">
            {copy.mediaLabel}
          </p>
          <a
            href={PLAY_STORE_URL}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={copy.mediaCta}
            className="group absolute -right-[1.25rem] -bottom-[1rem] z-[2] grid size-[10.25rem] place-items-center rounded-full bg-[#f4f4f4] bg-[url(/assets/home-v2/noise.jpg)] bg-[length:18.75rem] max-lg:-right-2 max-lg:-bottom-2 max-lg:scale-75"
          >
            <span className="grid size-[8.75rem] place-items-center rounded-full bg-[var(--hv2-lime)] text-[var(--hv2-ink)] transition-transform duration-300 group-hover:scale-105">
              <svg viewBox="0 0 24 24" className="ms-1.5 size-11" fill="currentColor" aria-hidden="true">
                <path d="M4.5 2.6c-.3.3-.5.8-.5 1.4v16c0 .6.2 1.1.5 1.4l.1.1 9-9v-.2l-9-9-.1.1Z" />
                <path d="m16.6 15.5-3-3v-.2l3-3h.1l3.6 2c1 .6 1 1.5 0 2.1l-3.6 2-.1.1Z" />
                <path d="m16.7 15.4-3.1-3.1-9.1 9.1c.3.4.9.4 1.5.1l10.7-6.1" />
                <path d="M16.7 9.2 6 3.1c-.6-.4-1.2-.3-1.5.1l9.1 9.1 3.1-3.1Z" />
              </svg>
            </span>
          </a>
        </div>
      </Reveal>
    </section>
  );
}
