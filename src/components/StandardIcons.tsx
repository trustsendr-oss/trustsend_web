import type { ReactNode } from "react";

// Jeu d'icônes sur mesure aux couleurs Reemite (brand, accent, accent-light)
const NAVY = "#020D30";
const BLUE = "#2563EB";
const LIME = "#c6f076";

function Frame({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <svg
      viewBox="0 0 48 48"
      fill="none"
      stroke={NAVY}
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden
    >
      {children}
    </svg>
  );
}

type IconProps = { className?: string };

export function WalletIcon({ className }: IconProps) {
  return (
    <Frame className={className}>
      <path d="M11 14 31 7.6a3 3 0 0 1 3.8 2L36 14" />
      <rect x="7" y="14" width="34" height="26" rx="5" fill={BLUE} />
      <path d="M41 22h-7.5a5 5 0 0 0 0 10H41z" fill="#fff" />
      <circle cx="33.5" cy="27" r="2" fill={LIME} />
    </Frame>
  );
}

export function TransferIcon({ className }: IconProps) {
  return (
    <Frame className={className}>
      <path d="M7.5 21A17 17 0 0 1 36 11.5" />
      <path d="M36.5 5.5v6.5H30" />
      <path d="M40.5 27A17 17 0 0 1 12 36.5" />
      <path d="M11.5 42.5V36H18" />
      <circle cx="24" cy="24" r="10.5" fill={BLUE} />
      <path d="M28 20l-8 8" stroke="#fff" />
      <circle cx="20.5" cy="20.5" r="1.6" fill={LIME} stroke="none" />
      <circle cx="27.5" cy="27.5" r="1.6" fill={LIME} stroke="none" />
    </Frame>
  );
}

export function ReceiptIcon({ className }: IconProps) {
  return (
    <Frame className={className}>
      <path d="M11 5h24v37l-4-3-4 3-4-3-4 3-4-3-4 3z" fill="#fff" />
      <path d="M17 13h12M17 19h12M17 25h7" stroke={BLUE} />
      <circle cx="34" cy="34" r="8" fill={LIME} />
      <path d="m30.5 34 2.5 2.5 4.5-5" />
    </Frame>
  );
}

export function CardIcon({ className }: IconProps) {
  return (
    <Frame className={className}>
      <rect x="5" y="11" width="38" height="26" rx="4.5" fill={BLUE} />
      <path d="M5 18.5h38" stroke={NAVY} strokeWidth={4} />
      <rect x="10" y="25" width="8" height="6" rx="1.5" fill={LIME} strokeWidth={1.5} />
      <path d="M28 30h9" stroke="#fff" />
    </Frame>
  );
}

export function SavingsIcon({ className }: IconProps) {
  return (
    <Frame className={className}>
      <circle cx="16" cy="12" r="4.5" fill={LIME} />
      <circle cx="32" cy="12" r="4.5" fill={LIME} />
      <rect x="7" y="22" width="34" height="20" rx="5" fill={BLUE} />
      <path d="M18 22v-2.5a6 6 0 0 1 12 0V22" />
      <circle cx="24" cy="32" r="3.5" fill="#fff" />
    </Frame>
  );
}

export function SecurityIcon({ className }: IconProps) {
  return (
    <Frame className={className}>
      <path d="M24 4.5 39 10v11.5c0 9.5-6.4 17.4-15 21.5-8.6-4.1-15-12-15-21.5V10z" fill={BLUE} />
      <path d="M24 9.5v28.3c-6-3.5-10-9.4-10-16.3v-8z" fill="#fff" fillOpacity={0.18} stroke="none" />
      <path d="m17.5 23.5 4.5 4.5 8.5-9" stroke={LIME} strokeWidth={3} />
    </Frame>
  );
}

export function PhoneIcon({ className }: IconProps) {
  return (
    <Frame className={className}>
      <rect x="13" y="4" width="22" height="40" rx="5" fill={BLUE} />
      <rect x="17" y="10" width="14" height="22" rx="2" fill="#fff" stroke="none" />
      <path d="M20 21.5h8M25 18.5l3 3-3 3" stroke={BLUE} />
      <circle cx="24" cy="38" r="2" fill={LIME} />
    </Frame>
  );
}

export function BankIcon({ className }: IconProps) {
  return (
    <Frame className={className}>
      <path d="M6 17 24 6l18 11z" fill={BLUE} />
      <path d="M11 21v14M19 21v14M29 21v14M37 21v14" strokeWidth={3} />
      <rect x="6" y="37" width="36" height="5" rx="1.5" fill={LIME} />
      <circle cx="24" cy="12.5" r="1.8" fill="#fff" stroke="none" />
    </Frame>
  );
}

export function AgentIcon({ className }: IconProps) {
  return (
    <Frame className={className}>
      <path d="M7 19h34l-3-11H10z" fill={LIME} />
      <path d="M9 19v22h30V19" fill="#fff" />
      <rect x="14" y="26" width="20" height="10" rx="2" fill={BLUE} />
      <circle cx="24" cy="31" r="2.2" fill="#fff" stroke="none" />
    </Frame>
  );
}

export function CryptoIcon({ className }: IconProps) {
  return (
    <Frame className={className}>
      <circle cx="24" cy="24" r="18" fill={BLUE} />
      <path d="M20 15v18M20 15h6a4.5 4.5 0 0 1 0 9h-6M20 24h7a4.5 4.5 0 0 1 0 9h-7M23 12v3M23 33v3" stroke="#fff" />
      <circle cx="37" cy="11" r="4" fill={LIME} />
    </Frame>
  );
}

export function VerifiedIcon({ className }: IconProps) {
  return (
    <Frame className={className}>
      <rect x="6" y="9" width="36" height="28" rx="4.5" fill="#fff" />
      <circle cx="17" cy="20" r="4.5" fill={BLUE} />
      <path d="M10.5 31a6.5 6.5 0 0 1 13 0" stroke={BLUE} />
      <path d="M28 18h8M28 24h5" />
      <circle cx="35" cy="35" r="7" fill={LIME} />
      <path d="m32 35 2 2 3.5-4" />
    </Frame>
  );
}

export function TrackingIcon({ className }: IconProps) {
  return (
    <Frame className={className}>
      <path d="M24 6a12 12 0 0 1 12 12v8l4 6H8l4-6v-8A12 12 0 0 1 24 6z" fill={BLUE} />
      <path d="M19.5 37a4.5 4.5 0 0 0 9 0" />
      <circle cx="36" cy="10" r="5" fill={LIME} />
    </Frame>
  );
}

export function SupportIcon({ className }: IconProps) {
  return (
    <Frame className={className}>
      <path d="M8 26v-3a16 16 0 0 1 32 0v3" />
      <rect x="6" y="24" width="8" height="12" rx="3" fill={BLUE} />
      <rect x="34" y="24" width="8" height="12" rx="3" fill={BLUE} />
      <path d="M38 36c0 4-4 6-10 6" />
      <rect x="22" y="39" width="7" height="5" rx="2.5" fill={LIME} />
    </Frame>
  );
}

export function TradeIcon({ className }: IconProps) {
  return (
    <Frame className={className}>
      <rect x="5" y="8" width="38" height="32" rx="6" fill={BLUE} />
      <path d="M13 20h20M28 15l5 5" stroke="#fff" />
      <path d="M35 28H15M20 33l-5-5" stroke={LIME} />
    </Frame>
  );
}

export function SwapIcon({ className }: IconProps) {
  return (
    <Frame className={className}>
      <circle cx="16" cy="17" r="10" fill={BLUE} />
      <circle cx="32" cy="31" r="10" fill={LIME} />
      <path d="M31 8.5a12 12 0 0 1 8 8.5M39 12v5h-5" />
      <path d="M17 39.5a12 12 0 0 1-8-8.5M9 36v-5h5" />
    </Frame>
  );
}

export function SendIcon({ className }: IconProps) {
  return (
    <Frame className={className}>
      <path d="M42 6 6 21l14 6 6 14z" fill={BLUE} />
      <path d="M42 6 20 27" stroke="#fff" />
      <circle cx="11" cy="38" r="4" fill={LIME} />
    </Frame>
  );
}

export function VaultIcon({ className }: IconProps) {
  return (
    <Frame className={className}>
      <rect x="6" y="7" width="36" height="32" rx="5" fill={BLUE} />
      <circle cx="24" cy="23" r="8" fill="#fff" />
      <path d="M24 19v4l3 2" stroke={BLUE} />
      <path d="M12 39v3M36 39v3" />
      <circle cx="36" cy="13" r="2" fill={LIME} stroke="none" />
    </Frame>
  );
}

export function KeyIcon({ className }: IconProps) {
  return (
    <Frame className={className}>
      <circle cx="16" cy="24" r="10" fill={BLUE} />
      <circle cx="16" cy="24" r="3.5" fill="#fff" />
      <path d="M26 24h16M36 24v6M41 24v4" strokeWidth={3} />
      <circle cx="33" cy="14" r="3" fill={LIME} />
    </Frame>
  );
}

export function InstantIcon({ className }: IconProps) {
  return (
    <Frame className={className}>
      <rect x="5" y="11" width="38" height="26" rx="4.5" fill={BLUE} />
      <path d="M26 15 18 26h7l-2 8 8-11h-7z" fill={LIME} />
    </Frame>
  );
}

export function GlobeIcon({ className }: IconProps) {
  return (
    <Frame className={className}>
      <circle cx="24" cy="24" r="18" fill={BLUE} />
      <path d="M6 24h36M24 6c5 5 7.5 11 7.5 18S29 37 24 42c-5-5-7.5-11-7.5-18S19 11 24 6z" stroke="#fff" />
      <circle cx="38" cy="10" r="4" fill={LIME} />
    </Frame>
  );
}

export function LimitsIcon({ className }: IconProps) {
  return (
    <Frame className={className}>
      <rect x="5" y="8" width="38" height="32" rx="6" fill={BLUE} />
      <path d="M12 18h24M12 30h24" stroke="#fff" />
      <circle cx="19" cy="18" r="3.5" fill={LIME} />
      <circle cx="30" cy="30" r="3.5" fill="#fff" />
    </Frame>
  );
}

export function LockIcon({ className }: IconProps) {
  return (
    <Frame className={className}>
      <path d="M15 21v-5a9 9 0 0 1 18 0v5" />
      <rect x="9" y="21" width="30" height="22" rx="5" fill={BLUE} />
      <circle cx="24" cy="30" r="3" fill={LIME} />
      <path d="M24 33v4" stroke={LIME} strokeWidth={3} />
    </Frame>
  );
}

export function RecurringIcon({ className }: IconProps) {
  return (
    <Frame className={className}>
      <rect x="7" y="9" width="34" height="32" rx="5" fill="#fff" />
      <path d="M7 17h34" />
      <path d="M15 5v7M33 5v7" />
      <circle cx="24" cy="29" r="7" fill={BLUE} />
      <path d="M24 25.5V29l2.5 2" stroke={LIME} />
    </Frame>
  );
}

export function TeamIcon({ className }: IconProps) {
  return (
    <Frame className={className}>
      <circle cx="17" cy="16" r="6" fill={LIME} />
      <path d="M5 39a12 12 0 0 1 24 0z" fill={LIME} />
      <circle cx="31" cy="18" r="6" fill={BLUE} />
      <path d="M19 41a12 12 0 0 1 24 0z" fill={BLUE} />
    </Frame>
  );
}

export function MaskedIcon({ className }: IconProps) {
  return (
    <Frame className={className}>
      <rect x="5" y="11" width="38" height="26" rx="4.5" fill={BLUE} />
      <circle cx="13" cy="27" r="2" fill="#fff" stroke="none" />
      <circle cx="20" cy="27" r="2" fill="#fff" stroke="none" />
      <circle cx="27" cy="27" r="2" fill="#fff" stroke="none" />
      <rect x="31" y="22" width="8" height="10" rx="2" fill={LIME} />
    </Frame>
  );
}

export function HistoryIcon({ className }: IconProps) {
  return (
    <Frame className={className}>
      <rect x="9" y="5" width="30" height="38" rx="5" fill="#fff" />
      <path d="M16 15h16M16 22h16M16 29h9" stroke={BLUE} />
      <circle cx="35" cy="36" r="7" fill={LIME} />
      <path d="M35 33v3l2 1.5" />
    </Frame>
  );
}
