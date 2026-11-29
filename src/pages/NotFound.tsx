import { useLocation } from "react-router-dom";
import { useLanguage } from "@/hooks/useLanguage";
import { useLocalizedContent } from "@/hooks/useLocalizedContent";
import { usePageMetadata } from "@/hooks/usePageMetadata";
import { notFoundContent } from "@/lib/not-found-content";

const NotFound = () => {
  const { pathname } = useLocation();
  const content = useLocalizedContent(notFoundContent);
  const { language, setLanguage } = useLanguage();
  const nextLanguage = language === "fr" ? "en" : "fr";
  usePageMetadata({
    title: content.metaTitle,
    description: content.metaDescription,
    path: pathname,
    noindex: true,
  });

  return (
    <div className="flex min-h-screen items-center justify-center bg-[var(--surface-deepest)] px-6">
      <div className="w-full max-w-xl border border-[var(--surface-border)] bg-white p-10 text-center rounded-md">
        <p className="font-display font-bold text-xs uppercase tracking-[0.3em] text-[var(--surface-deepest)]/60">{content.eyebrow}</p>
        <h1 className="mt-3 font-display text-7xl font-black text-[var(--surface-deepest)]">404</h1>
        <p className="mt-4 font-body text-base text-[var(--surface-deepest)]/80">{content.message}</p>
        <a href="/" className="mt-8 inline-flex border border-[var(--surface-border)] bg-[var(--surface-deepest)] px-6 py-3 font-display text-xs font-black uppercase tracking-[0.2em] text-white transition-colors hover:bg-white hover:text-[var(--surface-deepest)] rounded-md">
          {content.backToHome}
        </a>
        <button
          type="button"
          onClick={() => setLanguage(nextLanguage)}
          aria-label={content.switchLanguage}
          className="ml-3 mt-8 inline-flex min-h-11 min-w-11 items-center justify-center border border-[var(--surface-border)] px-3 font-mono text-xs font-semibold uppercase tracking-widest text-[var(--surface-deepest)] transition-colors hover:bg-[var(--surface-deepest)] hover:text-white rounded-md"
        >
          {nextLanguage}
        </button>
      </div>
    </div>
  );
};

export default NotFound;
