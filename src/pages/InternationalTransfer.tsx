import type { ComponentType } from "react";
import { ArrowRight, Plus } from "lucide-react";
import { Nav } from "../components/Nav";
import { Footer } from "../components/Footer";
import { CookieConsent } from "../components/CookieConsent";
import { WhatsAppButton } from "../components/WhatsAppButton";
import { Reveal } from "../components/Reveal";
import { SectionHeading } from "../components/SectionHeading";
import { useContent } from "../hooks/useContent";
import { businessUrl } from "../lib/domains";
import {
  AgentIcon,
  BankIcon,
  CardIcon,
  CryptoIcon,
  PhoneIcon,
  SecurityIcon,
  SupportIcon,
  TrackingIcon,
  VerifiedIcon,
  WalletIcon,
} from "../components/StandardIcons";

// Jeu d'icônes maison (StandardIcons), comme sur la home
const icons: Record<string, ComponentType<{ className?: string }>> = {
  Smartphone: PhoneIcon,
  Wallet: WalletIcon,
  Landmark: BankIcon,
  Store: AgentIcon,
  CreditCard: CardIcon,
  Bitcoin: CryptoIcon,
  ShieldCheck: SecurityIcon,
  BadgeCheck: VerifiedIcon,
  Bell: TrackingIcon,
  Headphones: SupportIcon,
};

export function InternationalTransfer() {
  const { transfersPage, mobileMoneyProviders } = useContent();
  const { hero, channels, steps, corridors, trust, testimonial, faq, cta } =
    transfersPage;

  return (
    <div className="overflow-x-hidden">
      <Nav />

      <main>
        {/* ====================================================== HERO ===== */}
        <section className="relative overflow-hidden bg-surface-2">
          {/* Image de fond (desktop) */}
          <div aria-hidden className="absolute inset-y-0 right-0 left-[34%] hidden lg:block">
            <img
              src="/assets/images/industry-diaspora.webp"
              alt=""
              className="pointer-events-none h-full w-full select-none object-cover object-[30%_center]"
            />
          </div>
          {/* Voile de lisibilité côté texte */}
          <div
            aria-hidden
            className="absolute inset-0 hidden bg-gradient-to-r from-white from-35% via-white/60 via-45% to-transparent to-60% lg:block"
          />

          <div className="relative mx-auto flex max-w-7xl flex-col justify-center px-6 pt-32 pb-16 lg:min-h-[640px] lg:pt-40 lg:pb-20">
            <div className="max-w-xl">
              <span className="text-sm font-semibold tracking-wide text-brand">
                {hero.eyebrow}
              </span>
              <h1 className="mt-3 font-display text-3xl font-bold text-balance text-ink lg:text-4xl">
                {hero.title} <span className="text-accent">{hero.titleAccent}</span>
              </h1>
              <p className="mt-4 max-w-md text-lg text-muted">{hero.subtitle}</p>
            </div>

            {/* Image (mobile / tablette) */}
            <div className="mt-12 lg:hidden">
              <img
                src="/assets/images/industry-diaspora.webp"
                alt="Un client Reemite envoie de l'argent à sa famille depuis son téléphone"
                className="w-full select-none rounded-4xl object-cover"
              />
            </div>
          </div>
        </section>

        {/* ============================================= CORRIDORS RDC ===== */}
        <section id="corridors" className="scroll-mt-24 py-24 lg:py-32">
          <div className="mx-auto grid max-w-6xl gap-12 px-6 lg:grid-cols-[1fr_1.35fr] lg:gap-20">
            <Reveal>
              <SectionHeading title={corridors.title} desc={corridors.subtitle} />

              <p className="mt-8 flex flex-wrap gap-x-8 gap-y-2 font-display text-lg font-semibold text-ink">
                <span>{corridors.fee}</span>
                <span>{corridors.delay}</span>
              </p>

              <p className="mt-10 text-sm text-muted">{corridors.providersLabel}</p>
              <ul className="mt-3 flex flex-wrap items-center gap-2">
                {mobileMoneyProviders.map((p) => (
                  <li key={p.name}>
                    <img
                      src={p.src}
                      alt={p.name}
                      title={p.name}
                      width={36}
                      height={36}
                      className="h-9 w-9 rounded-lg border border-surface-2 bg-white object-contain p-1"
                    />
                  </li>
                ))}
              </ul>
            </Reveal>

            <div>
              {/* Destination */}
              <div className="flex items-center gap-3 rounded-2xl bg-brand px-5 py-4 text-white">
                <img
                  src="https://flagcdn.com/cd.svg"
                  alt=""
                  aria-hidden
                  width={32}
                  height={24}
                  className="h-6 w-8 rounded-[3px] object-cover"
                />
                <span className="font-display text-lg font-semibold">{corridors.destination}</span>
              </div>

              {/* Pays d'envoi */}
              <ul className="mt-2 grid grid-cols-2 border-t border-surface-2 sm:grid-cols-3">
                {corridors.items.map((c) => (
                  <li
                    key={c.code}
                    className="flex items-center gap-3 border-b border-surface-2 px-1 py-4"
                  >
                    <img
                      src={`https://flagcdn.com/${c.code}.svg`}
                      alt=""
                      aria-hidden
                      width={28}
                      height={20}
                      loading="lazy"
                      className="h-5 w-7 shrink-0 rounded-[3px] object-cover ring-1 ring-ink/10"
                    />
                    <span className="truncate font-medium text-ink">{c.country}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        {/* ================================================== CHANNELS ===== */}
        <section className="py-24 lg:py-32">
          <div className="mx-auto max-w-6xl px-6">
            <Reveal>
              <SectionHeading title={channels.title} desc={channels.subtitle} />
            </Reveal>

            <ul className="mt-14 grid gap-x-16 border-t border-surface-2 sm:grid-cols-2">
              {channels.items.map((item) => {
                const Icon = icons[item.icon] ?? WalletIcon;
                return (
                  <li
                    key={item.title}
                    className="flex items-start gap-5 border-b border-surface-2 py-7"
                  >
                    <Icon className="h-11 w-11 shrink-0" />
                    <div>
                      <h3 className="font-display text-lg font-semibold text-ink">
                        {item.title}
                      </h3>
                      <p className="mt-1.5 text-pretty text-muted">{item.desc}</p>
                    </div>
                  </li>
                );
              })}
            </ul>
          </div>
        </section>

        {/* ===================================================== STEPS ===== */}
        <section className="bg-surface py-24 lg:py-32">
          <div className="mx-auto max-w-6xl px-6">
            <Reveal>
              <SectionHeading title={steps.title} />
            </Reveal>

            <ol className="mt-14 grid gap-10 md:grid-cols-3 md:gap-8">
              {steps.items.map((step, i) => (
                <li key={step.title} className="border-t-2 border-ink/10 pt-6 first:border-accent">
                  <span className="font-display text-sm font-semibold tabular-nums text-accent">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <h3 className="mt-3 font-display text-xl font-semibold text-ink">
                    {step.title}
                  </h3>
                  <p className="mt-2 text-pretty text-muted">{step.desc}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* ===================================================== TRUST ===== */}
        <section className="pb-24 lg:pb-32">
          <div className="mx-auto grid max-w-6xl gap-12 px-6 lg:grid-cols-2 lg:items-center lg:gap-20">
            <img
              src={trust.photo}
              alt=""
              aria-hidden
              loading="lazy"
              className="aspect-[4/3] w-full rounded-3xl object-cover"
            />

            <div>
              <Reveal>
                <SectionHeading title={trust.title} desc={trust.desc} />
              </Reveal>

              <ul className="mt-10 grid gap-x-10 gap-y-8 sm:grid-cols-2">
                {trust.items.map((item) => {
                  const Icon = icons[item.icon] ?? SecurityIcon;
                  return (
                    <li key={item.title}>
                      <Icon className="h-10 w-10" />
                      <p className="mt-4 font-display font-semibold text-ink">{item.title}</p>
                      <p className="mt-2 text-sm text-pretty text-muted">{item.desc}</p>
                    </li>
                  );
                })}
              </ul>
            </div>
          </div>
        </section>

        {/* =============================================== TESTIMONIAL ===== */}
        <section className="border-y border-surface-2 bg-surface py-24 lg:py-32">
          <figure className="mx-auto grid max-w-6xl items-center gap-12 px-6 lg:grid-cols-[1.4fr_1fr] lg:gap-20">
            <div>
              <blockquote className="font-display text-2xl font-medium leading-snug tracking-tight text-balance text-ink lg:text-[2rem] lg:leading-[1.3]">
                « {testimonial.quote} »
              </blockquote>
              <figcaption className="mt-8">
                <span className="block font-semibold text-ink">{testimonial.name}</span>
                <span className="text-sm text-muted">{testimonial.role}</span>
              </figcaption>
            </div>
            <img
              src={testimonial.photo}
              alt=""
              aria-hidden
              loading="lazy"
              className="aspect-[4/5] w-full max-w-sm rounded-3xl object-cover lg:justify-self-end"
            />
          </figure>
        </section>

        {/* ======================================================= FAQ ===== */}
        <section className="py-24 lg:py-32">
          <div className="mx-auto grid max-w-6xl gap-12 px-6 lg:grid-cols-[1fr_1.6fr] lg:gap-20">
            <SectionHeading title={faq.title} />

            <div className="border-t border-surface-2">
              {faq.items.map((item) => (
                <details key={item.q} className="group border-b border-surface-2">
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-6 py-6 font-display text-lg font-semibold text-ink [&::-webkit-details-marker]:hidden">
                    {item.q}
                    <Plus
                      size={20}
                      aria-hidden
                      className="shrink-0 text-muted transition-transform duration-300 group-open:rotate-45"
                    />
                  </summary>
                  <p className="-mt-2 max-w-[65ch] pb-6 text-pretty leading-relaxed text-muted">
                    {item.a}
                  </p>
                </details>
              ))}
            </div>
          </div>
        </section>

        {/* ======================================================= CTA ===== */}
        <section className="px-6 pb-24">
          <div className="mx-auto max-w-6xl rounded-3xl bg-brand px-8 py-16 sm:px-14 lg:flex lg:items-center lg:justify-between lg:gap-12 lg:py-20">
            <div className="max-w-xl">
              <h2 className="font-display text-3xl font-semibold tracking-tight text-balance text-white lg:text-4xl">
                {cta.title}
              </h2>
              <p className="mt-4 text-lg text-pretty text-white/75">{cta.desc}</p>
            </div>

            <div className="mt-10 flex flex-wrap gap-3 lg:mt-0 lg:shrink-0">
              <a
                href={businessUrl("/signup")}
                className="inline-flex items-center gap-2 rounded-xl bg-white px-6 py-3.5 font-semibold text-brand transition-colors hover:bg-white/90"
              >
                {cta.primary} <ArrowRight size={18} aria-hidden />
              </a>
              <a
                href="https://wa.me/243972716360"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-xl border border-white/25 px-6 py-3.5 font-semibold text-white transition-colors hover:border-white/60"
              >
                {cta.secondary}
              </a>
            </div>
          </div>
        </section>
      </main>

      <Footer />
      <WhatsAppButton />
      <CookieConsent />
    </div>
  );
}
