import { BLOG_LOCALES, type Blog } from '@/lib/blog';

/** Every category in use in any language, for the editor's suggestions. */
export function categoryNames(blog: Blog): string[] {
  const names = new Set<string>();
  for (const locale of BLOG_LOCALES) {
    for (const category of blog.getAllCategories(locale)) names.add(category.name);
  }
  return [...names].sort((a, b) => a.localeCompare(b));
}
