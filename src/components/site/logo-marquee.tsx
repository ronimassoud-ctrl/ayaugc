import type { BrandLogo } from "@/config/media";
import "./logo-marquee.css";

/**
 * A strip of brand logos drifting right to left in one continuous loop. Logos are drawn as one-colour Ink marks so
 * white and colour originals all read on Beige (and the strip stays calm). The list is rendered twice for a seamless
 * loop; the copy is hidden from screen readers. Hover pauses it; reduced motion shows a still, wrapped row.
 */
const LogoMarquee = ({ logos, label, className }: { logos: BrandLogo[]; label: string; className?: string }) => {
  const row = (copy: boolean) => (
    <ul className="logo-marquee__row" aria-hidden={copy || undefined} aria-label={copy ? undefined : label}>
      {logos.map((l) => (
        <li key={l.src} className="logo-marquee__item">
          <img
            src={l.src}
            alt={copy ? "" : l.name}
            loading="lazy"
            decoding="async"
            className="logo-marquee__logo"
            style={{ "--logo-scale": l.scale ?? 1 } as React.CSSProperties}
          />
        </li>
      ))}
    </ul>
  );
  return (
    <div className={`logo-marquee ${className ?? ""}`}>
      <div className="logo-marquee__track" style={{ "--logo-count": logos.length } as React.CSSProperties}>
        {row(false)}
        {row(true)}
      </div>
    </div>
  );
};

export default LogoMarquee;
