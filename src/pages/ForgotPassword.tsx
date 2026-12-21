import { useState, type FormEvent } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { useMutation } from "@tanstack/react-query";
import { AlertCircle, CheckCircle2, Eye, EyeOff } from "lucide-react";
import { useTranslation } from "react-i18next";
import type { TFunction } from "i18next";
import { ButtonSpinner } from "../components/LoadingSpinner";
import { AuthField } from "../components/auth/AuthField";
import { api, ApiError } from "../lib/api";
import "../styles/geist.css";
import { Nav } from "../components/Nav";

type Mode = "owner" | "member";
type Step = "email" | "code" | "password" | "done";

/**
 * Le propriétaire se connecte avec le compte de l'entreprise, le membre d'équipe avec son compte
 * Reemite personnel : chacun a sa route de réinitialisation.
 */
const ROUTES: Record<Mode, string> = {
  owner: "/business/auth/password",
  member: "/auth/password",
};

function errorMessage(error: unknown, t: TFunction): string {
  if (error instanceof ApiError) {
    if (error.code === "OTP_INVALID") return t("forgot.errorCode");
    if (error.code === "OTP_EXPIRED") return t("forgot.errorExpired");
    if (error.code === "OTP_LOCKED") return t("forgot.errorLocked");
    if (error.code === "RESET_TOKEN_INVALID") return t("forgot.errorSession");
    if (error.status === 429) return t("forgot.errorTooMany");
    if (error.status === 422) return t("forgot.errorPassword");
  }
  return t("login.errorGeneric");
}

export function ForgotPassword() {
  const { t } = useTranslation();
  const [searchParams] = useSearchParams();
  const mode: Mode = searchParams.get("mode") === "member" ? "member" : "owner";
  const [step, setStep] = useState<Step>("email");
  const [email, setEmail] = useState(searchParams.get("email") ?? "");
  const [otp, setOtp] = useState("");
  const [resetToken, setResetToken] = useState<string | null>(null);
  const [password, setPassword] = useState("");
  const [confirmation, setConfirmation] = useState("");
  const [showPassword, setShowPassword] = useState(false);

  const cleanEmail = email.trim().toLowerCase();

  const sendCode = useMutation({
    mutationFn: (address: string) => api.post(`${ROUTES[mode]}/forgot`, { email: address }),
    onSuccess: () => {
      setOtp("");
      setStep("code");
    },
  });
  const verify = useMutation({
    mutationFn: async (code: string) => {
      const { data } = await api.post<{ data: { reset_token: string } }>(
        `${ROUTES[mode]}/verify`,
        { email: cleanEmail, otp: code },
      );
      return data.data.reset_token;
    },
    onSuccess: (token) => {
      setResetToken(token);
      setStep("password");
    },
  });
  const reset = useMutation({
    mutationFn: () =>
      api.post(`${ROUTES[mode]}/reset`, {
        email: cleanEmail,
        reset_token: resetToken,
        password,
        passwordConfirmation: confirmation,
      }),
    onSuccess: () => setStep("done"),
  });

  const clearErrors = () => {
    sendCode.reset();
    verify.reset();
    reset.reset();
  };

  const mismatch = confirmation.length > 0 && confirmation !== password;
  const canReset = password.length >= 8 && password.length <= 32 && confirmation === password;

  const onSendCode = (e: FormEvent) => {
    e.preventDefault();
    clearErrors();
    sendCode.mutate(cleanEmail);
  };

  const submitCode = (code: string) => {
    if (!/^\d{6}$/.test(code) || verify.isPending) return;
    clearErrors();
    verify.mutate(code);
  };

  const onReset = (e: FormEvent) => {
    e.preventDefault();
    if (!canReset || !resetToken) return;
    clearErrors();
    reset.mutate();
  };

  const restart = () => {
    clearErrors();
    setResetToken(null);
    setOtp("");
    setStep("email");
  };

  const error = reset.error ?? verify.error ?? sendCode.error;
  const sessionExpired = error instanceof ApiError && error.code === "RESET_TOKEN_INVALID";
  const errorLine = error ? (
    <p role="alert" className="mt-4 flex items-start gap-2 text-sm leading-snug text-red-700">
      <AlertCircle size={17} aria-hidden className="mt-px shrink-0" />
      {errorMessage(error, t)}
    </p>
  ) : null;

  const primaryButton =
    "ms-auto inline-flex h-10 cursor-pointer items-center justify-center rounded-full bg-brand px-6 text-sm font-semibold text-white transition-colors hover:bg-brand-dark focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent disabled:cursor-not-allowed disabled:opacity-60";
  const textButton =
    "-ms-3 inline-flex h-10 items-center rounded-full px-3 text-sm font-semibold text-accent transition-colors hover:bg-brand-light focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent disabled:opacity-60";
  const loginHref = mode === "member" ? "/login?mode=member" : "/login";

  return (
    <div className="font-geist flex min-h-dvh flex-col items-center justify-center bg-surface-2 px-4 py-6 sm:py-10">
      <Nav />
      <main className="w-full max-w-[28rem] rounded-[28px] bg-white p-6 sm:p-10 min-[52rem]:max-w-[65rem]">
        <div className="grid gap-x-12 gap-y-8 min-[52rem]:grid-cols-2">
          <div className="min-w-0">
            <h1 className="mt-6 font-display text-[2rem] leading-tight text-ink sm:text-[2.25rem]">
              {step === "done" ? t("forgot.doneTitle") : t("forgot.title")}
            </h1>
            <p className="mt-3 text-base leading-relaxed text-muted-2">
              {step === "email" && t("forgot.subtitle")}
              {step === "code" && t("forgot.codeSubtitle")}
              {step === "password" && t("forgot.passwordSubtitle")}
              {step === "done" && t("forgot.doneSubtitle")}
            </p>
            {step !== "done" && (
              <p className="mt-4 text-sm text-muted-2">
                {mode === "member" ? t("forgot.forMember") : t("forgot.forOwner")}
              </p>
            )}
          </div>

          {step === "email" && (
            <form onSubmit={onSendCode} className="min-w-0 min-[52rem]:pt-[4.5rem]">
              <AuthField
                id="email"
                name="email"
                type="email"
                inputMode="email"
                autoComplete="email"
                autoFocus
                required
                label={t("login.email")}
                value={email}
                onInput={(e) => setEmail(e.currentTarget.value)}
              />
              {errorLine}
              <div className="mt-8 flex flex-wrap items-center justify-between gap-3">
                <Link to={loginHref} className={textButton}>
                  {t("forgot.backToLogin")}
                </Link>
                <button
                  type="submit"
                  disabled={sendCode.isPending}
                  aria-busy={sendCode.isPending || undefined}
                  className={primaryButton}
                >
                  {sendCode.isPending ? (
                    <ButtonSpinner label={t("forgot.sending")} size={16} />
                  ) : (
                    t("forgot.sendCode")
                  )}
                </button>
              </div>
            </form>
          )}

          {step === "code" && (
            <form
              onSubmit={(e) => {
                e.preventDefault();
                submitCode(otp);
              }}
              className="min-w-0 min-[52rem]:pt-[4.5rem]"
            >
              <p className="mb-6 text-sm text-muted-2">
                {t("forgot.sentTo", { email: cleanEmail })}
              </p>
              <AuthField
                id="otp"
                name="otp"
                inputMode="numeric"
                autoComplete="one-time-code"
                maxLength={6}
                autoFocus
                required
                label={t("forgot.code")}
                value={otp}
                onInput={(e) => {
                  const code = e.currentTarget.value.replace(/\D/g, "").slice(0, 6);
                  setOtp(code);
                  // Le sixième chiffre suffit : pas besoin d'aller chercher le bouton.
                  if (code.length === 6) submitCode(code);
                }}
              />
              {errorLine}
              <div className="mt-8 flex flex-wrap items-center justify-between gap-3">
                <span className="flex flex-wrap gap-x-2">
                  <button
                    type="button"
                    onClick={() => sendCode.mutate(cleanEmail)}
                    disabled={sendCode.isPending}
                    className={textButton}
                  >
                    {t("forgot.resend")}
                  </button>
                  <button type="button" onClick={restart} className={textButton}>
                    {t("forgot.changeEmail")}
                  </button>
                </span>
                <button
                  type="submit"
                  disabled={otp.length !== 6 || verify.isPending}
                  aria-busy={verify.isPending || undefined}
                  className={primaryButton}
                >
                  {verify.isPending ? (
                    <ButtonSpinner label={t("forgot.verifying")} size={16} />
                  ) : (
                    t("forgot.verify")
                  )}
                </button>
              </div>
            </form>
          )}

          {step === "password" && (
            <form onSubmit={onReset} className="min-w-0 min-[52rem]:pt-[4.5rem]">
              <div className="space-y-6">
                <AuthField
                  id="new-password"
                  name="new-password"
                  type={showPassword ? "text" : "password"}
                  autoComplete="new-password"
                  autoFocus
                  required
                  minLength={8}
                  maxLength={32}
                  label={t("forgot.newPassword")}
                  hint={t("forgot.passwordHint")}
                  value={password}
                  onInput={(e) => setPassword(e.currentTarget.value)}
                  className="pe-14"
                  trailing={
                    <button
                      type="button"
                      onClick={() => setShowPassword((s) => !s)}
                      aria-label={showPassword ? t("login.hidePassword") : t("login.showPassword")}
                      aria-pressed={showPassword}
                      className="absolute end-2 top-1/2 flex h-10 w-10 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full text-muted transition-colors hover:bg-surface-2 hover:text-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
                    >
                      {showPassword ? <EyeOff size={18} aria-hidden /> : <Eye size={18} aria-hidden />}
                    </button>
                  }
                />
                <AuthField
                  id="confirm-password"
                  name="confirm-password"
                  type={showPassword ? "text" : "password"}
                  autoComplete="new-password"
                  required
                  label={t("forgot.confirmPassword")}
                  hint={mismatch ? t("forgot.mismatch") : undefined}
                  value={confirmation}
                  onInput={(e) => setConfirmation(e.currentTarget.value)}
                />
              </div>
              {errorLine}
              <div className="mt-8 flex flex-wrap items-center justify-between gap-3">
                {sessionExpired ? (
                  <button type="button" onClick={restart} className={primaryButton}>
                    {t("forgot.restart")}
                  </button>
                ) : (
                  <button
                    type="submit"
                    disabled={!canReset || reset.isPending}
                    aria-busy={reset.isPending || undefined}
                    className={primaryButton}
                  >
                    {reset.isPending ? (
                      <ButtonSpinner label={t("forgot.saving")} size={16} />
                    ) : (
                      t("forgot.save")
                    )}
                  </button>
                )}
              </div>
            </form>
          )}

          {step === "done" && (
            <div className="min-w-0 min-[52rem]:pt-[4.5rem]">
              <p className="flex items-start gap-2 text-sm leading-relaxed text-ink">
                <CheckCircle2 size={18} aria-hidden className="mt-px shrink-0 text-brand" />
                {t("forgot.doneBody")}
              </p>
              <div className="mt-8 flex">
                <Link to={loginHref} className={primaryButton}>
                  {t("login.submit")}
                </Link>
              </div>
            </div>
          )}
        </div>
      </main>
    </div>
  );
}
