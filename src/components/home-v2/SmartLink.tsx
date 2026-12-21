import type { CSSProperties, ReactNode } from "react";
import { Link } from "react-router-dom";

/** Lien interne via le routeur, lien externe dans un nouvel onglet, ancre (#…) telle quelle. */
export function SmartLink({
  href,
  className,
  style,
  onClick,
  children,
}: {
  href: string;
  className?: string;
  style?: CSSProperties;
  onClick?: () => void;
  children: ReactNode;
}) {
  if (/^https?:\/\//.test(href)) {
    return (
      <a href={href} target="_blank" rel="noopener noreferrer" className={className} style={style} onClick={onClick}>
        {children}
      </a>
    );
  }
  if (href.startsWith("#")) {
    return (
      <a href={href} className={className} style={style} onClick={onClick}>
        {children}
      </a>
    );
  }
  return (
    <Link to={href} className={className} style={style} onClick={onClick}>
      {children}
    </Link>
  );
}
