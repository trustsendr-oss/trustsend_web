import { useEffect, useRef, useState } from "react";
import { Link, useHref, useLocation } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { ArrowRight, ChevronDown, Menu, UserRound, X } from "lucide-react";
import { useContent } from "../../hooks/useContent";
import { AuthLink } from "../AuthLink";
import { LanguageFlag } from "../LanguageFlag";
import { languageCountryCode, languageForLocale, type Language } from "../../lib/languages";
import { rememberLanguage } from "../../i18n";
import { languageFromPath, localizedPath } from "../../lib/languageRoutes";
import { PRERENDER_ROUTES } from "../../seo";
import { SmartLink } from "./SmartLink";

const LANGUAGES: { language: Language; label: string }[] = [
  { language: "fr", label: "Français" },
  { language: "en", label: "English" },
  { language: "ln", label: "Lingála" },
  { language: "sw", label: "Kiswahili" },
];

export function HomeHeader() {
  const { i18n } = useTranslation();
  const { navLinks, navMegaMenus, homeV2 } = useContent();
  const copy = homeV2.header;
  const currentLanguage = languageForLocale(i18n.language);
  const [openMenu, setOpenMenu] = useState<string | null>(null);
  const [langOpen, setLangOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileSection, setMobileSection] = useState<string | null>(null);
  const closeTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const langRef = useRef<HTMLDivElement>(null);
  const location = useLocation();
  const urlLanguage = languageFromPath(useHref("/"));

  // Français et anglais ont chacun leur URL (/ ↔ /en) ; lingala et swahili se traduisent sur place
  const switchLang = (lng: Language) => {
    setLangOpen(false);
    setMobileOpen(false);
    const target = lng === "en" ? "en" : "fr";
    if (target !== urlLanguage && PRERENDER_ROUTES.includes(location.pathname)) {
      rememberLanguage(lng);
      window.location.assign(localizedPath(location.pathname, target) + location.search + location.hash);
      return;
    }
    void i18n.changeLanguage(lng);
  };

  useEffect(() => {
    if (!langOpen) return;
    const onClick = (e: MouseEvent) => {
      if (langRef.current && !langRef.current.contains(e.target as Node)) setLangOpen(false);
    };
    document.addEventListener("mousedown", onClick);
    return () => document.removeEventListener("mousedown", onClick);
  }, [langOpen]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      setOpenMenu(null);
      setLangOpen(false);
      setMobileOpen(false);
    };
    window.addEventListener("keydown", onKey);
    document.body.style.overflow = mobileOpen ? "hidden" : "";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  const open = (label: string) => {
    if (closeTimer.current) clearTimeout(closeTimer.current);
    setOpenMenu(label);
  };
  const scheduleClose = () => {
    if (closeTimer.current) clearTimeout(closeTimer.current);
    closeTimer.current = setTimeout(() => setOpenMenu(null), 150);
  };

  const menuItems = (label: string) =>
    (navMegaMenus[label]?.columns ?? []).flatMap((col) => col.items).filter((item) => item.href);

  return (
    <>
      <header className="relative z-40 mx-auto flex max-w-[90rem] items-center gap-6 px-5 py-6 md:px-10 xl:px-20 xl:py-[1.875rem]">
        <Link to="/" aria-label="Reemite" className="shrink-0">
          <img src="/assets/icons/logo.png" alt="Reemite" className="h-10 w-[130px] object-contain object-left" />
        </Link>

        <nav className="ms-10 hidden items-center gap-7 xl:flex" aria-label="Main navigation">
          {navLinks.map((link) => {
            const items = menuItems(link.label);
            if (items.length === 0) {
              return (
                <SmartLink key={link.label} href={link.href} className="py-2 text-base font-medium tracking-[-0.02em] hover:text-[var(--hv2-subtle)]">
                  {link.label}
                </SmartLink>
              );
            }
            const expanded = openMenu === link.label;
            return (
              <div key={link.label} className="relative" onMouseEnter={() => open(link.label)} onMouseLeave={scheduleClose}>
                <button
                  type="button"
                  className="hv2-nav-trigger flex cursor-pointer items-center gap-3 py-2 text-base font-medium tracking-[-0.02em] whitespace-nowrap"
                  aria-expanded={expanded}
                  onClick={() => (expanded ? setOpenMenu(null) : open(link.label))}
                  onFocus={() => open(link.label)}
                >
                  {link.label}
                  <ChevronDown size={18} className="hv2-chevron" aria-hidden="true" />
                </button>
                {expanded && (
                  <div className={`hv2-mega ${items.length > 3 ? "hv2-mega-wide" : ""}`}>
                    <div className={`grid gap-1 ${items.length > 3 ? "grid-cols-2" : ""}`}>
                      {items.map((item, i) => (
                        <SmartLink
                          key={item.label}
                          href={item.href!}
                          className="hv2-mega-item"
                          style={{ "--i": i } as React.CSSProperties}
                          onClick={() => setOpenMenu(null)}
                        >
                          <span className="hv2-mega-icon">
                            {item.icon ? <img src={item.icon} alt="" className="size-5" /> : <ArrowRight size={18} />}
                          </span>
                          <span className="min-w-0 grow">
                            <span className="block font-semibold tracking-[-0.02em]">{item.label}</span>
                            <span className="mt-0.5 line-clamp-2 block text-sm text-[var(--hv2-subtle)]">{item.desc}</span>
                          </span>
                          <ArrowRight size={18} className="hv2-mega-arrow shrink-0" aria-hidden="true" />
                        </SmartLink>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </nav>

        <div className="ms-auto flex items-center gap-2.5">
          <div className="relative" ref={langRef}>
            <button
              type="button"
              onClick={() => setLangOpen((o) => !o)}
              aria-expanded={langOpen}
              aria-haspopup="menu"
              aria-label={copy.language}
              className="flex h-[2.8125rem] items-center gap-2 rounded-full px-3 text-sm font-semibold transition-colors hover:bg-white"
            >
              <LanguageFlag language={currentLanguage} />
              {languageCountryCode(currentLanguage)}
              <ChevronDown size={14} className={`opacity-60 transition-transform ${langOpen ? "rotate-180" : ""}`} aria-hidden="true" />
            </button>
            {langOpen && (
              <div role="menu" className="hv2-mega !left-auto right-0 !w-48">
                {LANGUAGES.map(({ language, label }, i) => (
                  <button
                    key={language}
                    type="button"
                    role="menuitem"
                    onClick={() => switchLang(language)}
                    className={`hv2-mega-item w-full !py-2.5 text-start text-sm font-semibold ${currentLanguage === language ? "bg-[var(--hv2-muted)]" : ""}`}
                    style={{ "--i": i } as React.CSSProperties}
                  >
                    <LanguageFlag language={language} /> {label}
                  </button>
                ))}
              </div>
            )}
          </div>

          <AuthLink to="/signup" className="hv2-btn hv2-btn-sm hv2-btn-outline hidden !h-[2.8125rem] !px-7 sm:inline-flex">
            {copy.signup}
          </AuthLink>
          <AuthLink to="/login" className="hv2-btn hv2-btn-dark hv2-btn-circle">
            <UserRound size={22} aria-hidden="true" />
            <span className="sr-only">{copy.login}</span>
          </AuthLink>
          <button
            type="button"
            className="hv2-btn hv2-btn-outline hv2-btn-circle xl:hidden"
            onClick={() => setMobileOpen(true)}
            aria-label={copy.openMenu}
            aria-expanded={mobileOpen}
          >
            <Menu size={22} aria-hidden="true" />
          </button>
        </div>
      </header>

      {/* ---------- Menu mobile ---------- */}
      {mobileOpen && (
        <div className="fixed inset-0 z-50 xl:hidden" role="dialog" aria-modal="true">
          <button type="button" className="absolute inset-0 bg-black/40" aria-label={copy.closeMenu} onClick={() => setMobileOpen(false)} />
          <div className="absolute inset-y-0 right-0 flex w-full max-w-sm flex-col overflow-y-auto bg-white px-6 pt-6 pb-8">
            <div className="flex items-center">
              <img src="/assets/icons/logo.png" alt="Reemite" className="h-9 w-[120px] object-contain object-left" />
              <button type="button" className="hv2-btn hv2-btn-outline hv2-btn-circle ms-auto" onClick={() => setMobileOpen(false)} aria-label={copy.closeMenu}>
                <X size={20} aria-hidden="true" />
              </button>
            </div>
            <ul className="mt-6">
              {navLinks.map((link) => {
                const items = menuItems(link.label);
                const expanded = mobileSection === link.label;
                return (
                  <li key={link.label} className="border-b border-[#e6e6e6]">
                    {items.length === 0 ? (
                      <SmartLink href={link.href} className="block py-4 text-lg font-medium" onClick={() => setMobileOpen(false)}>
                        {link.label}
                      </SmartLink>
                    ) : (
                      <>
                        <button
                          type="button"
                          className="flex w-full items-center justify-between py-4 text-lg font-medium"
                          aria-expanded={expanded}
                          onClick={() => setMobileSection(expanded ? null : link.label)}
                        >
                          {link.label}
                          <ChevronDown size={20} className={`transition-transform ${expanded ? "rotate-180" : ""}`} aria-hidden="true" />
                        </button>
                        {expanded && (
                          <ul className="pb-3">
                            {items.map((item) => (
                              <li key={item.label}>
                                <SmartLink href={item.href!} className="flex items-center gap-3 py-2 text-[var(--hv2-subtle)] hover:text-[var(--hv2-ink)]" onClick={() => setMobileOpen(false)}>
                                  <span className="size-1.5 rounded-full bg-[var(--hv2-lime-darker)]" aria-hidden="true" />
                                  {item.label}
                                </SmartLink>
                              </li>
                            ))}
                          </ul>
                        )}
                      </>
                    )}
                  </li>
                );
              })}
            </ul>
            <div className="mt-6 grid grid-cols-2 gap-2">
              {LANGUAGES.map(({ language, label }) => (
                <button
                  key={language}
                  type="button"
                  onClick={() => switchLang(language)}
                  aria-pressed={currentLanguage === language}
                  className={`flex min-h-11 items-center justify-center gap-2 rounded-full border text-sm font-semibold ${
                    currentLanguage === language ? "border-[var(--hv2-ink)]" : "border-[#e6e6e6]"
                  }`}
                >
                  <LanguageFlag language={language} /> {label}
                </button>
              ))}
            </div>
            <AuthLink to="/signup" className="hv2-btn hv2-btn-dark mt-8 w-full shrink-0" onClick={() => setMobileOpen(false)}>
              {copy.signup}
            </AuthLink>
            <AuthLink to="/login" className="hv2-btn hv2-btn-outline mt-3 w-full shrink-0" onClick={() => setMobileOpen(false)}>
              {copy.login}
            </AuthLink>
          </div>
        </div>
      )}
    </>
  );
}
