import { useMemo } from "react";
import type { BlogPost } from "@/data/blogPosts";
import { useLanguage } from "@/hooks/useLanguage";
import { getLocalizedBlogPosts } from "@/lib/localized-blog-posts";

export const useLocalizedBlogPosts = (): readonly BlogPost[] => {
  const { language } = useLanguage();
  return useMemo(() => getLocalizedBlogPosts(language), [language]);
};
