import {
  useEffect,
  useState,
  type FormEvent,
  type InputHTMLAttributes,
  type ReactNode,
} from "react";
import { ButtonSpinner, LoadingSpinner } from "../../components/LoadingSpinner";
import {
  AlertCircle,
  Building2,
  Check,
  ChevronRight,
  Copy,
  KeyRound,
  Lock,
  Mail,
  Phone,
  ShieldCheck,
  UserRound,
  Webhook as WebhookIcon,
  X,
  type LucideIcon,
} from "lucide-react";
import { useTranslation } from "react-i18next";
import {
  useProfile,
  useUpdateProfile,
  useChangePassword,
  useSetPin,
  useChangePin,
} from "../../hooks/useProfile";
import { ApiError } from "../../lib/api";
import { usePermissions } from "../../hooks/useMe";
import { TeamSettings } from "../../components/dashboard/TeamSettings";
import { useLocation } from "react-router-dom";

/* -------------------------------------------------------------------------- */
/*  Primitives (design system Reemite : encre #0F1222, bleu nuit, lavande)     */
/* -------------------------------------------------------------------------- */

type FieldProps = Omit<InputHTMLAttributes<HTMLInputElement>, "onChange"> & {
  id: string;
  label: string;
  onValue: (value: string) => void;
};

function Field({ id, label, onValue, ...input }: FieldProps) {
  return (
    <div>
      <label htmlFor={id} className="mb-1.5 block text-[13px] font-semibold text-[#0F1222]">
        {label}
      </label>
      <input
        id={id}
        onChange={(e) => onValue(e.currentTarget.value)}
        className="h-12 w-full rounded-xl border border-[#0F1222]/[0.12] bg-white px-4 text-[15px] font-medium text-[#0F1222] outline-none transition-[border-color,box-shadow] placeholder:font-normal placeholder:text-[#0F1222]/35 hover:border-[#0F1222]/25 focus:border-[#1E1872]/50 focus:shadow-[0_0_0_4px_rgba(30,24,114,0.08)]"
        {...input}
      />
    </div>
  );
}

function PinField(props: Omit<FieldProps, "type" | "inputMode">) {
  return (
    <Field
      type="password"
      inputMode="numeric"
      required
      minLength={4}
      maxLength={6}
      placeholder="••••"
      {...props}
      onValue={(v) => props.onValue(v.replace(/\D/g, ""))}
    />
  );
}

function ErrorText({ children }: { children: ReactNode }) {
  return (
    <p role="alert" className="flex items-center gap-2 rounded-xl bg-red-50 px-3.5 py-2.5 text-sm font-medium text-red-700">
      <AlertCircle size={16} className="shrink-0" />
      {children}
    </p>
  );
}

function Button({
  pending,
  pendingLabel,
  variant = "filled",
  type = "submit",
  onClick,
  children,
}: {
  pending?: boolean;
  pendingLabel?: string;
  variant?: "filled" | "text";
  type?: "submit" | "button";
  onClick?: () => void;
  children: ReactNode;
}) {
  return (
    <button
      type={type}
      onClick={onClick}
      disabled={pending}
      aria-busy={pending || undefined}
      className={`inline-flex h-11 items-center justify-center gap-2 rounded-full px-6 text-sm font-bold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1E1872] disabled:opacity-60 ${
        variant === "filled"
          ? "bg-[#1E1872] text-white hover:bg-[#2A2390]"
          : "text-[#0F1222]/70 hover:bg-[#0F1222]/[0.05] hover:text-[#0F1222]"
      }`}
    >
      {pending && pendingLabel ? <ButtonSpinner label={pendingLabel} size={16} /> : children}
    </button>
  );
}

/** Une section de réglages, comme dans l'app : un titre, puis une surface blanche à lignes. */
function Section({ id, title, children }: { id?: string; title: string; children: ReactNode }) {
  return (
    <section id={id} className="scroll-mt-6">
      <h2 className="mb-3 text-[16.5px] font-bold tracking-[-0.01em] text-[#0F1222]">{title}</h2>
      <div className="overflow-hidden rounded-[20px] bg-white shadow-[0_0_0_1px_rgba(15,18,34,0.06),0_1px_2px_-1px_rgba(15,18,34,0.06),0_2px_4px_0_rgba(15,18,34,0.04)]">
        {children}
      </div>
    </section>
  );
}

/**
 * Une ligne de réglage : icône au trait, libellé, précision en dessous, et à droite ce qu'on
 * peut en faire (« Modifier ») ou son état. Ouverte, elle déroule son formulaire sur place.
 */
function Row({
  icon: Icon,
  label,
  meta,
  value,
  tone = "muted",
  open,
  onToggle,
  trailing,
  children,
}: {
  icon: LucideIcon;
  label: string;
  meta?: ReactNode;
  value?: ReactNode;
  tone?: "accent" | "muted" | "danger" | "success";
  open?: boolean;
  onToggle?: () => void;
  trailing?: ReactNode;
  children?: ReactNode;
}) {
  const valueTone = {
    accent: "text-[#1E1872] font-semibold",
    muted: "text-[#0F1222]/45 font-medium",
    danger: "text-[#D92D3F] font-semibold",
    success: "text-emerald-700 font-semibold",
  }[tone];
  const content = (
    <>
      <Icon
        size={20}
        strokeWidth={1.75}
        aria-hidden
        className={`shrink-0 ${tone === "danger" ? "text-[#D92D3F]" : "text-[#0F1222]/45"}`}
      />
      <span className="min-w-0 flex-1">
        <span className="block text-[14.5px] font-semibold text-[#0F1222]">{label}</span>
        {meta && <span className="mt-0.5 block truncate text-[13px] font-medium text-[#0F1222]/50">{meta}</span>}
      </span>
      {value && <span className={`max-w-[45%] shrink-0 truncate text-[13px] ${valueTone}`}>{open ? null : value}</span>}
      {trailing}
    </>
  );

  return (
    <div className="border-t border-[#0F1222]/[0.06] first:border-t-0">
      {onToggle ? (
        <button
          type="button"
          onClick={onToggle}
          aria-expanded={open}
          className="flex min-h-[64px] w-full items-center gap-4 px-4 py-3 text-start transition-colors hover:bg-[#F7F7FA] focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-[#1E1872] sm:px-5"
        >
          {content}
        </button>
      ) : (
        <div className="flex min-h-[64px] items-center gap-4 px-4 py-3 sm:px-5">{content}</div>
      )}
      {open && children && <div className="px-4 pt-1 pb-5 sm:ps-[60px] sm:pe-5">{children}</div>}
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/*  Page                                                                       */
/* -------------------------------------------------------------------------- */

const STATUS_KEYS: Record<string, string> = {
  active: "statusActive",
  pending: "statusPending",
  suspended: "statusSuspended",
};

const errorText = (error: unknown, fallback: string) =>
  error instanceof ApiError ? error.message : fallback;

type Editing = "name" | "phone" | "webhook_url" | "pin" | "password" | null;

export function ProfilePage() {
  const { t } = useTranslation();
  const profile = useProfile();
  const updateProfile = useUpdateProfile();
  const changePassword = useChangePassword();
  const setPin = useSetPin();
  const changePin = useChangePin();
  const { me, can, isMember } = usePermissions();
  // Un membre sans `settings.manage` voit le profil de l'entreprise sans pouvoir le modifier.
  const canEdit = can("settings.manage");

  // Un lien #team ou #security mène droit à la section concernée.
  const location = useLocation();
  const [editing, setEditing] = useState<Editing>(null);
  const [toast, setToast] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);
  const [form, setForm] = useState({ name: "", phone: "", webhook_url: "" });
  const [pw, setPw] = useState({ current_password: "", new_password: "" });
  const [pin, setPinForm] = useState({ current: "", next: "", confirm: "" });
  const [pinMismatch, setPinMismatch] = useState(false);

  const resetForm = () => {
    if (!profile.data) return;
    setForm({
      name: profile.data.name,
      phone: profile.data.phone,
      webhook_url: profile.data.webhook_url ?? "",
    });
  };

  useEffect(resetForm, [profile.data]);

  useEffect(() => {
    if (!toast) return;
    const id = setTimeout(() => setToast(null), 4000);
    return () => clearTimeout(id);
  }, [toast]);

  useEffect(() => {
    if (!profile.data || !location.hash) return;
    document.getElementById(location.hash.slice(1))?.scrollIntoView({ behavior: "smooth", block: "start" });
  }, [profile.data, location.hash]);

  if (profile.isLoading) {
    return <LoadingSpinner label={t("dashboard.profile.loading")} className="min-h-[50vh]" />;
  }

  if (profile.isError || !profile.data) {
    return (
      <p className="flex items-center gap-1.5 text-sm text-red-600">
        <AlertCircle size={15} /> {t("dashboard.profile.error")}
      </p>
    );
  }

  const account = profile.data;
  const pinSet = account.pin_set;
  const pinMutation = pinSet ? changePin : setPin;

  const initials = account.name
    .split(" ")
    .map((w) => w[0])
    .slice(0, 2)
    .join("")
    .toUpperCase();

  const toggle = (key: Exclude<Editing, null>) => {
    updateProfile.reset();
    changePassword.reset();
    pinMutation.reset();
    setPinMismatch(false);
    resetForm();
    setEditing((current) => (current === key ? null : key));
  };

  const close = () => {
    resetForm();
    setEditing(null);
  };

  const copyCode = () =>
    navigator.clipboard.writeText(account.code).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 1500);
    });

  const onSaveProfile = (e: FormEvent) => {
    e.preventDefault();
    updateProfile.mutate(
      {
        name: form.name,
        phone: form.phone,
        webhook_url: form.webhook_url || undefined,
      },
      {
        onSuccess: () => {
          setEditing(null);
          setToast(t("dashboard.profile.updateSuccess"));
        },
      },
    );
  };

  const onSavePassword = (e: FormEvent) => {
    e.preventDefault();
    changePassword.mutate(pw, {
      onSuccess: () => {
        setPw({ current_password: "", new_password: "" });
        setEditing(null);
        setToast(t("dashboard.profile.passwordSuccess"));
      },
    });
  };

  const onSavePin = (e: FormEvent) => {
    e.preventDefault();
    if (pin.next !== pin.confirm) {
      setPinMismatch(true);
      return;
    }
    setPinMismatch(false);
    const done = {
      onSuccess: () => {
        setPinForm({ current: "", next: "", confirm: "" });
        setEditing(null);
        setToast(
          pinSet
            ? t("dashboard.profile.pinChangeSuccess")
            : t("dashboard.profile.pinSetSuccess"),
        );
      },
    };
    if (pinSet) {
      changePin.mutate({ current_pin: pin.current, new_pin: pin.next }, done);
    } else {
      setPin.mutate(pin.next, done);
    }
  };

  const profileField = (key: "name" | "phone" | "webhook_url", field: ReactNode) => (
    <form onSubmit={onSaveProfile} className="space-y-4">
      {field}
      {updateProfile.isError && <ErrorText>{t("dashboard.profile.updateError")}</ErrorText>}
      <div className="flex justify-end gap-2">
        <Button type="button" variant="text" onClick={close}>
          {t("dashboard.profile.cancel")}
        </Button>
        <Button
          pending={updateProfile.isPending && editing === key}
          pendingLabel={t("dashboard.profile.saving")}
        >
          {t("dashboard.profile.save")}
        </Button>
      </div>
    </form>
  );


  const since = new Date(account.created_at);
  const sinceYear = Number.isNaN(since.getTime()) ? null : since.getFullYear();
  const isOwner = me?.kind === "owner";
  const canTeam = can("team.manage");

  return (
    <div className="font-jakarta -mx-5 -my-6 min-h-full bg-white lg:-mx-8 lg:-my-8">
      {/* ---------- Bandeau : même bleu et même illustration que l'app ---------- */}
      <header className="relative isolate overflow-hidden bg-[#1E1872] px-5 pt-8 pb-14 text-white sm:px-8 lg:px-10">
        <div aria-hidden="true" className="absolute -top-4 -end-10 -z-10 h-[300px] w-[260px] sm:w-[320px]">
          <img src="/assets/images/profile-hero.webp" alt="" className="h-full w-full object-cover" />
          <div className="absolute inset-0 bg-linear-to-r from-[#1E1872] to-transparent" />
          <div className="absolute inset-0 bg-linear-to-b from-transparent to-[#1E1872]" />
        </div>

        <div className="mx-auto max-w-3xl">
          <div className="flex items-center gap-3.5">
            <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-white text-[15px] font-bold text-[#1E1872]">
              {initials}
            </span>
            <div className="min-w-0">
              <h1 className="truncate text-[17px] font-semibold tracking-[-0.01em]">{account.name}</h1>
              <p className="truncate text-[13px] font-medium text-white/70">{account.email}</p>
            </div>
          </div>

          {/* Le code tient la place du solde : c'est ce qu'on lit et qu'on dicte. */}
          <div className="mt-8">
            <div className="flex items-center gap-2">
              <p className="text-[11px] font-semibold tracking-[0.1em] text-white/70 uppercase">
                {t("dashboard.profile.businessCode")}
              </p>
              <button
                type="button"
                onClick={copyCode}
                aria-label={t("dashboard.profile.copyCode")}
                title={t("dashboard.profile.copyCode")}
                className="-my-2 flex h-9 w-9 items-center justify-center rounded-full text-white/80 transition-colors hover:bg-white/10 hover:text-white focus-visible:outline-2 focus-visible:outline-white"
              >
                {copied ? <Check size={16} strokeWidth={2.5} className="text-[#C6F076]" /> : <Copy size={15} />}
              </button>
              <span className="sr-only" aria-live="polite">
                {copied ? t("dashboard.profile.copied") : ""}
              </span>
            </div>
            <p className="mt-1 font-jakarta text-[34px] leading-[42px] font-extrabold tracking-[0.06em] tabular-nums sm:text-[38px]">
              {account.code}
            </p>
            <p className="mt-3 text-[13px] font-medium text-white/70">
              {t(`dashboard.profile.${STATUS_KEYS[account.status] ?? "statusActive"}`)}
              {sinceYear && <> · {t("dashboard.profile.memberSince", { year: sinceYear })}</>}
            </p>
          </div>
        </div>
      </header>

      {/* ---------- Feuille blanche qui chevauche le bandeau ---------- */}
      <div className="relative -mt-6 rounded-t-[28px] bg-white px-5 pt-7 pb-16 sm:px-8 lg:px-10">
        <div className="mx-auto max-w-3xl space-y-9">
          {/* Code PIN manquant : le rappel reste tant qu'aucun code n'existe. */}
          {isOwner && !pinSet && (
            <button
              type="button"
              onClick={() => {
                if (editing !== "pin") toggle("pin");
                document.getElementById("security")?.scrollIntoView({ behavior: "smooth", block: "start" });
              }}
              className="flex w-full items-center gap-3.5 rounded-2xl border border-[#D92D3F]/40 bg-white px-4 py-3.5 text-start transition-colors hover:bg-[#FFF7F8] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1E1872]"
            >
              <Lock size={22} aria-hidden className="shrink-0 text-[#D92D3F]" />
              <span className="min-w-0 flex-1">
                <span className="block text-[14.5px] font-semibold text-[#0F1222]">
                  {t("dashboard.profile.setPin")}
                </span>
                <span className="mt-0.5 block text-[13px] font-medium text-[#0F1222]/55">
                  {t("dashboard.profile.pinDescNotSet")}
                </span>
              </span>
              <ChevronRight size={18} aria-hidden className="shrink-0 text-[#D92D3F]" />
            </button>
          )}

          {/* ---------- Entreprise ---------- */}
          <Section title={t("dashboard.profile.businessSection")}>
            <Row
              icon={Building2}
              label={t("dashboard.profile.companyName")}
              meta={account.name}
              value={canEdit ? t("dashboard.profile.edit") : undefined}
              tone="accent"
              open={editing === "name"}
              onToggle={canEdit ? () => toggle("name") : undefined}
            >
              {profileField(
                "name",
                <Field
                  id="name"
                  label={t("dashboard.profile.companyName")}
                  required
                  autoFocus
                  value={form.name}
                  onValue={(name) => setForm((f) => ({ ...f, name }))}
                />,
              )}
            </Row>

            <Row
              icon={Mail}
              label={t("dashboard.profile.email")}
              meta={account.email}
              trailing={
                <span title={t("dashboard.profile.emailLocked")}>
                  <Lock size={15} aria-label={t("dashboard.profile.emailLocked")} className="shrink-0 text-[#0F1222]/30" />
                </span>
              }
            />

            <Row
              icon={Phone}
              label={t("dashboard.profile.phone")}
              meta={account.phone}
              value={canEdit ? t("dashboard.profile.edit") : undefined}
              tone="accent"
              open={editing === "phone"}
              onToggle={canEdit ? () => toggle("phone") : undefined}
            >
              {profileField(
                "phone",
                <Field
                  id="phone"
                  type="tel"
                  label={t("dashboard.profile.phone")}
                  required
                  autoFocus
                  value={form.phone}
                  onValue={(phone) => setForm((f) => ({ ...f, phone }))}
                />,
              )}
            </Row>

            {(can("developers.manage") || canEdit) && (
              <Row
                icon={WebhookIcon}
                label={t("dashboard.profile.webhookUrl")}
                meta={account.webhook_url || t("dashboard.profile.notSet")}
                value={canEdit ? t("dashboard.profile.edit") : undefined}
                tone="accent"
                open={editing === "webhook_url"}
                onToggle={canEdit ? () => toggle("webhook_url") : undefined}
              >
                {profileField(
                  "webhook_url",
                  <Field
                    id="webhook_url"
                    type="url"
                    label={t("dashboard.profile.webhookUrl")}
                    placeholder="https://maboutique.com/hook"
                    autoFocus
                    value={form.webhook_url}
                    onValue={(webhook_url) => setForm((f) => ({ ...f, webhook_url }))}
                  />,
                )}
              </Row>
            )}
          </Section>

          {/* ---------- Accès d'un membre ---------- */}
          {isMember && me?.member && (
            <Section id="security" title={t("dashboard.profile.memberTitle")}>
              <Row icon={UserRound} label={t("dashboard.profile.memberName")} meta={me.member.user.full_name ?? "—"} />
              <Row icon={Mail} label={t("dashboard.profile.email")} meta={me.member.user.email ?? "—"} />
              <Row icon={ShieldCheck} label={t("dashboard.profile.memberRole")} meta={t(`dashboard.team.roles.${me.role}`)} />
              <Row
                icon={KeyRound}
                label={t("dashboard.profile.pinTitle")}
                value={me.pin_set ? t("dashboard.profile.memberPinSet") : t("dashboard.profile.memberPinNotSet")}
                tone={me.pin_set ? "success" : "danger"}
              />
              <p className="border-t border-[#0F1222]/[0.06] px-4 py-3.5 text-[13px] font-medium text-[#0F1222]/55 sm:px-5">
                {t("dashboard.profile.memberCredentialsNote")}
              </p>
            </Section>
          )}

          {/* ---------- Sécurité du propriétaire ---------- */}
          {isOwner && (
            <Section id="security" title={t("dashboard.profile.security")}>
              <Row
                icon={ShieldCheck}
                label={t("dashboard.profile.pinTitle")}
                meta={pinSet ? t("dashboard.profile.pinDescSet") : t("dashboard.profile.pinDescNotSet")}
                value={pinSet ? t("dashboard.profile.changePin") : t("dashboard.profile.setPin")}
                tone={pinSet ? "accent" : "danger"}
                open={editing === "pin"}
                onToggle={() => toggle("pin")}
              >
                <form onSubmit={onSavePin} className="space-y-4">
                  {pinSet && (
                    <PinField
                      id="current_pin"
                      label={t("dashboard.profile.currentPinLabel")}
                      autoFocus
                      value={pin.current}
                      onValue={(current) => setPinForm((p) => ({ ...p, current }))}
                    />
                  )}
                  <div className="grid gap-4 sm:grid-cols-2">
                    <PinField
                      id="new_pin"
                      label={t("dashboard.profile.newPinLabel")}
                      autoFocus={!pinSet}
                      value={pin.next}
                      onValue={(next) => setPinForm((p) => ({ ...p, next }))}
                    />
                    <PinField
                      id="confirm_pin"
                      label={t("dashboard.profile.confirmPinLabel")}
                      value={pin.confirm}
                      onValue={(confirm) => setPinForm((p) => ({ ...p, confirm }))}
                    />
                  </div>

                  {pinMismatch && <ErrorText>{t("dashboard.profile.pinMismatch")}</ErrorText>}
                  {pinMutation.isError && (
                    <ErrorText>{errorText(pinMutation.error, t("dashboard.profile.updateError"))}</ErrorText>
                  )}

                  <div className="flex justify-end gap-2">
                    <Button type="button" variant="text" onClick={close}>
                      {t("dashboard.profile.cancel")}
                    </Button>
                    <Button
                      pending={pinMutation.isPending}
                      pendingLabel={pinSet ? t("dashboard.profile.changingPin") : t("dashboard.profile.settingPin")}
                    >
                      {pinSet ? t("dashboard.profile.changePin") : t("dashboard.profile.setPin")}
                    </Button>
                  </div>
                </form>
              </Row>

              <Row
                icon={KeyRound}
                label={t("dashboard.profile.password")}
                value={t("dashboard.profile.edit")}
                tone="accent"
                open={editing === "password"}
                onToggle={() => toggle("password")}
              >
                <form onSubmit={onSavePassword} className="space-y-4">
                  <Field
                    id="current_password"
                    type="password"
                    label={t("dashboard.profile.currentPassword")}
                    required
                    autoFocus
                    value={pw.current_password}
                    onValue={(current_password) => setPw((f) => ({ ...f, current_password }))}
                  />
                  <Field
                    id="new_password"
                    type="password"
                    label={t("dashboard.profile.newPassword")}
                    required
                    minLength={8}
                    value={pw.new_password}
                    onValue={(new_password) => setPw((f) => ({ ...f, new_password }))}
                  />

                  {changePassword.isError && <ErrorText>{t("dashboard.profile.passwordError")}</ErrorText>}

                  <div className="flex justify-end gap-2">
                    <Button type="button" variant="text" onClick={close}>
                      {t("dashboard.profile.cancel")}
                    </Button>
                    <Button pending={changePassword.isPending} pendingLabel={t("dashboard.profile.changingPassword")}>
                      {t("dashboard.profile.changePasswordSubmit")}
                    </Button>
                  </div>
                </form>
              </Row>
            </Section>
          )}

          {/* ---------- Équipe ---------- */}
          {canTeam && (
            <section id="team" className="scroll-mt-6">
              <h2 className="mb-3 text-[16.5px] font-bold tracking-[-0.01em] text-[#0F1222]">
                {t("dashboard.profile.team")}
              </h2>
              <TeamSettings onToast={setToast} />
            </section>
          )}
        </div>
      </div>

      {/* ---------- Snackbar ---------- */}
      {toast && (
        <div
          role="status"
          className="fixed bottom-6 left-1/2 z-50 flex -translate-x-1/2 items-center gap-3 rounded-2xl bg-[#0F1222] py-2.5 ps-4 pe-2 text-sm font-semibold text-white shadow-[0_12px_32px_rgba(15,18,34,0.3)] sm:left-auto sm:right-6 sm:translate-x-0"
        >
          {toast}
          <button
            type="button"
            onClick={() => setToast(null)}
            aria-label={t("dashboard.profile.cancel")}
            className="flex h-8 w-8 items-center justify-center rounded-full hover:bg-white/10"
          >
            <X size={16} />
          </button>
        </div>
      )}
    </div>
  );
}
