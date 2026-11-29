import { Link } from "react-router-dom";
import type { BlogPost } from "@/data/blogPosts";
import { useLocalizedContent } from "@/hooks/useLocalizedContent";
import { blogInterfaceContent } from "@/lib/blog-interface-content";

interface BlogArticleCallToActionProps {
  /** Category of the article; it decides which service offer the article points to. */
  category?: BlogPost["category"];
}

// Each article links to the service its readers are most likely to need (the label is in blog-interface-content).
const SERVICE_OFFER_PATH_BY_CATEGORY: Readonly<Record<string, string>> = {
  saas: "/services/saas",
  python: "/services/web-applications",
  devops: "/services/web-applications",
  frontend: "/services/portfolio-websites",
};

const secondaryLinkClassName =
  "inline-flex min-h-11 items-center rounded-full border border-[var(--surface-border)] px-6 py-3 font-body text-sm font-semibold text-white transition-colors duration-300 hover:border-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent-violet)]";

const BlogArticleCallToAction = ({
  category,
}: BlogArticleCallToActionProps) => {
  const interfaceText = useLocalizedContent(blogInterfaceContent);
  const serviceOfferPath = category ? SERVICE_OFFER_PATH_BY_CATEGORY[category] : undefined;
  const serviceOfferLabel = category ? interfaceText.serviceOfferLabels[category] : undefined;

  return (
    <aside
      aria-labelledby="blog-article-call-to-action-title"
      className="mt-12 rounded-md border border-[var(--surface-border)] bg-[var(--surface-deepest)] p-6 sm:p-8"
    >
      <h2
        id="blog-article-call-to-action-title"
        className="font-display text-2xl font-black uppercase sm:text-3xl"
      >
        {interfaceText.callToActionTitleLead} <span className="text-white/35">{interfaceText.callToActionTitleAccent}</span>
      </h2>
      <p className="mt-3 max-w-2xl font-body text-white/80">
        {interfaceText.callToActionText}
      </p>
      <div className="mt-6 flex flex-wrap gap-3">
        <Link
          to="/contact"
          className="inline-flex min-h-11 items-center rounded-full bg-white px-6 py-3 font-body text-sm font-semibold text-[var(--surface-deepest)] transition-colors duration-300 hover:bg-[var(--text-secondary)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent-violet)]"
        >
          {interfaceText.callToActionContact}
        </Link>
        {serviceOfferPath && serviceOfferLabel ? (
          <Link to={serviceOfferPath} className={secondaryLinkClassName}>
            {serviceOfferLabel}
          </Link>
        ) : null}
      </div>
    </aside>
  );
};

export default BlogArticleCallToAction;
