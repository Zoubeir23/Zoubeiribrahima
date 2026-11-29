import { ArrowUpRight } from "lucide-react";
import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import Navbar from "@/components/Navbar";
import ResourceBrandLogos from "@/components/resources/ResourceBrandLogos";
import ResourceSearchBar from "@/components/resources/ResourceSearchBar";
import SiteFooter from "@/components/SiteFooter";
import type { ResourceGuide, ResourceGuideCategory } from "@/data/resourceGuides";
import { findResourceGuidePreview } from "@/data/resourceGuidePreview";
import { useLanguage } from "@/hooks/useLanguage";
import { useLocalizedContent } from "@/hooks/useLocalizedContent";
import { usePageMetadata } from "@/hooks/usePageMetadata";
import type { LandingLanguage } from "@/lib/landing-content";
import { getLocalizedResourceGuides } from "@/lib/localized-resource-guides";
import { filterResourceGuides } from "@/lib/resource-guide-search";
import { resourcesInterfaceContent } from "@/lib/resources-interface-content";

// Public hub of the resource library: titles and summaries are visible and indexable, each guide opens after
// a first name and an email (see ResourceGuidePage).

// Public text only: the excerpt and the titles of the locked sections, never the locked text itself.
const readPublicGuideText = (guide: ResourceGuide, language: LandingLanguage): string => {
  const preview = findResourceGuidePreview(guide.slug, language);
  return preview ? `${preview.previewMarkdown} ${preview.lockedSectionTitles.join(" ")}` : "";
};

const CATEGORY_ORDER: readonly ResourceGuideCategory[] = ["audit", "productivity", "design", "research"];

const ResourcesPage = () => {
  const { language } = useLanguage();
  const interfaceText = useLocalizedContent(resourcesInterfaceContent);
  usePageMetadata({
    title: interfaceText.metaTitle,
    description: interfaceText.metaDescription,
    path: "/ressources",
  });

  const [searchQuery, setSearchQuery] = useState("");
  const localizedGuides = useMemo(() => getLocalizedResourceGuides(language), [language]);
  const visibleGuides = useMemo(
    () =>
      filterResourceGuides(
        localizedGuides,
        searchQuery,
        (guide) => `${readPublicGuideText(guide, language)} ${interfaceText.categoryLabels[guide.category]}`,
      ),
    [localizedGuides, searchQuery, language, interfaceText],
  );

  return (
    <div className="min-h-screen bg-[var(--surface-deepest)] font-body text-white antialiased">
      <Navbar />
      <main className="mx-auto max-w-5xl px-4 pb-24 pt-40 sm:px-6">
        <h1 className="font-display text-4xl font-black uppercase text-white sm:text-6xl">{interfaceText.heading}</h1>
        <p className="mt-6 max-w-2xl text-base text-[var(--text-secondary)] sm:text-lg">
          {interfaceText.introduction}
        </p>

        <ResourceSearchBar
          query={searchQuery}
          resultCount={visibleGuides.length}
          totalCount={localizedGuides.length}
          onQueryChange={setSearchQuery}
        />

        {CATEGORY_ORDER.map((category) => {
          const guides = visibleGuides.filter((guide) => guide.category === category);
          if (guides.length === 0) return null;
          const headingIdentifier = `ressources-${category}`;
          return (
            <section key={category} aria-labelledby={headingIdentifier} className="mt-14">
              <h2
                id={headingIdentifier}
                className="border-l-4 border-[var(--accent-orange)] pl-4 font-display text-3xl font-black uppercase tracking-wide text-white sm:text-5xl"
              >
                {interfaceText.categoryLabels[category]}
              </h2>
              <ul className="mt-6 grid gap-4 sm:grid-cols-2">
                {guides.map((guide) => (
                  <li key={guide.slug}>
                    <Link
                      to={`/ressources/${guide.slug}`}
                      className="flex h-full min-h-11 flex-col justify-between gap-6 rounded-md border border-[var(--surface-border)] p-6 transition-colors duration-300 hover:border-white focus-visible:border-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent-violet)]"
                    >
                      <span className="flex flex-col gap-3">
                        <ResourceBrandLogos brands={guide.brands} className="mb-1" />
                        <span className="font-display text-lg font-black uppercase text-white">{guide.title}</span>
                        <span className="text-sm text-white/80">{guide.summary}</span>
                      </span>
                      <span className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-[var(--text-secondary)]">
                        {interfaceText.readGuide}
                        <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                      </span>
                    </Link>
                  </li>
                ))}
              </ul>
            </section>
          );
        })}
        <p className="mt-14 text-base font-bold text-[var(--text-secondary)] sm:text-lg">
          {interfaceText.logosNote}
        </p>
      </main>
      <SiteFooter />
    </div>
  );
};

export default ResourcesPage;
