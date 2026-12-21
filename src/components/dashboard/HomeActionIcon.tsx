import type { ReactNode } from "react";

/**
 * Icônes d'action de l'accueil, reprises de l'app mobile Reemite
 * (trustSend/src/components/home-action-icon.tsx) : contour à la couleur du
 * thème, aplats bleus, touche citron. Les deux surfaces parlent la même langue.
 */
export type HomeActionIconName =
  | "circle-plus"
  | "banknote-arrow-down"
  | "credit-card"
  | "history"
  | "scan-line"
  | "arrow-right-left";

const BLUE = "#2563EB";
const LIME = "#C6F076";

function glyph(name: HomeActionIconName, stroke: string): ReactNode {
  switch (name) {
    // Portefeuille et pièce « + » qui y entre.
    case "circle-plus":
      return (
        <>
          <rect x="5" y="17" width="34" height="24" rx="5" fill={BLUE} />
          <path d="M39 25h-7a4 4 0 0 0 0 8h7z" fill="#fff" />
          <circle cx="32" cy="29" r="1.6" fill={stroke} stroke="none" />
          <circle cx="22" cy="12" r="8.5" fill={LIME} />
          <path d="M22 8v8M18 12h8" />
        </>
      );
    // Liasse de billets et flèche de sortie.
    case "banknote-arrow-down":
      return (
        <>
          <rect x="8" y="6" width="34" height="21" rx="4" fill="#fff" />
          <rect x="4" y="11" width="34" height="21" rx="4" fill={BLUE} />
          <circle cx="21" cy="21.5" r="5" fill="#fff" />
          <path d="M10 16.5v.01M32 26.5v.01" stroke="#fff" strokeWidth={3} />
          <circle cx="35" cy="35" r="8.5" fill={LIME} />
          <path d="M35 30.5v9M31.5 36l3.5 3.5 3.5-3.5" />
        </>
      );
    // Cartes superposées.
    case "credit-card":
      return (
        <>
          <rect x="9" y="7" width="34" height="23" rx="4" fill="#fff" />
          <rect x="5" y="15" width="34" height="23" rx="4" fill={BLUE} />
          <path d="M5 22h34" strokeWidth={4} />
          <rect x="10" y="28" width="7" height="5" rx="1.5" fill={LIME} strokeWidth={1.5} />
          <path d="M25 31.5h9" stroke="#fff" />
        </>
      );
    // Horloge et flèche de retour.
    case "history":
      return (
        <>
          <circle cx="25" cy="25" r="17" fill={BLUE} />
          <circle cx="25" cy="25" r="12" fill="#fff" stroke="none" />
          <path d="M25 18v7l5 3" strokeWidth={2.5} />
          <path d="M8.5 12.5 8 20h7.5" />
          <circle cx="25" cy="25" r="2" fill={LIME} />
        </>
      );
    // Code QR dans son cadre de visée, barré par la ligne de scan.
    case "scan-line":
      return (
        <>
          <path
            d="M5 14V9a4 4 0 0 1 4-4h5M34 5h5a4 4 0 0 1 4 4v5M43 34v5a4 4 0 0 1-4 4h-5M14 43H9a4 4 0 0 1-4-4v-5"
            strokeWidth={2.5}
          />
          <rect x="12" y="12" width="9" height="9" rx="2" fill={BLUE} />
          <rect x="27" y="12" width="9" height="9" rx="2" fill={BLUE} />
          <rect x="12" y="27" width="9" height="9" rx="2" fill={BLUE} />
          <path d="M28 28h3v3h-3zM33 33h3v3h-3z" fill={stroke} stroke="none" />
          <rect x="7" y="22.5" width="34" height="3" rx="1.5" fill={LIME} strokeWidth={1.5} />
        </>
      );
    // Dollar et euro qui s'échangent.
    case "arrow-right-left":
      return (
        <>
          <circle cx="17" cy="17" r="10" fill={LIME} />
          <path
            d="M20 13.5h-4.2a2.3 2.3 0 0 0 0 4.6h2.4a2.3 2.3 0 0 1 0 4.6H14M17 11.5v1.8M17 22.7v1.8"
            strokeWidth={1.8}
          />
          <circle cx="31" cy="31" r="10" fill={BLUE} />
          <path d="M34.5 27.5a4.6 4.6 0 1 0 0 7M27.5 30h5M27.5 32.5h5" stroke="#fff" strokeWidth={1.8} />
          <path d="M29 7h5a7 7 0 0 1 7 7v3M37.5 14l3.5 3.5 3.5-3.5" />
          <path d="M19 41h-5a7 7 0 0 1-7-7v-3M10.5 34 7 30.5 3.5 34" />
        </>
      );
  }
}

export function HomeActionIcon({
  name,
  color = "#1E1872",
  size = 28,
}: {
  name: HomeActionIconName;
  color?: string;
  size?: number;
}) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 48 48"
      fill="none"
      stroke={color}
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden
    >
      {glyph(name, color)}
    </svg>
  );
}
