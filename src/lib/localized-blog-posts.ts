import { blogPosts, type BlogPost } from "@/data/blogPosts";
import { blogPostEnglishTexts } from "@/data/blogPostsEnglish";
import type { LandingLanguage } from "@/lib/landing-content";

/** The blog articles in the requested language. The slug, category, cover and dates never change. */
export const getLocalizedBlogPosts = (language: LandingLanguage): readonly BlogPost[] => {
  if (language === "fr") return blogPosts;
  return blogPosts.map((post) => {
    const englishText = blogPostEnglishTexts[post.slug];
    return englishText ? { ...post, ...englishText } : post;
  });
};
