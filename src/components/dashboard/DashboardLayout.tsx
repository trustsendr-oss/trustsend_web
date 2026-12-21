import { useEffect, useRef, useState } from "react";
import { Link, Outlet, useLocation, useNavigate } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowDownToLine,
  ArrowLeftRight,
  ArrowRight,
  ArrowUpFromLine,
  Bell,
  ChevronDown,
  CreditCard,
  FlaskConical,
  Home,
  KeyRound,
  Loader2,
  LogOut,
  Menu,
  Repeat,
  Search,
  Settings,
  Store,
  ShieldCheck,
  TriangleAlert,
  Wallet,
  Webhook as WebhookIcon,
} from "lucide-react";
import { useTranslation } from "react-i18next";
import { LanguageFlag } from "../LanguageFlag";
import { languageCountryCode } from "../../lib/languages";
import { useLogout } from "../../hooks/useLogout";
import { useProfile } from "../../hooks/useProfile";
import { getStoredBusiness } from "../../lib/session";
import { NotificationBell } from "./NotificationBell";
import { BusinessSwitcher } from "./BusinessSwitcher";
import { usePermissions } from "../../hooks/useMe";
import type { DashboardPermission } from "../../types/auth";
import { BUSINESS_ORIGIN, isSandbox } from "../../lib/domains";
import "../../styles/geist.css";

/** `perm` : permission sans laquelle l'entrée est masquée (voir business_permissions.ts côté API). */
type NavItem = { key: string; icon: typeof Home; to?: string; perm?: DashboardPermission };

const navSections: { headingKey?: string; items: NavItem[] }[] = [
  {
    headingKey: "general",
    items: [
      { key: "overview", icon: Home, to: "/dashboard" },
      { key: "kyc", icon: ShieldCheck, to: "/dashboard/kyc", perm: "settings.manage" },
      { key: "transactions", icon: ArrowLeftRight, to: "/dashboard/transactions", perm: "finance.read" },
      { key: "merchantPayments", icon: Store, to: "/dashboard/merchant-payments", perm: "finance.read" },
      { key: "notifications", icon: Bell, to: "/dashboard/notifications" },
      { key: "accountSettings", icon: Settings, to: "/dashboard/profile" },
    ],
  },
  {
    headingKey: "wallet",
    items: [
      { key: "balance", icon: Wallet, to: "/dashboard/wallet", perm: "finance.read" },
      { key: "deposit", icon: ArrowDownToLine, to: "/dashboard/deposit", perm: "money.move" },
      { key: "withdraw", icon: ArrowUpFromLine, to: "/dashboard/withdraw", perm: "money.move" },
      { key: "swap", icon: Repeat, to: "/dashboard/swap", perm: "money.move" },
      { key: "cards", icon: CreditCard, to: "/dashboard/cards", perm: "finance.read" },
    ],
  },
  {
    headingKey: "developers",
    items: [
      { key: "apiKeys", icon: KeyRound, to: "/dashboard/api-keys", perm: "developers.manage" },
      { key: "webhooks", icon: WebhookIcon, to: "/dashboard/webhooks", perm: "developers.manage" },
    ],
  },
];

// En sandbox, le compte est actif sans vérification : l'entrée KYC n'a rien à proposer.
const visibleNavSections = isSandbox
  ? navSections.map((section) => ({
      ...section,
      items: section.items.filter((item) => item.key !== "kyc"),
    }))
  : navSections;

const COLLAPSED_KEY = "dashboard.sidebarCollapsed";

type Lang = "fr" | "en" | "ln" | "sw";

const LANGUAGES: { code: Lang; label: string }[] = [
  { code: "fr", label: "Français" },
  { code: "en", label: "English" },
  { code: "ln", label: "Lingála" },
  { code: "sw", label: "Kiswahili" },
];

const iconButton =
  "flex h-10 w-10 items-center justify-center rounded-full text-[#5C5F6E] transition-colors hover:bg-[#EEEDFB] hover:text-[#1E1872]";

function readCollapsed() {
  try {
    return localStorage.getItem(COLLAPSED_KEY) === "1";
  } catch {
    return false;
  }
}

export function DashboardLayout() {
  const { t, i18n } = useTranslation();
  const business = getStoredBusiness();
  const navigate = useNavigate();
  const logout = useLogout();
  const location = useLocation();
  const profile = useProfile();
  const { me, can } = usePermissions();
  // Le PIN qui compte est celui de la personne connectée : celui de l'entreprise pour le
  // propriétaire, le PIN personnel Reemite pour un membre — et seulement s'il déplace de l'argent.
  const showPinBanner = !!me && !me.pin_set && can("money.move");
  const navForRole = visibleNavSections
    .map((section) => ({
      ...section,
      items: section.items.filter((item) => !item.perm || can(item.perm)),
    }))
    .filter((section) => section.items.length > 0);
  // L'hôte décide de l'API appelée ; la réponse de l'API dit dans quel environnement elle tourne.
  // S'ils divergent, l'utilisateur doit le savoir avant de faire quoi que ce soit.
  const environmentMismatch =
    !!profile.data?.environment && (profile.data.environment === "sandbox") !== isSandbox;
  const [langOpen, setLangOpen] = useState(false);
  const langRef = useRef<HTMLDivElement | null>(null);
  const [collapsed, setCollapsed] = useState(readCollapsed);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const searchRef = useRef<HTMLInputElement | null>(null);

  // « / » place le curseur dans la recherche, sauf quand on écrit déjà quelque part.
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "/" || e.metaKey || e.ctrlKey || e.altKey) return;
      const el = e.target as HTMLElement | null;
      if (el && (el.isContentEditable || /^(INPUT|TEXTAREA|SELECT)$/.test(el.tagName))) return;
      e.preventDefault();
      searchRef.current?.focus();
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, []);

  useEffect(() => {
    if (!langOpen) return;
    const onClick = (e: MouseEvent) => {
      if (langRef.current && !langRef.current.contains(e.target as Node)) {
        setLangOpen(false);
      }
    };
    document.addEventListener("mousedown", onClick);
    return () => document.removeEventListener("mousedown", onClick);
  }, [langOpen]);

  useEffect(() => {
    setDrawerOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    try {
      localStorage.setItem(COLLAPSED_KEY, collapsed ? "1" : "0");
    } catch {
      /* stockage indisponible */
    }
  }, [collapsed]);

  const toggleMenu = () => {
    if (window.matchMedia("(min-width: 64rem)").matches) {
      setCollapsed((c) => !c);
    } else {
      setDrawerOpen((o) => !o);
    }
  };

  const currentLang: Lang = (LANGUAGES.find((l) => i18n.language.startsWith(l.code))?.code ?? "fr");

  const switchLang = (lng: Lang) => {
    i18n.changeLanguage(lng);
    setLangOpen(false);
  };

  const handleLogout = () => {
    logout.mutate(undefined, { onSettled: () => navigate("/login") });
  };

  const renderNav = (rail: boolean) => (
    <>
      <nav className="flex-1 overflow-y-auto px-3 pb-4 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
        {navForRole.map((section, i) => (
          <div key={i} className={i > 0 ? "mt-5" : undefined}>
            {section.headingKey &&
              (rail ? (
                i > 0 && <div className="mx-auto mb-3 h-px w-6 bg-black/10" aria-hidden="true" />
              ) : (
                <p className="mb-1.5 px-3 pt-1 text-[11px] font-bold uppercase tracking-[0.08em] text-[#9A9CA8]">
                  {t(`dashboard.nav.${section.headingKey}`)}
                </p>
              ))}
            <div className="flex flex-col gap-0.5">
              {section.items.map((item) => {
                const active = item.to === location.pathname;
                const label = t(`dashboard.nav.${item.key}`);
                const className = `group flex h-11 items-center gap-3.5 rounded-lg text-[14px] leading-none transition-colors duration-150 ${
                  rail ? "mx-auto w-11 justify-center" : "px-3"
                } ${
                  active
                    ? "bg-[#EEEDFB] font-semibold text-[#1E1872]"
                    : "font-medium text-[#5C5F6E] hover:bg-[#0F1222]/[0.04] hover:text-[#0F1222]"
                }`;
                const content = (
                  <>
                    <item.icon
                      size={20}
                      strokeWidth={active ? 2 : 1.75}
                      aria-hidden="true"
                      className={`shrink-0 transition-colors ${active ? "text-[#1E1872]" : "text-[#9A9CA8] group-hover:text-[#0F1222]"}`}
                    />
                    {rail ? <span className="sr-only">{label}</span> : <span className="truncate">{label}</span>}
                  </>
                );
                return item.to ? (
                  <Link
                    key={item.key}
                    to={item.to}
                    title={rail ? label : undefined}
                    aria-current={active ? "page" : undefined}
                    className={className}
                  >
                    {content}
                  </Link>
                ) : (
                  <a key={item.key} href="#" title={rail ? label : undefined} className={className}>
                    {content}
                  </a>
                );
              })}
            </div>
          </div>
        ))}
      </nav>

      <div className="border-t border-[#0F1222]/[0.07] px-3 pt-3 pb-4">
        <button
          onClick={handleLogout}
          disabled={logout.isPending}
          aria-busy={logout.isPending || undefined}
          title={rail ? t("dashboard.logout") : undefined}
          className={`group flex h-11 items-center gap-3.5 rounded-lg text-[14px] font-medium leading-none text-[#5C5F6E] transition-colors duration-150 hover:bg-red-50 hover:text-red-600 disabled:opacity-60 ${
            rail ? "mx-auto w-11 justify-center" : "w-full px-3"
          }`}
        >
          {logout.isPending ? (
            <Loader2 size={20} className="shrink-0 animate-spin" aria-hidden="true" />
          ) : (
            <LogOut size={20} strokeWidth={1.75} className="shrink-0 text-[#9A9CA8] transition-colors group-hover:text-red-600" aria-hidden="true" />
          )}
          <span className={rail ? "sr-only" : "truncate"}>
            {logout.isPending ? t("dashboard.loggingOut") : t("dashboard.logout")}
          </span>
        </button>
      </div>
    </>
  );

  return (
    <div className="dashboard-theme font-jakarta flex h-screen flex-col bg-[#F3F3F6] text-[#0F1222]">
      {/* ---------- Header pleine largeur ---------- */}
      <header className="flex h-[72px] shrink-0 items-center gap-3 pe-3 sm:gap-4 sm:pe-4">
        <div className="flex shrink-0 items-center gap-1 ps-2 lg:w-64">
          <button
            onClick={toggleMenu}
            aria-label={t("dashboard.menu")}
            aria-expanded={drawerOpen || !collapsed}
            className={iconButton}
          >
            <Menu size={20} strokeWidth={1.75} />
          </button>
          <Link to="/dashboard" className="flex h-12 items-center overflow-hidden rounded-lg">
            <img src="/assets/icons/logo.png" alt="Reemite" className="h-9! w-auto max-w-none! object-contain sm:h-10!" />
          </Link>
        </div>

        <div className="group/search relative hidden max-w-2xl flex-1 lg:block">
          <Search
            size={18}
            strokeWidth={1.75}
            aria-hidden="true"
            className="pointer-events-none absolute start-4 top-1/2 -translate-y-1/2 text-[#9A9CA8] transition-colors group-focus-within/search:text-[#1E1872]"
          />
          <input
            ref={searchRef}
            type="search"
            placeholder={t("dashboard.searchPlaceholder")}
            className="h-11 w-full rounded-full border border-[#0F1222]/[0.07] bg-white ps-11 pe-12 text-sm font-medium text-[#0F1222] outline-none transition-[border-color,box-shadow] placeholder:font-normal placeholder:text-[#9A9CA8] hover:border-[#0F1222]/[0.14] focus:border-[#1E1872]/40 focus:shadow-[0_0_0_4px_rgba(30,24,114,0.08)]"
          />
          <kbd
            aria-hidden="true"
            className="pointer-events-none absolute end-3 top-1/2 hidden h-6 min-w-6 -translate-y-1/2 items-center justify-center rounded-md border border-[#0F1222]/[0.08] bg-[#F3F3F6] px-1.5 font-sans text-xs font-semibold text-[#9A9CA8] group-focus-within/search:hidden md:flex"
          >
            /
          </kbd>
        </div>

        <div className="ms-auto flex items-center gap-1 sm:gap-1.5">
          <span
            className={`me-1 hidden h-8 items-center gap-2 rounded-full px-3 text-[13px] font-semibold md:inline-flex ${
              isSandbox ? "bg-amber-100 text-amber-800" : "bg-[#EEEDFB] text-[#1E1872]"
            }`}
          >
            <span className="relative flex h-2 w-2">
              {!isSandbox && (
                <span className="absolute inset-0 animate-ping rounded-full bg-[#4FB83A] opacity-50 motion-reduce:hidden" />
              )}
              <span className={`relative h-2 w-2 rounded-full ${isSandbox ? "bg-amber-500" : "bg-[#4FB83A]"}`} />
            </span>
            {isSandbox ? t("dashboard.sandboxMode") : t("dashboard.liveMode")}
          </span>
          <NotificationBell />

          <div className="relative" ref={langRef}>
            <button
              onClick={() => setLangOpen((o) => !o)}
              aria-expanded={langOpen}
              aria-haspopup="menu"
              className="flex h-10 items-center gap-1.5 whitespace-nowrap rounded-full px-2.5 text-[13px] font-semibold text-[#5C5F6E] transition-colors hover:bg-[#EEEDFB] hover:text-[#1E1872]"
            >
              <LanguageFlag language={currentLang} />
              <span className="hidden sm:inline">{languageCountryCode(currentLang)}</span>
              <ChevronDown size={14} className={`opacity-60 transition-transform ${langOpen ? "rotate-180" : ""}`} />
            </button>
            <AnimatePresence>
              {langOpen && (
                <motion.div
                  role="menu"
                  initial={{ opacity: 0, y: -6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -6 }}
                  transition={{ duration: 0.15 }}
                  className="absolute end-0 top-full z-40 mt-2 min-w-40 overflow-hidden rounded-2xl border border-[#0F1222]/[0.07] bg-white p-1.5 shadow-[0_12px_32px_rgba(15,18,34,0.12)]"
                >
                  {LANGUAGES.map((lang) => {
                    const selected = currentLang === lang.code;
                    return (
                      <button
                        key={lang.code}
                        role="menuitemradio"
                        aria-checked={selected}
                        onClick={() => switchLang(lang.code)}
                        className={`flex w-full items-center gap-2.5 rounded-xl px-3 py-2.5 text-start text-sm transition-colors ${
                          selected
                            ? "bg-[#EEEDFB] font-semibold text-[#1E1872]"
                            : "font-medium text-[#0F1222] hover:bg-[#F3F3F6]"
                        }`}
                      >
                        <LanguageFlag language={lang.code} /> {lang.label}
                      </button>
                    );
                  })}
                </motion.div>
              )}
            </AnimatePresence>
          </div>
          <BusinessSwitcher />

          {/* <Link
            to="/dashboard/profile"
            aria-label={t("dashboard.account")}
            className="ms-1 hidden h-10 w-10 items-center justify-center rounded-full bg-[#1E1872] text-white ring-2 sm:flex ring-white transition-transform hover:scale-105 active:scale-95"
          >
            <CircleUserRound size={20} strokeWidth={1.75} />
          </Link> */}
        </div>
      </header>

      <div className="flex min-h-0 flex-1">
        <aside
          className={`hidden shrink-0 flex-col pt-2 transition-[width] duration-200 lg:flex ${
            collapsed ? "w-[72px]" : "w-64"
          }`}
        >
          {renderNav(collapsed)}
        </aside>

        {/* ---------- Tiroir mobile ---------- */}
        <AnimatePresence>
          {drawerOpen && (
            <>
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.15 }}
                onClick={() => setDrawerOpen(false)}
                className="fixed inset-0 z-30 bg-[#0F1222]/40 backdrop-blur-[2px] lg:hidden"
              />
              <motion.aside
                initial={{ x: "-100%" }}
                animate={{ x: 0 }}
                exit={{ x: "-100%" }}
                transition={{ duration: 0.2, ease: "easeOut" }}
                className="fixed inset-y-0 start-0 z-40 flex w-72 max-w-[85vw] flex-col bg-[#F3F3F6] pt-4 shadow-[0_12px_32px_rgba(15,18,34,0.16)] lg:hidden"
              >
                {renderNav(false)}
              </motion.aside>
            </>
          )}
        </AnimatePresence>

        {/* ---------- Contenu : carte blanche arrondie ---------- */}
        <main className="min-w-0 flex-1 overflow-y-auto bg-white px-5 py-6 sm:me-4 sm:mb-4 sm:rounded-[28px] sm:border sm:border-[#0F1222]/[0.06] lg:px-8 lg:py-8">
          {environmentMismatch && (
            <div
              role="alert"
              className="mb-6 flex items-center gap-2.5 rounded-2xl border border-red-200 bg-red-50 px-4 py-3.5 text-sm font-semibold text-red-700"
            >
              <TriangleAlert size={15} className="shrink-0" />
              {t("dashboard.environmentMismatch")}
            </div>
          )}
          {isSandbox && (
            <a
              href={`${BUSINESS_ORIGIN}/signup`}
              className="group mb-6 flex flex-wrap items-center gap-x-2.5 gap-y-1 rounded-2xl border border-amber-200 bg-amber-50 px-4 py-3.5 text-sm transition-colors hover:border-amber-300"
            >
              <FlaskConical size={15} className="shrink-0 text-amber-600" />
              <span className="font-semibold text-[#0F1222]">{t("dashboard.sandboxBanner.title")}</span>
              <span className="text-muted">{t("dashboard.sandboxBanner.desc")}</span>
              <span className="ms-auto flex shrink-0 items-center gap-1 text-xs font-semibold text-amber-700">
                {t("dashboard.sandboxBanner.cta")}
                <ArrowRight size={13} className="transition-transform duration-200 group-hover:translate-x-0.5 rtl:rotate-180" />
              </span>
            </a>
          )}
          {showPinBanner && (
            <Link
              to="/dashboard/profile"
              className="group mb-6 flex flex-wrap items-center gap-x-2.5 gap-y-1 rounded-2xl bg-[#EEEDFB] px-4 py-3.5 text-sm transition-colors hover:bg-[#e5e3f8]"
            >
              <KeyRound size={15} className="shrink-0 text-[#1E1872]" />
              <span className="font-semibold text-[#1E1872]">{t("dashboard.pinBanner.title")}</span>
              <span className="text-muted">
                {me?.kind === "member" ? t("dashboard.pinBanner.memberDesc") : t("dashboard.pinBanner.desc")}
              </span>
              <span className="ms-auto flex shrink-0 items-center gap-1 text-xs font-bold text-[#1E1872]">
                {t("dashboard.pinBanner.cta")}
                <ArrowRight size={13} className="transition-transform duration-200 group-hover:translate-x-0.5 rtl:rotate-180" />
              </span>
            </Link>
          )}
          <Outlet context={{ business }} />
        </main>
      </div>
    </div>
  );
}
