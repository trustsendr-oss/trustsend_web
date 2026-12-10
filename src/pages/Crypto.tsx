import { useEffect, useMemo, useState } from "react";
import type { ComponentType } from "react";
import { ArrowRight, Info, Plus, TrendingDown, TrendingUp } from "lucide-react";
import { Nav } from "../components/Nav";
import { Footer } from "../components/Footer";
import { CookieConsent } from "../components/CookieConsent";
import { WhatsAppButton } from "../components/WhatsAppButton";
import { Reveal } from "../components/Reveal";
import { useTranslation } from "react-i18next";
import { useContent } from "../hooks/useContent";
import { businessUrl } from "../lib/domains";
import type { CryptoAsset } from "../data/content.fr";
import { SectionHeading } from "../components/SectionHeading";
import {
  CardIcon,
  KeyIcon,
  PhoneIcon,
  SecurityIcon,
  SendIcon,
  SwapIcon,
  TrackingIcon,
  TradeIcon,
  VaultIcon,
  VerifiedIcon,
} from "../components/StandardIcons";

// Jeu d'icônes maison (StandardIcons), comme sur la home
const icons: Record<string, ComponentType<{ className?: string }>> = {
  ArrowLeftRight: TradeIcon,
  Repeat: SwapIcon,
  ShieldCheck: SecurityIcon,
  Smartphone: PhoneIcon,
  Send: SendIcon,
  CreditCard: CardIcon,
  Lock: VaultIcon,
  BadgeCheck: VerifiedIcon,
  Bell: TrackingIcon,
  KeyRound: KeyIcon,
};

const HERO_PHOTO =
  "/assets/images/crypto-hero.avif";


type Quote = { price: number; change: number };

// Cours publics CoinGecko (les logos sont servis en local),
// avec repli sur les valeurs de reference du contenu
function useCryptoQuotes(assets: CryptoAsset[]) {
  const [quotes, setQuotes] = useState<Record<string, Quote> | null>(null);
  const [updatedAt, setUpdatedAt] = useState<Date | null>(null);
  const ids = assets.map((a) => a.id).join(",");

  useEffect(() => {
    const controller = new AbortController();

    fetch(
      `https://api.coingecko.com/api/v3/coins/markets?vs_currency=usd&ids=${ids}&price_change_percentage=24h`,
      { signal: controller.signal },
    )
      .then((r) => (r.ok ? r.json() : Promise.reject(new Error(String(r.status)))))
      .then(
        (
          data: {
            id: string;
            current_price: number;
            price_change_percentage_24h: number | null;
          }[],
        ) => {
          const next: Record<string, Quote> = {};
          for (const coin of data) {
            if (typeof coin?.current_price === "number") {
              next[coin.id] = {
                price: coin.current_price,
                change: coin.price_change_percentage_24h ?? 0,
              };
            }
          }
          if (Object.keys(next).length > 0) {
            setQuotes(next);
            setUpdatedAt(new Date());
          }
        },
      )
      .catch(() => {
        /* cours et logos de repli conserves */
      });

    return () => controller.abort();
  }, [ids]);

  return { quotes, updatedAt, live: quotes !== null };
}

export function Crypto() {
  const { i18n } = useTranslation();
  const { cryptoPage, cryptoCoins, mobileMoneyProviders } = useContent();
  const { hero, market, features, steps, stablecoins, security, fees, risk, faq, cta } =
    cryptoPage;

  const { quotes, updatedAt, live } = useCryptoQuotes(cryptoCoins);

  const assets = useMemo(
    () =>
      cryptoCoins.map((coin) => {
        const q = quotes?.[coin.id];
        const price = q?.price ?? coin.fallbackPrice;
        const change = q?.change ?? coin.fallbackChange;
        return { ...coin, price, change, up: change >= 0, image: coin.logo };
      }),
    [cryptoCoins, quotes],
  );

  const stableAssets = assets.filter((a) => a.stable);
  const otherAssets = assets.filter((a) => !a.stable);

  const priceFormatter = (value: number) =>
    new Intl.NumberFormat(i18n.language, {
      style: "currency",
      currency: "USD",
      minimumFractionDigits: value < 5 ? 4 : 2,
      maximumFractionDigits: value < 5 ? 4 : 2,
    }).format(value);

  const changeFormatter = (value: number) =>
    `${value >= 0 ? "+" : ""}${new Intl.NumberFormat(i18n.language, {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    }).format(value)} %`;

  return (
    <div className="overflow-x-hidden">
      <Nav />

      <main>
        {/* ===================================================== HERO ===== */}
        <section className="relative overflow-hidden bg-surface-2 pt-32 pb-16 lg:pt-40 lg:pb-20">
          <div className="mx-auto grid max-w-6xl items-center gap-10 px-6 lg:grid-cols-[1.1fr_1fr] lg:gap-16">
            <div>
              <span className="text-sm font-semibold tracking-wide text-brand">
                {hero.eyebrow}
              </span>
              <h1 className="mt-3 font-display text-3xl font-bold text-balance text-ink lg:text-4xl">
                {hero.title} <span className="text-accent">{hero.titleAccent}</span>
              </h1>
              <p className="mt-4 max-w-md text-lg text-muted">{hero.subtitle}</p>
            </div>

            <div className="relative mx-auto w-full max-w-[620px] lg:max-w-[660px]">
              <div
                aria-hidden
                className="pointer-events-none absolute left-1/2 top-1/2 -z-10 h-[80%] w-[80%] -translate-x-1/2 -translate-y-1/2 rounded-full bg-brand-light opacity-70 blur-3xl"
              />
              <img
                src={HERO_PHOTO}
                alt="Achat de cryptomonnaies depuis un téléphone mobile"
                loading="eager"
                decoding="async"
                className="mx-auto block aspect-[4/3] w-full select-none rounded-4xl object-cover"
              />
            </div>
          </div>
        </section>

        {/* =================================================== MARKET ===== */}
        <section className="py-24 lg:py-32">
          <div className="mx-auto max-w-6xl px-6">
            <Reveal className="flex flex-wrap items-end justify-between gap-6">
              <SectionHeading title={market.title} desc={market.subtitle} />

              <p className="flex flex-wrap items-center gap-x-3 gap-y-1 text-sm text-muted">
                <span className="inline-flex items-center gap-2 font-medium text-ink">
                  <span
                    aria-hidden
                    className={`h-2 w-2 rounded-full ${live ? "bg-[#16a34a]" : "bg-muted/40"}`}
                  />
                  {market.liveLabel}
                </span>
                {updatedAt && (
                  <span>
                    {market.updatedLabel}{" "}
                    {updatedAt.toLocaleTimeString(i18n.language, {
                      hour: "2-digit",
                      minute: "2-digit",
                    })}
                  </span>
                )}
                <span>{market.sourceLabel}</span>
              </p>
            </Reveal>

            {/* ----- Stablecoins, mis en avant ----- */}
            <div className="mt-16 flex flex-wrap items-baseline justify-between gap-3">
              <div>
                <h3 className="font-display text-xl font-semibold text-ink">
                  {market.stableTitle}
                </h3>
                <p className="mt-1 max-w-xl text-pretty text-muted">{market.stableSubtitle}</p>
              </div>
              <span className="text-sm font-medium text-accent">{market.pegLabel}</span>
            </div>

            <ul className="mt-6 grid gap-px overflow-hidden rounded-2xl border border-surface-2 bg-surface-2 sm:grid-cols-3">
              {stableAssets.map((coin) => (
                <li key={coin.symbol} className="bg-white p-6">
                  <div className="flex items-center gap-3">
                    <img
                      src={coin.image}
                      alt=""
                      width={36}
                      height={36}
                      loading="lazy"
                      className="h-9 w-9 shrink-0 rounded-full object-contain"
                    />
                    <span className="min-w-0">
                      <span className="block truncate font-display font-semibold text-ink">
                        {coin.name}
                      </span>
                      {coin.network && (
                        <span className="block text-xs text-muted">{coin.network}</span>
                      )}
                    </span>
                  </div>
                  <p className="mt-5 font-display text-2xl font-semibold tabular-nums text-ink">
                    {priceFormatter(coin.price)}
                  </p>
                  <p
                    className={`mt-1 text-sm font-medium tabular-nums ${
                      coin.up ? "text-[#16a34a]" : "text-[#dc2626]"
                    }`}
                  >
                    {changeFormatter(coin.change)}{" "}
                    <span className="text-muted">· {market.change24h}</span>
                  </p>
                </li>
              ))}
            </ul>

            {/* ----- Autres actifs ----- */}
            <h3 className="mt-16 font-display text-xl font-semibold text-ink">
              {market.othersTitle}
            </h3>

            <table className="mt-6 w-full border-t border-surface-2 text-left">
              <thead className="sr-only sm:not-sr-only">
                <tr className="text-sm text-muted">
                  <th scope="col" className="py-3 font-medium">
                    <span className="sr-only">{market.othersTitle}</span>
                  </th>
                  <th scope="col" className="py-3 text-right font-medium">
                    {market.priceLabel}
                  </th>
                  <th scope="col" className="w-28 py-3 text-right font-medium">
                    {market.change24h}
                  </th>
                </tr>
              </thead>
              <tbody>
                {otherAssets.map((coin) => (
                  <tr key={coin.symbol} className="border-t border-surface-2">
                    <th scope="row" className="py-4 pr-4 font-normal">
                      <span className="flex min-w-0 items-center gap-3">
                        <img
                          src={coin.image}
                          alt=""
                          width={32}
                          height={32}
                          loading="lazy"
                          className="h-8 w-8 shrink-0 rounded-full object-contain"
                        />
                        <span className="min-w-0">
                          <span className="block truncate font-display font-semibold text-ink">
                            {coin.name}
                          </span>
                          <span className="block text-sm text-muted">{coin.symbol}</span>
                        </span>
                      </span>
                    </th>
                    <td className="py-4 text-right font-display font-semibold tabular-nums text-ink">
                      {priceFormatter(coin.price)}
                    </td>
                    <td
                      className={`py-4 text-right text-sm font-medium tabular-nums ${
                        coin.up ? "text-[#16a34a]" : "text-[#dc2626]"
                      }`}
                    >
                      <span className="inline-flex items-center justify-end gap-1">
                        {coin.up ? (
                          <TrendingUp size={14} aria-hidden />
                        ) : (
                          <TrendingDown size={14} aria-hidden />
                        )}
                        {changeFormatter(coin.change)}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>

            <p className="mt-4 border-t border-surface-2 pt-4 text-sm text-muted">
              {live ? market.note : market.offlineNote}
            </p>
          </div>
        </section>

        {/* ================================================= FEATURES ===== */}
        <section className="bg-surface py-24 lg:py-32">
          <div className="mx-auto max-w-6xl px-6">
            <Reveal>
              <SectionHeading title={features.title} desc={features.subtitle} />
            </Reveal>

            <ul className="mt-14 grid gap-x-16 border-t border-ink/10 sm:grid-cols-2">
              {features.items.map((item) => {
                const Icon = icons[item.icon] ?? TradeIcon;
                return (
                  <li key={item.title} className="flex items-start gap-5 border-b border-ink/10 py-7">
                    <Icon className="h-11 w-11 shrink-0" />
                    <div>
                      <h3 className="font-display text-lg font-semibold text-ink">{item.title}</h3>
                      <p className="mt-1.5 text-pretty text-muted">{item.desc}</p>
                    </div>
                  </li>
                );
              })}
            </ul>
          </div>
        </section>

        {/* ==================================================== STEPS ===== */}
        <section className="py-24 lg:py-32">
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
                  <h3 className="mt-3 font-display text-xl font-semibold text-ink">{step.title}</h3>
                  <p className="mt-2 text-pretty text-muted">{step.desc}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* =============================================== STABLECOINS ===== */}
        <section className="pb-24 lg:pb-32">
          <div className="mx-auto grid max-w-6xl gap-12 px-6 lg:grid-cols-2 lg:items-center lg:gap-20">
            <img
              src={stablecoins.photo}
              alt=""
              aria-hidden
              loading="lazy"
              className="aspect-[4/3] w-full rounded-3xl object-cover"
            />

            <div>
              <Reveal>
                <SectionHeading title={stablecoins.title} desc={stablecoins.desc} />
              </Reveal>

              <ul className="mt-10 grid gap-x-10 sm:grid-cols-2">
                {stablecoins.items.map((item) => (
                  <li key={item.title} className="border-t border-surface-2 py-5">
                    <p className="font-display font-semibold text-ink">{item.title}</p>
                    <p className="mt-1.5 text-sm text-pretty text-muted">{item.desc}</p>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        {/* ================================================= SECURITY ===== */}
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

        {/* ===================================================== FEES ===== */}
        <section className="bg-surface py-24 lg:py-32">
          <div className="mx-auto grid max-w-6xl gap-12 px-6 lg:grid-cols-[1fr_1.3fr] lg:gap-20">
            <Reveal>
              <SectionHeading title={fees.title} desc={fees.note} />

              <p className="mt-10 text-sm text-muted">{fees.providersLabel}</p>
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

        {/* ===================================================== RISK ===== */}
        <section className="px-6 pt-16">
          <div className="mx-auto flex max-w-6xl gap-4 border-b border-surface-2 pb-16">
            <Info size={20} aria-hidden className="mt-0.5 shrink-0 text-muted" />
            <div>
              <p className="font-display font-semibold text-ink">{risk.title}</p>
              <p className="mt-1.5 max-w-[75ch] text-sm leading-relaxed text-pretty text-muted">
                {risk.desc}
              </p>
            </div>
          </div>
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
