import { resourceBrandLogos } from "@/data/resourceBrandLogos";
import { resourceGuideCategoryLabels, type ResourceGuide } from "@/data/resourceGuides";

// Search on the resources hub. It only reads public fields (title, summary, category, tool author, brands):
// the guide text stays locked behind the form and is never loaded here.

export const normalizeSearchText = (text: string): string =>
  text
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .toLowerCase()
    .trim();

const buildSearchableText = (guide: ResourceGuide): string =>
  normalizeSearchText(
    [
      guide.title,
      guide.summary,
      resourceGuideCategoryLabels[guide.category],
      guide.toolAuthor,
      ...guide.brands.map((brand) => resourceBrandLogos[brand].label),
    ].join(" "),
  );

/** Keeps the guides containing every word of the query (any order, accents and case ignored). */
export const filterResourceGuides = (
  guides: readonly ResourceGuide[],
  query: string,
): readonly ResourceGuide[] => {
  const words = normalizeSearchText(query).split(/\s+/).filter(Boolean);
  if (words.length === 0) return guides;
  return guides.filter((guide) => {
    const searchableText = buildSearchableText(guide);
    return words.every((word) => searchableText.includes(word));
  });
};
