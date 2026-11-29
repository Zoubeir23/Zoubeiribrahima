import { Search, X } from "lucide-react";

interface ResourceSearchBarProps {
  query: string;
  resultCount: number;
  totalCount: number;
  onQueryChange: (query: string) => void;
}

const SEARCH_INPUT_IDENTIFIER = "ressources-recherche";

const buildResultMessage = (resultCount: number, totalCount: number): string => {
  if (resultCount === 0) return "Aucune ressource ne correspond à ta recherche. Essaie un autre mot : SEO, sécurité, design, vidéo.";
  const plural = resultCount > 1 ? "s" : "";
  return `${resultCount} ressource${plural} sur ${totalCount}`;
};

const ResourceSearchBar = ({ query, resultCount, totalCount, onQueryChange }: ResourceSearchBarProps) => {
  const isSearching = query.trim().length > 0;

  return (
    <div className="mt-10 max-w-2xl" role="search">
      <label htmlFor={SEARCH_INPUT_IDENTIFIER} className="font-mono text-xs uppercase tracking-widest text-[var(--text-secondary)]">
        Rechercher une ressource
      </label>
      <div className="relative mt-3">
        <Search className="pointer-events-none absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-[var(--text-secondary)]" aria-hidden="true" />
        <input
          id={SEARCH_INPUT_IDENTIFIER}
          type="search"
          value={query}
          onChange={(event) => onQueryChange(event.target.value)}
          placeholder="Un mot-clé : responsive, SEO, sécurité, vidéo…"
          autoComplete="off"
          className="h-14 w-full rounded-md border border-[var(--surface-border)] bg-transparent pl-12 pr-12 text-base text-white placeholder:text-[var(--text-secondary)] focus-visible:border-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent-violet)] [&::-webkit-search-cancel-button]:hidden"
        />
        {isSearching ? (
          <button
            type="button"
            onClick={() => onQueryChange("")}
            aria-label="Effacer la recherche"
            className="absolute right-2 top-1/2 inline-flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-md text-[var(--text-secondary)] hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-[var(--accent-violet)]"
          >
            <X className="h-5 w-5" aria-hidden="true" />
          </button>
        ) : null}
      </div>
      <p role="status" className="mt-3 min-h-6 text-sm text-[var(--text-secondary)]">
        {isSearching ? buildResultMessage(resultCount, totalCount) : ""}
      </p>
    </div>
  );
};

export default ResourceSearchBar;
