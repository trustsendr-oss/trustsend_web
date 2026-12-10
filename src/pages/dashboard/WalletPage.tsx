import { useEffect, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { AlertCircle, FlaskConical, Plus } from "lucide-react";
import { LoadingSpinner } from "../../components/LoadingSpinner";
import { useTranslation } from "react-i18next";
import { useWallets } from "../../hooks/useWallets";
import { formatMinorUnits } from "../../lib/format";
import { isSandbox } from "../../lib/domains";
import { WalletLogo } from "../../components/dashboard/WalletLogo";
import { SandboxFundDialog } from "../../components/dashboard/SandboxFundDialog";
import { usePermissions } from "../../hooks/useMe";

export function WalletPage() {
  const { t } = useTranslation();
  const wallets = useWallets();
  const [fundOpen, setFundOpen] = useState(false);
  const canMove = usePermissions().can("money.move");
  // Arrivée depuis une carte de compte de l'Aperçu (#wallet-12) : on amène ce compte à l'écran et on le marque.
  const { hash } = useLocation();
  const targetId = hash.startsWith("#wallet-") ? hash.slice(1) : null;

  useEffect(() => {
    if (!targetId || !wallets.data) return;
    document.getElementById(targetId)?.scrollIntoView({ behavior: "smooth", block: "center" });
  }, [targetId, wallets.data]);

  return (
    <div>
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="text-[26px] leading-tight font-extrabold tracking-[-0.025em] text-ink sm:text-[28px]">{t("dashboard.wallet.title")}</h1>
          <p className="mt-1 text-muted">{t("dashboard.wallet.subtitle")}</p>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          {isSandbox && canMove && (
            <button
              type="button"
              onClick={() => setFundOpen(true)}
              disabled={!wallets.data?.length}
              className="inline-flex items-center gap-2 rounded-full border border-amber-300 bg-amber-50 px-4 py-2.5 text-sm font-semibold text-amber-800 transition-colors hover:bg-amber-100 disabled:cursor-not-allowed disabled:opacity-60"
            >
              <FlaskConical size={16} />
              {t("dashboard.wallet.fund.button")}
            </button>
          )}
          {canMove && (
            <Link
              to="/dashboard/wallet/new"
              className="inline-flex items-center gap-2 rounded-full bg-brand px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-brand-dark"
            >
              <Plus size={16} />
              {t("dashboard.wallet.addWallet")}
            </Link>
          )}
        </div>
      </div>

      {wallets.isLoading ? (
        <LoadingSpinner label={t("dashboard.wallet.loading")} className="mt-6" />
      ) : wallets.isError ? (
        <p className="mt-6 flex items-center gap-1.5 text-sm text-red-600">
          <AlertCircle size={15} /> {t("dashboard.wallet.error")}
        </p>
      ) : wallets.data && wallets.data.length > 0 ? (
        <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {wallets.data.map((w) => (
            <div
              key={w.id}
              id={`wallet-${w.id}`}
              className={`scroll-mt-6 rounded-2xl border bg-white p-5 transition-shadow ${
                targetId === `wallet-${w.id}` ? "border-[#1E1872] ring-1 ring-[#1E1872]" : "border-surface-2"
              }`}
            >
              <div className="flex items-center justify-between">
                <WalletLogo wallet={w} />
                <span
                  className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-semibold ${
                    w.status === "active" ? "bg-emerald-50 text-emerald-700" : "bg-surface text-muted"
                  }`}
                >
                  <span
                    aria-hidden
                    className={`h-1.5 w-1.5 rounded-full ${w.status === "active" ? "bg-emerald-500" : "bg-muted-2"}`}
                  />
                  {t(`dashboard.wallet.status.${w.status}`, { defaultValue: w.status })}
                </span>
              </div>

              <p className="mt-4 text-sm text-muted">
                {w.currency_code}
                {w.currency?.name && <span className="text-muted-2"> · {w.currency.name}</span>}
              </p>
              <p className="mt-1 text-2xl font-extrabold tracking-[-0.02em] tabular-nums text-ink">
                {formatMinorUnits(w.balance, w.currency_code)}
              </p>

              {(w.per_transaction_limit || w.daily_limit || w.monthly_limit) && (
                <dl className="mt-4 space-y-1.5 border-t border-surface-2 pt-4 text-xs">
                  {w.per_transaction_limit && (
                    <div className="flex justify-between">
                      <dt className="text-muted">{t("dashboard.wallet.perTransaction")}</dt>
                      <dd className="font-medium text-ink">
                        {formatMinorUnits(w.per_transaction_limit, w.currency_code)}
                      </dd>
                    </div>
                  )}
                  {w.daily_limit && (
                    <div className="flex justify-between">
                      <dt className="text-muted">{t("dashboard.wallet.dailyLimit")}</dt>
                      <dd className="font-medium text-ink">
                        {formatMinorUnits(w.daily_limit, w.currency_code)}
                      </dd>
                    </div>
                  )}
                  {w.monthly_limit && (
                    <div className="flex justify-between">
                      <dt className="text-muted">{t("dashboard.wallet.monthlyLimit")}</dt>
                      <dd className="font-medium text-ink">
                        {formatMinorUnits(w.monthly_limit, w.currency_code)}
                      </dd>
                    </div>
                  )}
                </dl>
              )}
            </div>
          ))}
        </div>
      ) : (
        <p className="mt-6 text-sm text-muted">{t("dashboard.wallet.none")}</p>
      )}

      {isSandbox && (
        <SandboxFundDialog
          open={fundOpen}
          onClose={() => setFundOpen(false)}
          wallets={wallets.data ?? []}
        />
      )}
    </div>
  );
}
