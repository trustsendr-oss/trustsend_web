import { ArrowRight, Mail, MessageCircle, Phone } from "lucide-react";
import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { useContent } from "../../hooks/useContent";
import { languageForLocale } from "../../lib/languages";
import { AuthLink } from "../AuthLink";
import { FOOTER_DISCLOSURE } from "../../data/footerDisclosure";
import { Reveal } from "../Reveal";
import { SmartLink } from "./SmartLink";
import { PLAY_STORE_URL } from "./HomeHero";

export function HomeCta() {
  const { homeV2 } = useContent();
  return (
    <section id="contact" className="px-2 pt-2 sm:px-4 sm:pt-4">
      <Reveal className="hv2-panel mx-auto flex max-w-[88rem] flex-wrap items-center justify-between gap-8 rounded-[2rem] bg-[url(/assets/home-v2/bg-3.jpg)] bg-center px-6 py-14 md:px-10 lg:min-h-[14.625rem] lg:ps-16 lg:pe-[6.3rem]">
        <h2 className="hv2-display text-[clamp(2.75rem,1.4rem+4.4vw,5.75rem)] font-medium">{homeV2.cta.title}</h2>
        <AuthLink to="/signup" className="hv2-btn hv2-btn-light w-[13.6875rem] !justify-between !px-[1.375rem]">
          {homeV2.cta.button} <ArrowRight size={24} aria-hidden="true" />
        </AuthLink>
      </Reveal>
    </section>
  );
}

const CONTACTS = [
  { icon: MessageCircle, label: "+256 795 533 410", href: "https://wa.me/256795533410" },
  { icon: Phone, label: "+243 972 716 360", href: "tel:+243972716360" },
  { icon: Mail, label: "hey@reemite.com", href: "mailto:hey@reemite.com" },
];

export function HomeFooter() {
  const { t, i18n } = useTranslation();
  const { homeV2 } = useContent();
  const copy = homeV2.footer;
  const disclosure = FOOTER_DISCLOSURE[languageForLocale(i18n.language)];

  return (
    <footer className="mx-auto max-w-[90rem] px-5 pt-16 pb-8 md:px-10 lg:pt-[5.3125rem] xl:px-20">
      <div className="grid gap-14 xl:grid-cols-[minmax(0,20rem)_minmax(0,1fr)] xl:gap-16 2xl:grid-cols-[minmax(0,22.5rem)_minmax(0,1fr)] 2xl:gap-20">
        <div className="md:max-xl:grid md:max-xl:grid-cols-2 md:max-xl:gap-x-12">
          <div>
            <Link to="/" aria-label="Reemite">
              <img src="/assets/icons/logo.png" alt="Reemite" className="h-12 w-[160px] object-contain object-left" />
            </Link>
            <p className="mt-6 text-[0.9375rem] leading-[1.6] text-[var(--hv2-subtle)]">{copy.about}</p>
          </div>
          <div className="mt-7 md:max-xl:mt-0">
            <p className="mb-2.5 text-sm font-semibold">{copy.download}</p>
            <a
              href={PLAY_STORE_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex h-13 max-w-[22.5rem] items-center justify-between rounded-full bg-white ps-5 pe-1.5 text-[0.9375rem] shadow-[0_0_0_1px_rgb(1_2_5/0.06)]"
            >
              Google Play
              <span className="grid size-10 place-items-center rounded-full bg-[var(--hv2-ink)] text-white transition-colors group-hover:bg-[var(--hv2-lime)] group-hover:text-[var(--hv2-ink)]">
                <ArrowRight size={18} aria-hidden="true" />
              </span>
            </a>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-x-8 gap-y-10 sm:grid-cols-3 xl:grid-cols-[minmax(0,1fr)_minmax(0,1.15fr)_minmax(0,1fr)_minmax(0,1.6fr)] xl:gap-x-6">
          {copy.columns.map((col) => (
            <nav key={col.title} aria-label={col.title}>
              <h2 className="text-lg font-semibold">{col.title}</h2>
              <ul className="mt-6 space-y-3.5">
                {col.links.map((link) => (
                  <li key={link.label}>
                    <SmartLink href={link.href} className="text-[var(--hv2-subtle)] transition-colors hover:text-[var(--hv2-ink)]">
                      {link.label}
                    </SmartLink>
                  </li>
                ))}
              </ul>
            </nav>
          ))}
          <div className="col-span-2 sm:col-span-3 xl:col-span-1">
            <h2 className="text-lg font-semibold">{copy.contactTitle}</h2>
            <ul className="mt-6 flex flex-col gap-3.5 sm:max-xl:flex-row sm:max-xl:flex-wrap sm:max-xl:gap-x-10">
              {CONTACTS.map(({ icon: Icon, label, href }) => (
                <li key={label} className="flex gap-3">
                  <span className="grid size-6 shrink-0 place-items-center">
                    <Icon size={15} aria-hidden="true" />
                  </span>
                  <a href={href} className="whitespace-nowrap text-[var(--hv2-subtle)] transition-colors hover:text-[var(--hv2-ink)]">
                    {label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      <div className="mt-14 space-y-2 border-t border-[var(--hv2-emphasis)] pt-6 text-xs leading-relaxed text-[var(--hv2-subtle)]">
        <p>{disclosure.services}</p>
        <p>{disclosure.cards}</p>
      </div>
      <div className="mt-6 flex flex-wrap items-center justify-between gap-x-6 gap-y-3 text-sm text-[var(--hv2-subtle)]">
        <p>
          © 2026 Reemite. {t("footer.rights")}
        </p>
        <p>{t("footer.legal")}</p>
      </div>
    </footer>
  );
}
