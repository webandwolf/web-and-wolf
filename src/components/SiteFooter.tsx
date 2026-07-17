import { Link } from "react-router-dom";
import AnimatedSectionRule from "./AnimatedSectionRule";
import { useTheme } from "./ThemeProvider";
import { useSiteContent } from "../content/SiteContentProvider";

const Arrow = () => <span aria-hidden="true">↗</span>;

function ThemeIcon({ theme }: { theme: "light" | "dark" }) {
  return theme === "light" ? (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <circle cx="12" cy="12" r="3.5" />
      <path d="M12 1.75v2.5M12 19.75v2.5M1.75 12h2.5M19.75 12h2.5M4.75 4.75l1.8 1.8M17.45 17.45l1.8 1.8M19.25 4.75l-1.8 1.8M6.55 17.45l-1.8 1.8" />
    </svg>
  ) : (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M20.25 15.35A8.7 8.7 0 0 1 8.65 3.75a8.7 8.7 0 1 0 11.6 11.6Z" />
    </svg>
  );
}

function InstagramIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <rect x="3.75" y="3.75" width="16.5" height="16.5" rx="4.6" />
      <circle cx="12" cy="12" r="3.65" />
      <circle className="instagram-icon__dot" cx="17.35" cy="6.75" r="0.9" />
    </svg>
  );
}

export default function SiteFooter() {
  const { theme, toggleTheme } = useTheme();
  const { content } = useSiteContent();
  const { finalCta } = content.homepage;
  const { settings } = content;
  const targetTheme = theme === "light" ? "dark" : "light";

  return (
    <footer className="px-5 pb-6 sm:px-8 lg:px-12">
      <div className="mx-auto max-w-[1600px]">
        {finalCta.visible ? <div className="flex min-h-[64vh] flex-col items-center justify-center py-20 text-center">
          <p className="eyebrow mb-10">{finalCta.eyebrow}</p>
          <h2 className="max-w-[1100px] font-display text-[clamp(4.5rem,10vw,10rem)] leading-[0.78] tracking-[-0.055em]">
            {finalCta.heading}
          </h2>
          <a
            className="group mt-12 inline-flex min-h-14 items-center gap-4 rounded-full border border-[var(--ink)] px-7 text-xs font-semibold uppercase tracking-[0.08em] transition-colors hover:bg-[var(--ink)] hover:text-[var(--paper)]"
            href={finalCta.url}
          >
            {finalCta.label}{" "}
            <span className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
              <Arrow />
            </span>
          </a>
        </div> : null}
        <AnimatedSectionRule mode="continuous" />
        <div className="flex flex-col gap-4 py-5 text-[11px] font-semibold uppercase tracking-[0.08em] sm:flex-row sm:items-center sm:justify-between">
          <p>{settings.footer.copyright}</p>
          <div className="flex flex-wrap items-center gap-x-5 gap-y-3">
            <button
              type="button"
              className="theme-toggle"
              onClick={toggleTheme}
              aria-label={`Switch to ${targetTheme} mode`}
              title={`Switch to ${targetTheme} mode`}
            >
              <ThemeIcon theme={targetTheme} />
            </button>
            {settings.socialLinks.map((social) => (
              <a
                key={`${social.platform}-${social.url}`}
                className="footer-icon-link"
                href={social.url}
                target="_blank"
                rel="noreferrer"
                aria-label={social.label}
                title={social.platform === "instagram" ? "Instagram" : social.label}
              >
                {social.platform === "instagram" ? <InstagramIcon /> : <span aria-hidden="true">↗</span>}
              </a>
            ))}
            <Link className="hover:underline" to="/privacy">
              {settings.footer.privacyLabel}
            </Link>
            <span aria-hidden="true">✽</span>
            <Link className="hover:underline" to="/tos">
              {settings.footer.termsLabel}
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
