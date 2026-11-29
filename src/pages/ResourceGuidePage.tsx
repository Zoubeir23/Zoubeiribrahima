import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { useLanguage } from "@/hooks/useLanguage";
import { useLocalizedContent } from "@/hooks/useLocalizedContent";
import Navbar from "@/components/Navbar";
import ResourceBrandLogos from "@/components/resources/ResourceBrandLogos";
import ResourceAccessForm from "@/components/resources/ResourceAccessForm";
import ResourceGuideContent from "@/components/resources/ResourceGuideContent";
import SiteFooter from "@/components/SiteFooter";
import { findResourceGuidePreview } from "@/data/resourceGuidePreview";
import { loadResourceGuideText } from "@/data/resourceGuideText";
import { findResourceGuide, type ResourceGuide } from "@/data/resourceGuides";
import { usePageMetadata } from "@/hooks/usePageMetadata";
import { useResourceAccess } from "@/hooks/useResourceAccess";
import { localizeResourceGuide } from "@/lib/localized-resource-guides";
import { resourcesInterfaceContent, type ResourcesInterfaceContent } from "@/lib/resources-interface-content";
import { splitResourceGuidePreview } from "@/lib/resource-guide-preview/split-resource-guide-preview";

// One resource guide. The title, the summary and the first sections (the public preview, also in the prerendered
// HTML) are readable by everyone; the rest of the guide loads only once the visitor has unlocked it.

const SITE_TITLE_SUFFIX = "Zoubeir Ibrahima";
const panelClassName = "mt-10 rounded-md border border-[var(--surface-border)] bg-[var(--surface-base)] p-6 sm:p-8";
const backLinkClassName =
  "inline-flex min-h-11 items-center gap-2 rounded-full border border-[var(--surface-border)] px-4 py-2 font-mono text-xs uppercase tracking-widest text-white transition-colors duration-300 hover:border-white";

type TextState = { kind: "loading" } | { kind: "ready"; markdown: string } | { kind: "failed" };

const outlineListIdentifier = "resource-guide-locked-outline";

interface LockedGuideRestProperties {
  slug: string;
  hasPublicPreview: boolean;
}

// Shows what the public preview left out; without a preview, the whole guide.
const LockedGuideRest = ({ slug, hasPublicPreview }: LockedGuideRestProperties) => {
  const { language } = useLanguage();
  const interfaceText = useLocalizedContent(resourcesInterfaceContent);
  const [textState, setTextState] = useState<TextState>({ kind: "loading" });

  useEffect(() => {
    let isCurrent = true;
    setTextState({ kind: "loading" });
    loadResourceGuideText(slug, language)
      .then((markdown) => isCurrent && setTextState({ kind: "ready", markdown }))
      .catch(() => isCurrent && setTextState({ kind: "failed" }));
    return () => {
      isCurrent = false;
    };
  }, [slug, language]);

  if (textState.kind === "loading") return <p role="status">{interfaceText.guideLoading}</p>;
  if (textState.kind === "failed") {
    return <p role="alert">{interfaceText.guideLoadFailed}</p>;
  }
  const markdown = hasPublicPreview ? splitResourceGuidePreview(textState.markdown).lockedMarkdown : textState.markdown;
  return <ResourceGuideContent markdown={markdown} />;
};

const LockedSectionOutline = ({ sectionTitles, title }: { sectionTitles: string[]; title: string }) => (
  <div className="mt-10 border-t border-[var(--surface-border)] pt-8">
    <p id={outlineListIdentifier} className="font-mono text-xs uppercase tracking-widest text-[var(--text-secondary)]">
      {title}
    </p>
    <ul aria-labelledby={outlineListIdentifier} className="mt-4 list-disc space-y-2 pl-5 text-sm text-white/88 sm:text-base">
      {sectionTitles.map((sectionTitle) => (
        <li key={sectionTitle}>{sectionTitle}</li>
      ))}
    </ul>
  </div>
);

const describeTool = (guide: ResourceGuide, interfaceText: ResourcesInterfaceContent): string =>
  interfaceText.describeTool(guide.toolAuthor, guide.toolLicense);

const ResourceGuidePage = () => {
  const { slug } = useParams();
  const { language } = useLanguage();
  const interfaceText = useLocalizedContent(resourcesInterfaceContent);
  const frenchGuide = findResourceGuide(slug);
  const guide = frenchGuide ? localizeResourceGuide(frenchGuide, language) : undefined;
  const preview = guide ? findResourceGuidePreview(guide.slug, language) : undefined;
  const { state, unlock } = useResourceAccess(slug);

  usePageMetadata({
    title: guide ? `${guide.title} | ${SITE_TITLE_SUFFIX}` : `${interfaceText.guideNotFoundTitle} | ${SITE_TITLE_SUFFIX}`,
    description: guide?.summary ?? interfaceText.guideNotFoundText,
    path: `/ressources/${slug ?? ""}`,
    noindex: !guide,
  });

  return (
    <div className="min-h-screen bg-[var(--surface-deepest)] font-body text-white antialiased">
      <Navbar />
      <main className="mx-auto max-w-3xl px-4 pb-24 pt-40 sm:px-6">
        <Link to="/ressources" className={backLinkClassName}>
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          {interfaceText.allResources}
        </Link>

        {!guide ? (
          <>
            <h1 className="mt-8 font-display text-3xl uppercase text-white">{interfaceText.guideNotFoundTitle}</h1>
            <p className="mt-4 text-[var(--text-secondary)]">{interfaceText.guideNotFoundText}</p>
          </>
        ) : (
          <>
            <ResourceBrandLogos brands={guide.brands} className="mt-8" />
            <h1 className="mt-6 font-display text-3xl font-black uppercase text-white sm:text-5xl">{guide.title}</h1>
            <p className="mt-4 text-base text-[var(--text-secondary)] sm:text-lg">{guide.summary}</p>
            <p className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-2 font-mono text-xs uppercase tracking-widest text-[var(--text-secondary)]">
              <span>{describeTool(guide, interfaceText)}</span>
              <a href={guide.sourceUrl} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 underline underline-offset-4 hover:text-white">
                {interfaceText.source}
                <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
                <span className="sr-only">{interfaceText.newTab}</span>
              </a>
            </p>

            <section className={panelClassName} aria-label={interfaceText.guideRegionLabel}>
              {preview && <ResourceGuideContent markdown={preview.previewMarkdown} />}
              {state === "unlocked" && (
                <div className={preview ? "mt-10" : undefined}>
                  <LockedGuideRest slug={guide.slug} hasPublicPreview={preview !== undefined} />
                </div>
              )}
              {state === "locked" && preview && <LockedSectionOutline sectionTitles={preview.lockedSectionTitles} title={interfaceText.outlineTitle} />}
            </section>

            {state === "locked" && (
              <section className={panelClassName} aria-label={interfaceText.unlockRegionLabel}>
                <h2 className="font-display text-xl font-black uppercase text-white sm:text-2xl">{interfaceText.unlockTitle}</h2>
                <p className="mb-8 mt-3 text-sm text-[var(--text-secondary)]">
                  {interfaceText.unlockText}
                </p>
                <ResourceAccessForm resourceSlug={guide.slug} onUnlocked={unlock} />
              </section>
            )}
          </>
        )}
      </main>
      <SiteFooter />
    </div>
  );
};

export default ResourceGuidePage;
