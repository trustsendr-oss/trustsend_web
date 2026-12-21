import type { ComponentType } from "react";
import { ArrowRight, Plus } from "lucide-react";
import { useTranslation } from "react-i18next";
import { Nav } from "../components/Nav";
import { Footer } from "../components/Footer";
import { CookieConsent } from "../components/CookieConsent";
import { WhatsAppButton } from "../components/WhatsAppButton";
import { Reveal } from "../components/Reveal";
import { SectionHeading } from "../components/SectionHeading";
import { useContent } from "../hooks/useContent";
import { businessUrl } from "../lib/domains";
import {
  GlobeIcon,
  HistoryIcon,
  InstantIcon,
  LimitsIcon,
  LockIcon,
  MaskedIcon,
  RecurringIcon,
  SecurityIcon,
  TeamIcon,
  TrackingIcon,
} from "../components/StandardIcons";

// Jeu d'icônes maison (StandardIcons), comme sur la home
const icons: Record<string, ComponentType<{ className?: string }>> = {
  Zap: InstantIcon,
  Globe: GlobeIcon,
  SlidersHorizontal: LimitsIcon,
  Lock: LockIcon,
  Repeat: RecurringIcon,
  Users: TeamIcon,
  ShieldCheck: SecurityIcon,
  Bell: TrackingIcon,
  EyeOff: MaskedIcon,
  History: HistoryIcon,
};

const CARD_IMAGE = "/assets/images/reemite-visa-card.webp";

export function VirtualCards() {
  const { i18n } = useTranslation();
  const english = i18n.language.startsWith("en");
  const { virtualCardsPage, mobileMoneyProviders, paymentMethods } = useContent();
  const { hero, features, steps, useCases, security, fees, coverage, faq, cta } =
    virtualCardsPage;

  return (
    <div className="overflow-x-hidden">
      <Nav />

      <main>
        {/* ====================================================== HERO ===== */}
        <section className="relative overflow-hidden bg-surface-2 pt-32 pb-20 lg:pt-40 lg:pb-28">
          <div className="mx-auto grid max-w-6xl items-center gap-14 px-6 lg:grid-cols-[1fr_1.05fr] lg:gap-16">
            <div className="max-w-xl">
              <span className="text-sm font-semibold tracking-wide text-brand">
                {hero.eyebrow}
              </span>
              <h1 className="mt-3 font-display text-3xl font-bold text-balance text-ink lg:text-4xl">
                {hero.title} <span className="text-accent">{hero.titleAccent}</span>
              </h1>
              <p className="mt-4 max-w-md text-lg text-pretty text-muted">{hero.subtitle}</p>
              <a
                href={businessUrl("/signup")}
                className="mt-8 inline-flex items-center gap-2 rounded-xl bg-brand px-6 py-3.5 font-semibold text-white transition-colors hover:bg-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
              >
                {english ? "Create a virtual card" : "Créer une carte virtuelle"}
                <ArrowRight size={18} aria-hidden />
              </a>
            </div>

            <div className="mx-auto w-full max-w-[540px] px-2 sm:px-6">
              <img
                src={CARD_IMAGE}
                alt={english ? "Reemite Visa virtual card" : "Carte virtuelle Visa Reemite"}
                width={1200}
                height={757}
                loading="eager"
                className="w-full -rotate-6 rounded-[6%/9.5%] shadow-[0_40px_70px_-30px_rgba(2,13,48,0.55),0_12px_24px_-12px_rgba(2,13,48,0.3)]"
              />
            </div>
          </div>
        </section>

        {/* ================================================== FEATURES ===== */}
        <section className="py-24 lg:py-32">
          <div className="mx-auto max-w-6xl px-6">
            <Reveal>
              <SectionHeading title={features.title} desc={features.subtitle} />
            </Reveal>

            <ul className="mt-14 grid gap-x-16 border-t border-surface-2 sm:grid-cols-2">
              {features.items.map((item) => {
                const Icon = icons[item.icon] ?? InstantIcon;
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

        {/* ================================================= USE CASES ===== */}
        <section className="py-24 lg:py-32">
          <div className="mx-auto grid max-w-6xl gap-12 px-6 lg:grid-cols-2 lg:items-center lg:gap-20">
            <img
              src="/assets/images/figure-get-card.webp"
              alt=""
              aria-hidden
              loading="lazy"
              className="aspect-[4/3] w-full rounded-3xl object-cover"
            />

            <div>
              <Reveal>
                <SectionHeading title={useCases.title} desc={useCases.desc} />
              </Reveal>

              <ul className="mt-10 grid gap-x-10 sm:grid-cols-2">
                {useCases.items.map((item) => (
                  <li key={item.title} className="border-t border-surface-2 py-5">
                    <p className="font-display font-semibold text-ink">{item.title}</p>
                    <p className="mt-1.5 text-sm text-pretty text-muted">{item.desc}</p>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        {/* ================================================== SECURITY ===== */}
        <section className="border-t border-surface-2 py-24 lg:py-32">
          <div className="mx-auto max-w-6xl px-6">
            <Reveal>
              <SectionHeading title={security.title} desc={security.desc} />
            </Reveal>

            <ul className="mt-14 grid grid-cols-1 gap-px border-y border-surface-2 bg-surface-2 sm:grid-cols-2 lg:grid-cols-4">
              {security.items.map((item) => {
                const Icon = icons[item.icon] ?? SecurityIcon;
                return (
                  <li key={item.title} className="bg-white py-8 sm:px-6 lg:first:pl-0">
                    <Icon className="h-11 w-11" />
                    <p className="mt-5 font-display font-semibold text-ink">{item.title}</p>
                    <p className="mt-1.5 text-sm text-pretty text-muted">{item.desc}</p>
                  </li>
                );
              })}
            </ul>
          </div>
        </section>

        {/* ====================================================== FEES ===== */}
        <section className="bg-surface py-24 lg:py-32">
          <div className="mx-auto grid max-w-6xl gap-12 px-6 lg:grid-cols-[1fr_1.3fr] lg:gap-20">
            <Reveal>
              <SectionHeading title={fees.title} desc={fees.note} />

              <p className="mt-10 text-sm text-muted">{fees.networksLabel}</p>
              <ul className="mt-3 flex flex-wrap items-center gap-2">
                {paymentMethods.map((m) => (
                  <li key={m.name}>
                    <img
                      src={m.src}
                      alt={m.name}
                      title={m.name}
                      width={44}
                      height={36}
                      className="h-9 w-11 rounded-lg border border-surface-2 bg-white object-contain p-1.5"
                    />
                  </li>
                ))}
              </ul>
            </Reveal>

            <dl className="border-t border-ink/10">
              {fees.rows.map((row) => (
                <div
                  key={row.label}
                  className="flex items-baseline justify-between gap-6 border-b border-ink/10 py-5"
                >
                  <dt className="text-ink">{row.label}</dt>
                  <dd className="font-display text-xl font-semibold tabular-nums text-ink">
                    {row.value}
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </section>

        {/* ================================================== COVERAGE ===== */}
        <section className="py-24 lg:py-32">
          <div className="mx-auto grid max-w-6xl items-end gap-10 px-6 lg:grid-cols-[1.2fr_1fr] lg:gap-20">
            <Reveal>
              <SectionHeading title={coverage.title} desc={coverage.desc} />
            </Reveal>

            <div className="lg:justify-self-end">
              <p className="text-sm text-muted">{coverage.providersLabel}</p>
              <ul className="mt-3 flex flex-wrap items-center gap-2">
                {mobileMoneyProviders.map((p) => (
                  <li key={p.name}>
                    <img
                      src={p.src}
                      alt={p.name}
                      title={p.name}
                      width={40}
                      height={40}
                      className="h-10 w-10 rounded-lg border border-surface-2 bg-white object-contain p-1"
                    />
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        {/* ======================================================= FAQ ===== */}
        <section className="border-t border-surface-2 py-24 lg:py-32">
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
          <div className="mx-auto grid max-w-6xl items-center gap-12 overflow-hidden rounded-3xl bg-brand px-8 py-16 sm:px-14 lg:grid-cols-[1.2fr_1fr] lg:py-20">
            <div className="max-w-xl">
              <h2 className="font-display text-3xl font-semibold tracking-tight text-balance text-white lg:text-4xl">
                {cta.title}
              </h2>
              <p className="mt-4 text-lg text-pretty text-white/75">{cta.desc}</p>

              <div className="mt-10 flex flex-wrap gap-3">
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

            <div aria-hidden className="hidden lg:block">
              <img
                src={CARD_IMAGE}
                alt=""
                loading="lazy"
                className="ml-auto w-full max-w-sm rotate-6 rounded-[6%/9.5%] shadow-[0_30px_60px_-20px_rgba(0,0,0,0.6)] ring-1 ring-white/10"
              />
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
