import { Link, useNavigate } from "react-router-dom";
import {
  AlertCircle,
  AlertTriangle,
  ArrowDownToLine,
  ArrowRight,
  ArrowUpFromLine,
  Building2,
  Check,
  CheckCircle2,
  ChevronDown,
  ChevronRight,
  Circle,
  Clock3,
  Eye,
  EyeOff,
  CreditCard,
  FileText,
  Home,
  IdCard,
  Loader2,
  Plus,
  ScanFace,
  ShieldAlert,
  ShieldCheck,
  XCircle,
  Bell,
  KeyRound,
  Settings,
  Webhook,
} from "lucide-react";
import { useEffect, useState, type ReactNode } from "react";
import { useTranslation } from "react-i18next";
import { useOverview } from "../../hooks/useOverview";
import { useWallets } from "../../hooks/useWallets";
import { useTransactions } from "../../hooks/useTransactions";
import { useKycStatus } from "../../hooks/useKyc";
import { isSandbox } from "../../lib/domains";
import { ButtonSpinner, LoadingSpinner } from "../../components/LoadingSpinner";
import { planErrorMessage, useActivePlan, usePlans, useSubscribePlan } from "../../hooks/usePlans";
import { getStoredBusiness } from "../../lib/session";
import { formatMinorUnits } from "../../lib/format";
import { TransactionRow } from "../../components/dashboard/TransactionRow";
import { TransactionDetails } from "../../components/dashboard/TransactionDetails";
import { useOperators } from "../../hooks/usePaymentMethods";
import { metaString } from "../../lib/transactions";
import { PinModal } from "../../components/dashboard/PinModal";
import { HomeActionIcon, type HomeActionIconName } from "../../components/dashboard/HomeActionIcon";
import { usePermissions } from "../../hooks/useMe";
import type { KycStatusData, OverviewBucket, Plan, Transaction, Wallet } from "../../types/dashboard";

const KYC_TONE = {
  not_started: {
    icon: ShieldAlert,
    iconColor: "text-brand",
    cta: "bg-brand text-white hover:bg-brand/90",
  },
  pending: {
    icon: Clock3,
    iconColor: "text-amber-600",
    cta: "border border-black/10 text-ink hover:bg-surface",
  },
  rejected: {
    icon: XCircle,
    iconColor: "text-red-600",
    cta: "bg-red-600 text-white hover:bg-red-700",
  },
} as const;

const card = "rounded-xl border border-black/[0.08] bg-white";
const sectionTitle = "text-sm font-semibold text-ink";
const label = "text-xs font-medium text-muted";


function documentIcon(doc: string) {
  if (doc === "selfie") return ScanFace;
  if (doc === "proof_of_address") return Home;
  if (doc === "business_registration_certificate" || doc === "tax_identification_certificate") return Building2;
  if (
    doc.startsWith("id_card") ||
    doc === "passport" ||
    doc.startsWith("driver_license") ||
    doc.startsWith("representative_id")
  ) {
    return IdCard;
  }
  return FileText;
}

function greetingDate(locale: string) {
  return new Date().toLocaleDateString(locale.startsWith("en") ? "en-US" : "fr-FR", {
    weekday: "long",
    day: "numeric",
    month: "short",
  });
}

function Greeting({ actions }: { actions?: ReactNode }) {
  const { t, i18n } = useTranslation();
  const business = getStoredBusiness();
  return (
    <div className="flex flex-wrap items-end justify-between gap-x-6 gap-y-4">
      <div className="min-w-0">
        <h1 className="text-balance text-2xl font-semibold tracking-[-0.02em] text-ink">
          {business?.name
            ? t("dashboard.overview.greeting", { name: business.name })
            : t("dashboard.overview.greetingNoName")}
        </h1>
        <p className="mt-1 text-sm text-muted first-letter:uppercase">{greetingDate(i18n.language)}</p>
      </div>
      {actions}
    </div>
  );
}

/** Vue affichée tant que le business n'a pas terminé son KYC (accès aux
 * routes financières bloqué côté API tant que le KYC n'est pas approuvé). */
function KycOnboardingView({ kyc }: { kyc: KycStatusData }) {
  const { t } = useTranslation();
  const status = kyc.status;
  const tone =
    status === "pending" ? KYC_TONE.pending : status === "rejected" ? KYC_TONE.rejected : KYC_TONE.not_started;
  const submitted = status !== "not_started";
  const reviewed = status === "approved" || status === "rejected";
  const { can } = usePermissions();

  const steps = [
    { key: "accountCreated", done: true },
    { key: "kycSubmitted", done: submitted },
    { key: "kycReviewed", done: reviewed, failed: status === "rejected" },
  ];
  const completedSteps = steps.filter((s) => s.done || s.failed).length;
  const documents = "documents" in kyc ? kyc.documents : [];

  return (
    <div className="mx-auto max-w-4xl">
      <Greeting />

      <div className={`mt-6 p-6 lg:p-7 ${card}`}>
        <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
          <div className="flex items-start gap-4">
            <tone.icon size={20} strokeWidth={1.75} className={`mt-0.5 shrink-0 ${tone.iconColor}`} />
            <div className="min-w-0">
              <h2 className={sectionTitle}>{t(`dashboard.overview.kycOnboarding.${status}Title`)}</h2>
              <p className="mt-1 max-w-md text-sm text-muted">
                {status === "rejected" && "decision_reason" in kyc && kyc.decision_reason
                  ? kyc.decision_reason
                  : t(`dashboard.overview.kycOnboarding.${status}Desc`)}
              </p>
            </div>
          </div>
          {can("settings.manage") && (
            <Link
              to="/dashboard/kyc"
              className={`inline-flex h-9 shrink-0 items-center gap-1.5 self-start rounded-md px-4 text-sm font-medium transition-colors ${tone.cta}`}
            >
              {t(`dashboard.overview.kycOnboarding.${status}Cta`)}
              <ArrowRight size={14} className="rtl:rotate-180" />
            </Link>
          )}
        </div>

        {/* Progression */}
        <div className="mt-6 border-t border-black/[0.06] pt-5">
          <div className="flex items-center justify-between gap-4">
            <p className={label}>
              {t("dashboard.overview.kycOnboarding.stepsTitle")}
            </p>
            <p className="text-xs tabular-nums text-muted">
              {completedSteps}/{steps.length}
            </p>
          </div>
          <div className="mt-2.5 h-1 w-full overflow-hidden rounded-full bg-black/[0.06]">
            <div
              className={`h-full rounded-full transition-all duration-300 ${
                status === "rejected" ? "bg-red-500" : "bg-accent"
              }`}
              style={{ width: `${(completedSteps / steps.length) * 100}%` }}
            />
          </div>

          <ul className="mt-4 space-y-2.5">
            {steps.map((step) => {
              const StepIcon = step.failed ? XCircle : step.done ? CheckCircle2 : Circle;
              return (
                <li key={step.key} className="flex items-center gap-2.5 text-sm">
                  <StepIcon
                    size={16}
                    className={`shrink-0 ${
                      step.failed ? "text-red-600" : step.done ? "text-accent" : "text-muted-2"
                    }`}
                  />
                  <span className={step.done || step.failed ? "font-medium text-ink" : "text-muted-2"}>
                    {t(`dashboard.overview.kycOnboarding.steps.${step.key}`)}
                  </span>
                </li>
              );
            })}
          </ul>
        </div>

        {documents.length > 0 && (
          <div className="mt-6 border-t border-black/[0.06] pt-5">
            <p className={label}>
              {t("dashboard.overview.kycOnboarding.documentsTitle")}
            </p>
            <ul className="mt-3 flex flex-wrap gap-2">
              {documents.map((doc) => {
                const DocIcon = documentIcon(doc);
                return (
                  <li
                    key={doc}
                    className="inline-flex items-center gap-2 rounded-md border border-black/[0.08] px-2.5 py-1 text-sm text-ink"
                  >
                    <DocIcon size={15} className="shrink-0 text-muted-2" />
                    {t(`dashboard.kyc.document.${doc}`, { defaultValue: doc })}
                  </li>
                );
              })}
            </ul>
          </div>
        )}
      </div>

      {/* Aperçu de l'étape suivante (souscription) — accessible même avant
          l'approbation KYC, pour montrer où mène le parcours. */}
      <div className="mt-6">
        <PlanPrompt />
      </div>
    </div>
  );
}

/** Rappel affiché sur l'Overview pour inciter à passer sur un plan payant.
 * Souscrire débite immédiatement le prix du plan depuis le wallet du
 * business — d'où la confirmation par PIN, comme pour un retrait. */
function PlanPrompt() {
  const { t, i18n } = useTranslation();
  const plans = usePlans();
  const activePlan = useActivePlan();
  const current = activePlan.data ?? null;
  const pastDue = current?.payment_status === "past_due";
  const subscribe = useSubscribePlan();
  const wallets = useWallets();
  const navigate = useNavigate();
  const { can } = usePermissions();
  const [expanded, setExpanded] = useState(false);
  const [selectedPlanId, setSelectedPlanId] = useState<number | null>(null);
  const [pinModalOpen, setPinModalOpen] = useState(false);

  useEffect(() => {
    if (subscribe.isSuccess) setPinModalOpen(false);
  }, [subscribe.isSuccess]);

  const openPinFor = (plan: Plan) => {
    // Wallet vide (ou absent / insuffisant dans la devise du plan) : inutile de
    // demander le PIN, on envoie directement vers la page de dépôt.
    if (wallets.data) {
      const wallet = wallets.data.find((w) => w.currency_code === plan.currency_code);
      if (!wallet || Number(wallet.balance) < Number(plan.price)) {
        navigate("/dashboard/deposit");
        return;
      }
    }
    setSelectedPlanId(plan.id);
    setPinModalOpen(true);
  };

  const confirmSubscribe = (pin: string) => {
    if (selectedPlanId === null) return;
    subscribe.mutate({ plan_id: selectedPlanId, pin });
  };

  const closePinModal = () => {
    setPinModalOpen(false);
    if (subscribe.isError) subscribe.reset();
  };

  // Évite d'afficher « plan gratuit » le temps de charger le plan actif.
  if (activePlan.isLoading) return null;

  return (
    <div>
      <button
        type="button"
        onClick={() => setExpanded((e) => !e)}
        aria-expanded={expanded}
        className={`flex w-full flex-wrap items-center gap-x-3 gap-y-1 rounded-[20px] border px-4 py-3.5 text-start text-sm transition-colors sm:px-5 ${focusRing} ${
          pastDue ? "border-amber-200 bg-amber-50 hover:bg-amber-100/70" : "border-[#0F1222]/[0.07] bg-white hover:bg-[#F7F7FA]"
        }`}
      >
        {pastDue ? (
          <AlertTriangle size={16} className="shrink-0 text-amber-600" />
        ) : current ? (
          <CheckCircle2 size={16} className="shrink-0 text-emerald-600" />
        ) : (
          <CreditCard size={16} className="shrink-0 text-muted-2" />
        )}
        {current ? (
          <>
            <span className="font-medium text-ink">
              {t("dashboard.overview.planGate.currentTitle", { name: current.name })}
            </span>
            <span className={pastDue ? "text-amber-700" : "text-muted"}>
              {pastDue
                ? t("dashboard.overview.planGate.pastDue")
                : current.next_maintenance_billing_at
                  ? t("dashboard.overview.planGate.nextBilling", {
                      date: new Date(current.next_maintenance_billing_at).toLocaleDateString(
                        i18n.language.startsWith("en") ? "en-US" : "fr-FR",
                        { day: "numeric", month: "long", year: "numeric" },
                      ),
                    })
                  : t("dashboard.overview.planGate.activeDesc")}
            </span>
          </>
        ) : (
          <>
            <span className="font-medium text-ink">{t("dashboard.overview.planGate.bannerTitle")}</span>
            <span className="text-muted">{t("dashboard.overview.planGate.bannerDesc")}</span>
          </>
        )}
        <span className="ms-auto flex shrink-0 items-center gap-1 text-sm font-medium text-ink">
          {expanded
            ? t("dashboard.overview.planGate.hide")
            : current
              ? t("dashboard.overview.planGate.changePlan")
              : t("dashboard.overview.planGate.viewPlans")}
          <ChevronDown
            size={14}
            className={`transition-transform duration-200 ${expanded ? "rotate-180" : ""}`}
          />
        </span>
      </button>

      {expanded && (
        <div className="mt-4">
          {plans.isLoading ? (
            <LoadingSpinner label={t("dashboard.loading")} />
          ) : plans.isError ? (
            <p className="flex items-center gap-1.5 text-sm text-red-600">
              <AlertCircle size={15} /> {t("dashboard.overview.planGate.plansError")}
            </p>
          ) : plans.data && plans.data.length > 0 ? (
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {plans.data.map((plan) => {
                const isSubscribingThis = subscribe.isPending && selectedPlanId === plan.id;
                const isCurrent = current?.id === plan.id;
                const grantedFeatures = Object.entries(plan.features)
                  .filter(([, granted]) => granted)
                  .map(([key]) => key);
                return (
                  <div
                    key={plan.id}
                    className={`flex h-full flex-col p-6 ${card} ${isCurrent ? "border-ink/40" : ""}`}
                  >
                    <div className="flex items-start justify-between gap-2">
                      <h3 className="text-base font-semibold text-ink">{plan.name}</h3>
                      {isCurrent && (
                        <span className="shrink-0 rounded-md bg-surface-2 px-2 py-0.5 text-xs font-medium text-muted-2">
                          {t("dashboard.overview.planGate.currentPlan")}
                        </span>
                      )}
                    </div>
                    {plan.description && (
                      <p className="mt-1 text-sm text-muted">{plan.description}</p>
                    )}

                    <div className="mt-5">
                      <p className="text-2xl font-semibold tabular-nums text-ink">
                        {formatMinorUnits(plan.price, plan.currency_code)}
                      </p>
                      <p className="mt-1 text-xs text-muted">
                        {t("dashboard.overview.planGate.thenMonthly", {
                          amount: formatMinorUnits(plan.maintenance_price, plan.currency_code),
                        })}
                      </p>
                    </div>

                    {grantedFeatures.length > 0 && (
                      <ul className="mt-5 flex-1 space-y-2.5">
                        {grantedFeatures.map((f) => (
                          <li key={f} className="flex items-start gap-2 text-sm text-muted-2">
                            <Check size={15} className="mt-0.5 shrink-0 text-ink" />
                            {t(`dashboard.overview.planGate.feature.${f}`, { defaultValue: f })}
                          </li>
                        ))}
                      </ul>
                    )}

                    <button
                      type="button"
                      onClick={() => openPinFor(plan)}
                      disabled={subscribe.isPending || isCurrent || !can("money.move")}
                      title={can("money.move") ? undefined : t("dashboard.team.needsMoney")}
                      aria-busy={isSubscribingThis || undefined}
                      className="mt-6 flex h-9 items-center justify-center gap-1.5 rounded-md bg-brand px-4 text-sm font-medium text-white transition-colors hover:bg-brand/90 disabled:cursor-not-allowed disabled:opacity-50"
                    >
                      {isSubscribingThis ? (
                        <ButtonSpinner label={t("dashboard.overview.planGate.subscribing")} size={16} />
                      ) : isCurrent ? (
                        t("dashboard.overview.planGate.currentPlan")
                      ) : (
                        t("dashboard.overview.planGate.subscribe")
                      )}
                    </button>
                  </div>
                );
              })}
            </div>
          ) : (
            <p className="text-sm text-muted">{t("dashboard.overview.planGate.noPlans")}</p>
          )}
        </div>
      )}

      <PinModal
        open={pinModalOpen}
        onClose={closePinModal}
        onConfirm={confirmSubscribe}
        loading={subscribe.isPending}
        error={subscribe.isError ? planErrorMessage(subscribe.error, t) : null}
      />
    </div>
  );
}

const BALANCE_HIDDEN_KEY = "reemite.balanceHidden";
const focusRing =
  "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-dark";
// Contour des surfaces de l'app mobile (surfaceShadow) : ombres transparentes plutôt qu'une bordure.
const box = "rounded-[20px] border border-[#0F1222]/[0.07] bg-white";
const sectionHeading = "text-[16px] font-bold tracking-[-0.01em] text-[#0F1222]";
const eyebrow = "text-[11px] font-bold uppercase tracking-[0.08em] text-[#9A9CA8]";
const linkPill = `inline-flex h-8 items-center gap-1 rounded-full px-3 text-[13px] font-bold text-[#1E1872] transition-colors hover:bg-[#EEEDFB] ${focusRing}`;

/** Échec de chargement : ce qui manque, et le moyen de réessayer. */
function LoadError({ message, onRetry, className = "" }: { message: string; onRetry: () => void; className?: string }) {
  const { t } = useTranslation();
  return (
    <p role="alert" className={`flex flex-wrap items-center gap-x-2 gap-y-1 text-sm text-red-600 ${className}`}>
      <AlertCircle size={15} className="shrink-0" />
      {message}
      <button
        type="button"
        onClick={onRetry}
        className={`rounded-sm font-medium text-ink underline underline-offset-2 hover:no-underline ${focusRing}`}
      >
        {t("dashboard.overview.retry")}
      </button>
    </p>
  );
}

/** Logo d'un portefeuille (drapeau ou logo de devise), quand l'API en fournit un. */
function WalletBadge({ wallet, size = "h-5 w-5" }: { wallet: Wallet; size?: string }) {
  const src = wallet.flag_url ?? wallet.logo_url ?? wallet.currency?.logo_url;
  const [failed, setFailed] = useState(false);
  // Sans logo, le code devise affiché à côté suffit : pas de pastille de remplacement.
  if (!src || failed) return null;
  return (
    <img src={src} alt="" onError={() => setFailed(true)} className={`shrink-0 rounded-full object-cover ${size}`} />
  );
}

/** Un flux (dépôts, retraits) : taux de réussite sur 30 jours, part réussie, échecs. */
function RateRow({
  label,
  icon: Icon,
  tone,
  bucket,
  rate,
}: {
  label: string;
  icon: typeof ArrowRight;
  tone: { chip: string; bar: string };
  bucket: OverviewBucket["deposits"];
  rate: number | null;
}) {
  const { t } = useTranslation();
  const empty = bucket.total === 0;
  const share = empty ? 0 : (bucket.completed / bucket.total) * 100;
  return (
    <div>
      <div className="flex items-center gap-3">
        <span className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full ${tone.chip}`}>
          <Icon size={16} strokeWidth={2.25} aria-hidden />
        </span>
        <p className="flex-1 text-sm font-semibold text-[#0F1222]">{label}</p>
        <p className={`text-2xl font-extrabold tracking-[-0.03em] tabular-nums ${empty ? "text-[#0F1222]/20" : "text-[#0F1222]"}`}>
          {empty ? "—" : (rate ?? "—")}
          {!empty && <span className="ms-0.5 text-sm font-medium text-muted">%</span>}
        </p>
      </div>
      <div className="mt-3 h-2 overflow-hidden rounded-full bg-[#F1F1F5]" aria-hidden>
        <div className={`h-full rounded-full ${tone.bar}`} style={{ width: `${share}%` }} />
      </div>
      <p className="mt-2 text-xs font-medium tabular-nums text-[#0F1222]/50">
        {empty ? (
          t("dashboard.overview.bento.noActivity")
        ) : (
          <>
            {t("dashboard.overview.bento.completedOutOf", { count: bucket.completed, total: bucket.total })}
            {bucket.failed > 0 && (
              <span className="text-red-600">
                {" · "}
                {t("dashboard.overview.bento.failedCount", { count: bucket.failed })}
              </span>
            )}
          </>
        )}
      </p>
    </div>
  );
}

/**
 * L'accueil dépend de ce que le rôle peut voir : les comptes (soldes, transactions) pour qui lit
 * les livres, des raccourcis vers ses outils pour les autres — un développeur ne voit pas l'argent.
 */
export function Overview() {
  const { t } = useTranslation();
  const { can, isLoading } = usePermissions();
  if (isLoading) return <LoadingSpinner label={t("dashboard.loading")} className="min-h-[50vh]" />;
  return can("finance.read") ? <FinanceOverview /> : <RoleHome />;
}

/** Accueil d'un rôle sans accès aux comptes : qui on est ici, et où aller. */
function RoleHome() {
  const { t } = useTranslation();
  const { can, me } = usePermissions();
  const shortcuts = [
    { to: "/dashboard/api-keys", icon: KeyRound, key: "apiKeys", show: can("developers.manage") },
    { to: "/dashboard/webhooks", icon: Webhook, key: "webhooks", show: can("developers.manage") },
    { to: "/dashboard/notifications", icon: Bell, key: "notifications", show: true },
    { to: "/dashboard/profile", icon: Settings, key: "settings", show: true },
  ].filter((s) => s.show);

  return (
    <div className="mx-auto max-w-5xl">
      <Greeting />
      {me && (
        <p className="mt-4 text-sm text-muted-2">
          {t("dashboard.roleHome.signedInAs", { role: t(`dashboard.team.roles.${me.role}`) })}
        </p>
      )}
      <div className="mt-8 grid gap-3 sm:grid-cols-2">
        {shortcuts.map((s) => (
          <Link
            key={s.key}
            to={s.to}
            className="group flex items-start gap-4 rounded-xl border border-black/[0.08] bg-white p-5 transition-colors hover:border-black/20 hover:bg-surface/40"
          >
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-brand-light text-brand">
              <s.icon size={18} aria-hidden />
            </span>
            <span className="min-w-0 flex-1">
              <span className="block text-sm font-medium text-ink">{t(`dashboard.roleHome.${s.key}.title`)}</span>
              <span className="mt-0.5 block text-sm text-muted-2">{t(`dashboard.roleHome.${s.key}.desc`)}</span>
            </span>
            <ArrowRight
              size={16}
              aria-hidden
              className="mt-1 shrink-0 text-muted transition-transform group-hover:translate-x-0.5 rtl:rotate-180"
            />
          </Link>
        ))}
      </div>
    </div>
  );
}

const STAT_TONES = {
  green: { shape: "from-emerald-100 to-emerald-50/0", tile: "from-emerald-400 to-emerald-600 shadow-emerald-600/25" },
  violet: { shape: "from-[#E4E1FA] to-[#EEEDFB]/0", tile: "from-[#6C63E0] to-[#1E1872] shadow-[#1E1872]/25" },
  amber: { shape: "from-amber-100 to-amber-50/0", tile: "from-amber-400 to-orange-500 shadow-orange-500/25" },
} as const;

/** Une carte chiffre : le nombre en grand, son libellé, et l'icône posée sur un losange teinté en haut à droite. */
function StatCard({
  value,
  label,
  icon: Icon,
  tone,
}: {
  value: number | null;
  label: string;
  icon: typeof Clock3;
  tone: keyof typeof STAT_TONES;
}) {
  const colors = STAT_TONES[tone];
  return (
    <div className="relative isolate h-full overflow-hidden rounded-2xl border border-[#0F1222]/[0.06] bg-white p-3.5 sm:rounded-[20px] sm:p-6">
      <span
        aria-hidden="true"
        className={`absolute -end-10 -top-10 -z-10 h-24 w-24 rotate-45 rounded-[24px] bg-linear-to-r sm:-end-14 sm:-top-12 sm:h-40 sm:w-40 sm:rounded-[36px] ${colors.shape}`}
      />
      <span
        aria-hidden="true"
        className={`absolute end-3 top-3 flex h-7 w-7 items-center justify-center rounded-lg bg-linear-to-br text-white shadow-md sm:end-6 sm:top-6 sm:h-10 sm:w-10 sm:rounded-xl sm:shadow-lg ${colors.tile}`}
      >
        <Icon className="h-4 w-4 sm:h-5 sm:w-5" strokeWidth={2.25} />
      </span>
      <p className="mt-9 text-2xl leading-none font-extrabold tracking-[-0.02em] text-[#0F1222] tabular-nums sm:mt-6 sm:text-[32px]">
        {value === null ? <span className="text-[#0F1222]/20" aria-hidden="true">—</span> : value.toLocaleString()}
      </p>
      <p className="mt-1.5 text-xs leading-snug font-semibold text-[#5C5F6E] sm:mt-2.5 sm:text-[15px]">{label}</p>
    </div>
  );
}

function FinanceOverview() {
  const { t, i18n } = useTranslation();
  const { can } = usePermissions();
  const canMove = can("money.move");
  const overview = useOverview();
  const wallets = useWallets();
  const txs = useTransactions(1, 5);
  const operators = useOperators();
  const [selectedTx, setSelectedTx] = useState<Transaction | null>(null);
  const [balanceHidden, setBalanceHidden] = useState(
    () => typeof window !== "undefined" && window.localStorage.getItem(BALANCE_HIDDEN_KEY) === "1",
  );
  const operatorOf = (tx: Transaction) => {
    const code = metaString(tx, "provider_code");
    return code ? operators.get(code) : undefined;
  };
  const kyc = useKycStatus();

  const last30 = overview.data?.last_30_days;

  if (kyc.isLoading) {
    return <LoadingSpinner label={t("dashboard.loading")} className="min-h-[50vh]" />;
  }

  // En sandbox, le compte est actif dès l'inscription, sans KYC : l'écran d'attente de
  // vérification bloquerait l'accès au tableau de bord.
  if (!isSandbox && kyc.data && kyc.data.status !== "approved") {
    return <KycOnboardingView kyc={kyc.data} />;
  }

  const toggleBalance = () =>
    setBalanceHidden((hidden) => {
      window.localStorage.setItem(BALANCE_HIDDEN_KEY, hidden ? "0" : "1");
      return !hidden;
    });

  const business = getStoredBusiness();
  const verified = kyc.data?.status === "approved";

  // Les actions fréquentes, dans la langue de l'app mobile. Le dépôt vit sous le solde.
  const quickActions = [
    { to: "/dashboard/withdraw", icon: "banknote-arrow-down", label: t("dashboard.overview.withdraw"), show: canMove },
    { to: "/dashboard/swap", icon: "arrow-right-left", label: t("dashboard.overview.swap"), show: canMove },
    { to: "/dashboard/cards", icon: "credit-card", label: t("dashboard.nav.cards"), show: true },
    { to: "/dashboard/merchant-payments", icon: "scan-line", label: t("dashboard.overview.home.payments"), show: true },
    { to: "/dashboard/transactions", icon: "history", label: t("dashboard.overview.home.history"), show: true },
  ].filter((a) => a.show) as { to: string; icon: HomeActionIconName; label: string }[];

  const date = new Date().toLocaleDateString(i18n.language.startsWith("en") ? "en-US" : "fr-FR", {
    weekday: "long",
    day: "numeric",
    month: "long",
  });

  return (
    <div className="font-jakarta relative">
      {/* Halo lavande et bleu ciel derrière l'en-tête : les deux couleurs du logo, très diluées. */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -inset-x-5 -top-6 h-80 bg-[radial-gradient(55%_90%_at_10%_0%,#EEEDFB_0%,rgba(238,237,251,0)_70%),radial-gradient(40%_70%_at_95%_0%,rgba(18,169,252,0.10)_0%,rgba(18,169,252,0)_70%)] lg:-inset-x-8 lg:-top-8"
      />

      <div className="relative mx-auto max-w-6xl pb-6">
        {/* ---------- En-tête : salutation, date, actions d'argent ---------- */}
        <header className="flex flex-wrap items-end justify-between gap-x-6 gap-y-5">
          <div className="min-w-0">
            <p className="text-[13px] font-semibold text-[#0F1222]/45 first-letter:uppercase">{date}</p>
            <h1 className="mt-1.5 text-balance text-2xl leading-tight font-extrabold tracking-[-0.025em] text-[#0F1222] sm:text-[32px]">
              {business?.name
                ? t("dashboard.overview.greeting", { name: business.name })
                : t("dashboard.overview.greetingNoName")}
            </h1>
            {verified && (
              <span className="mt-3 inline-flex items-center gap-1.5 rounded-full bg-emerald-50 px-2.5 py-1 text-xs font-semibold text-emerald-700 ring-1 ring-emerald-600/15">
                <ShieldCheck size={13} strokeWidth={2.25} aria-hidden />
                {t("dashboard.overview.home.verified")}
              </span>
            )}
          </div>
          {canMove && (
            <div className="grid w-full grid-cols-2 gap-2.5 sm:flex sm:w-auto">
              <Link
                to="/dashboard/withdraw"
                className={`inline-flex h-12 items-center justify-center gap-2 rounded-full border border-[#0F1222]/[0.1] bg-white px-5 sm:h-11 text-sm font-bold text-[#0F1222] transition-colors hover:border-[#0F1222]/20 hover:bg-[#F7F7FA] ${focusRing}`}
              >
                <ArrowUpFromLine size={16} strokeWidth={2.25} aria-hidden />
                {t("dashboard.overview.withdraw")}
              </Link>
              <Link
                to="/dashboard/deposit"
                className={`group inline-flex h-12 items-center justify-center gap-2.5 rounded-full bg-[#1E1872] ps-1.5 pe-5 sm:h-11 text-sm font-bold text-white shadow-[0_6px_16px_-6px_rgba(30,24,114,0.6)] transition-colors hover:bg-[#2A2390] ${focusRing}`}
              >
                <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#C6F076] text-[#1E1872] transition-transform duration-200 group-hover:rotate-90">
                  <Plus size={17} strokeWidth={2.75} aria-hidden />
                </span>
                {t("dashboard.overview.deposit")}
              </Link>
            </div>
          )}
        </header>

        {/* ---------- Les chiffres du mois ---------- */}
        {!overview.isError && (
          <section aria-labelledby="stats-heading" className="mt-7 sm:mt-9">
            <h2 id="stats-heading" className={eyebrow}>
              {t("dashboard.overview.stats.period")}
            </h2>
            <ul className="mt-3 grid grid-cols-3 gap-2.5 sm:gap-4">
              <li>
                <StatCard
                  tone="green"
                  icon={ArrowDownToLine}
                  label={t("dashboard.overview.stats.deposits")}
                  value={last30 ? last30.deposits.completed : null}
                />
              </li>
              <li>
                <StatCard
                  tone="violet"
                  icon={ArrowUpFromLine}
                  label={t("dashboard.overview.stats.payouts")}
                  value={last30 ? last30.payouts.completed : null}
                />
              </li>
              <li>
                <StatCard
                  tone="amber"
                  icon={Clock3}
                  label={t("dashboard.overview.stats.pending")}
                  value={last30 ? last30.deposits.pending + last30.payouts.pending : null}
                />
              </li>
            </ul>
          </section>
        )}

        {/* Actions rapides en rangée : le geste du téléphone. Sur ordinateur, elles passent en colonne latérale. */}
        {quickActions.length > 0 && (
          <ul className="mt-7 grid max-w-xl grid-cols-4 gap-2 xl:hidden">
            {quickActions.filter((a) => a.to !== "/dashboard/withdraw").slice(0, 4).map((a) => (
              <li key={a.to}>
                <Link to={a.to} className={`group flex flex-col items-center gap-2 rounded-xl py-1 ${focusRing}`}>
                  <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[#EEEDFB] transition-transform duration-200 group-hover:-translate-y-0.5 group-active:scale-95">
                    <HomeActionIcon name={a.icon} size={32} />
                  </span>
                  <span className="text-center text-xs leading-tight font-semibold text-[#0F1222]">{a.label}</span>
                </Link>
              </li>
            ))}
          </ul>
        )}

        {!isSandbox && (
          <div className="mt-8">
            <PlanPrompt />
          </div>
        )}

        <div className="mt-8 grid gap-8 sm:mt-10 xl:grid-cols-[minmax(0,1fr)_20rem]">
          {/* ---------- Colonne principale ---------- */}
          <div className="min-w-0 space-y-10">
            {/* Mes comptes */}
            {wallets.data && wallets.data.length > 0 && (
              <section aria-labelledby="accounts-heading">
                <div className="flex items-center justify-between gap-4">
                  <h2 id="accounts-heading" className={`whitespace-nowrap ${sectionHeading}`}>
                    {t("dashboard.overview.home.myAccounts")}
                  </h2>
                  <div className="flex items-center gap-1">
                    <button
                      type="button"
                      onClick={toggleBalance}
                      aria-pressed={balanceHidden}
                      aria-label={balanceHidden ? t("dashboard.overview.bento.showBalance") : t("dashboard.overview.bento.hideBalance")}
                      title={balanceHidden ? t("dashboard.overview.bento.showBalance") : t("dashboard.overview.bento.hideBalance")}
                      className={`flex h-8 w-8 items-center justify-center rounded-full text-[#0F1222]/45 transition-colors hover:bg-[#EEEDFB] hover:text-[#1E1872] ${focusRing}`}
                    >
                      {balanceHidden ? <EyeOff size={16} aria-hidden /> : <Eye size={16} aria-hidden />}
                    </button>
                    {canMove && (
                      <Link to="/dashboard/wallet/new" className={linkPill}>
                        <Plus size={14} strokeWidth={2.5} aria-hidden />
                        <span className="sr-only sm:not-sr-only">{t("dashboard.overview.home.openAccount")}</span>
                      </Link>
                    )}
                  </div>
                </div>
                {/* Téléphone : rangée qui défile. Ordinateur : grille, tout est visible d'un coup. */}
                <ul className="-mx-5 mt-4 flex snap-x scroll-px-5 gap-3 overflow-x-auto px-5 pt-0.5 pb-1.5 [scrollbar-width:none] sm:mx-0 sm:grid sm:grid-cols-3 sm:overflow-visible sm:px-0">
                  {wallets.data.map((w) => (
                      <li key={w.id} className="shrink-0 snap-start">
                        <Link
                          to={`/dashboard/wallet#wallet-${w.id}`}
                          className={`group flex h-[112px] w-[180px] flex-col justify-between rounded-[20px] border border-[#0F1222]/[0.08] bg-white p-4 text-start transition-colors hover:border-[#1E1872]/40 hover:bg-[#FAFAFD] sm:h-[124px] sm:w-full ${focusRing}`}
                        >
                          <span className="flex items-center justify-between gap-2">
                            <span className="flex min-w-0 items-center gap-2.5">
                              <WalletBadge wallet={w} size="h-7 w-7" />
                              <span className="truncate text-sm font-semibold text-[#0F1222]">
                                {w.currency?.name ?? w.currency_code}
                              </span>
                            </span>
                            {w.status !== "active" && (
                              <span className="shrink-0 rounded-full bg-[#0F1222]/[0.06] px-2 py-0.5 text-[11px] font-semibold text-[#0F1222]/60">
                                {t("dashboard.overview.home.frozen")}
                              </span>
                            )}
                          </span>
                          <span className="flex min-w-0 items-baseline gap-1.5">
                            <span className="truncate text-[22px] leading-7 font-bold tracking-[-0.02em] tabular-nums text-[#0F1222]">
                              {balanceHidden ? (
                                <>
                                  <span aria-hidden="true">••••••</span>
                                  <span className="sr-only">{t("dashboard.overview.bento.balanceHiddenSr")}</span>
                                </>
                              ) : (
                                formatMinorUnits(w.balance, w.currency_code).replace(/\s\S+$/, "")
                              )}
                            </span>
                            <span className="shrink-0 text-xs font-semibold text-[#0F1222]/45">{w.currency_code}</span>
                          </span>
                        </Link>
                      </li>
                  ))}
                </ul>
              </section>
            )}

            {/* Transactions récentes */}
            <section aria-labelledby="recent-heading" className={`overflow-hidden ${box}`}>
              <div className="flex items-center justify-between gap-3 ps-4 pe-2 pt-4 pb-2 sm:ps-5 sm:pe-3 sm:pt-5 sm:pb-3">
                <h2 id="recent-heading" className={`truncate ${sectionHeading}`}>
                  {t("dashboard.overview.recentTransactions")}
                </h2>
                <Link to="/dashboard/transactions" className={`shrink-0 whitespace-nowrap ${linkPill}`}>
                  <span className="sm:hidden">{t("dashboard.overview.home.history")}</span>
                  <span className="hidden sm:inline">{t("dashboard.overview.seeHistory")}</span>
                  <ArrowRight size={14} strokeWidth={2.5} aria-hidden className="rtl:rotate-180" />
                </Link>
              </div>
              {txs.isLoading ? (
                <LoadingSpinner label={t("dashboard.loading")} />
              ) : txs.isError ? (
                <LoadError
                  className="px-5 pt-2 pb-6"
                  message={t("dashboard.overview.transactionsError")}
                  onRetry={() => txs.refetch()}
                />
              ) : txs.data && txs.data.data.length > 0 ? (
                <ul className="divide-y divide-[#0F1222]/[0.05] border-t border-[#0F1222]/[0.05]">
                  {txs.data.data.map((tx) => (
                    <TransactionRow
                      key={tx.transaction_id}
                      tx={tx}
                      operator={operatorOf(tx)}
                      selected={selectedTx?.transaction_id === tx.transaction_id}
                      onSelect={setSelectedTx}
                    />
                  ))}
                </ul>
              ) : (
                <div className="flex flex-col items-center px-5 pt-6 pb-12 text-center">
                  <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[#EEEDFB]">
                    <HomeActionIcon name="history" size={30} />
                  </span>
                  <p className="mt-4 text-sm font-bold text-[#0F1222]">{t("dashboard.overview.noTransactions")}</p>
                  <p className="mt-1 max-w-xs text-[13px] text-[#0F1222]/50">{t("dashboard.overview.noTransactionsHint")}</p>
                </div>
              )}
            </section>
          </div>

          {/* ---------- Colonne latérale ---------- */}
          <aside className="space-y-6">
            {/* Raccourcis : les mêmes icônes que sur téléphone, en liste cliquable sur ordinateur */}
            {quickActions.length > 0 && (
              <section aria-labelledby="shortcuts-heading" className={`hidden p-2 xl:block ${box}`}>
                <h2 id="shortcuts-heading" className={`px-3 pt-3 pb-2 ${sectionHeading}`}>
                  {t("dashboard.overview.home.shortcuts")}
                </h2>
                <ul>
                  {/* Retirer est déjà dans l'en-tête, à côté de Déposer. */}
                  {quickActions.filter((a) => a.to !== "/dashboard/withdraw").map((a) => (
                    <li key={a.to}>
                      <Link
                        to={a.to}
                        className={`group flex items-center gap-3 rounded-2xl px-3 py-2.5 transition-colors hover:bg-[#F6F6FB] ${focusRing}`}
                      >
                        <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#EEEDFB] transition-transform duration-200 group-hover:scale-105">
                          <HomeActionIcon name={a.icon} size={24} />
                        </span>
                        <span className="flex-1 text-sm font-semibold text-[#0F1222]">{a.label}</span>
                        <ChevronRight
                          size={16}
                          aria-hidden
                          className="text-[#0F1222]/25 transition-transform group-hover:translate-x-0.5 group-hover:text-[#1E1872] rtl:rotate-180"
                        />
                      </Link>
                    </li>
                  ))}
                </ul>
              </section>
            )}

            {/* Taux de réussite sur 30 jours */}
            <section aria-labelledby="rate-heading" className={`p-4 sm:p-5 ${box}`}>
              <div className="flex items-baseline justify-between gap-4">
                <h2 id="rate-heading" className={sectionHeading}>
                  {t("dashboard.overview.bento.performance")}
                </h2>
                <span className="text-xs font-semibold text-[#0F1222]/40">{t("dashboard.overview.last30days")}</span>
              </div>
              {overview.isLoading ? (
                <Loader2 size={20} className="mt-5 animate-spin text-[#0F1222]/30" aria-label={t("dashboard.loading")} />
              ) : overview.isError ? (
                <LoadError
                  className="mt-4"
                  message={t("dashboard.overview.overviewError")}
                  onRetry={() => overview.refetch()}
                />
              ) : (
                last30 && (
                  <div className="mt-5 grid gap-6 sm:grid-cols-2 xl:grid-cols-1">
                    <RateRow
                      label={t("dashboard.overview.bento.deposits")}
                      icon={ArrowDownToLine}
                      tone={{ chip: "bg-emerald-50 text-emerald-600", bar: "bg-linear-to-r from-emerald-400 to-emerald-600" }}
                      bucket={last30.deposits}
                      rate={last30.deposit_success_rate_percent}
                    />
                    <RateRow
                      label={t("dashboard.overview.bento.payouts")}
                      icon={ArrowUpFromLine}
                      tone={{ chip: "bg-[#EEEDFB] text-[#1E1872]", bar: "bg-linear-to-r from-[#6C63E0] to-[#1E1872]" }}
                      bucket={last30.payouts}
                      rate={last30.payout_success_rate_percent}
                    />
                  </div>
                )
              )}
            </section>
          </aside>
        </div>
      </div>

      <TransactionDetails
        tx={selectedTx}
        operator={selectedTx ? operatorOf(selectedTx) : undefined}
        onClose={() => setSelectedTx(null)}
      />
    </div>
  );
}
