/**
 * Cross-locale route helpers.
 *
 * The site has eleven locale roots but only two blog indexes: /blog/ (EN) and
 * /zh/blog/ (ZH). Every other locale used to build `${localePath}blog/` and
 * link to a page that does not exist — a 404 in the header and footer of eight
 * locales. Route decisions belong in one place, so they live here.
 */

/** Locale → the blog index that locale should point at. */
const BLOG_INDEX: Record<string, string> = {
  en: '/blog/',
  zh: '/zh/blog/',
  // No Traditional-Chinese blog index exists; the ZH posts are the closest
  // thing a zh-tw reader can actually read.
  'zh-tw': '/zh/blog/',
};

/** Where a locale's blog link should go. */
export function blogHref(locale: string): string {
  return BLOG_INDEX[locale] ?? '/blog/';
}

/** True when the locale owns a blog index of its own. */
export function hasOwnBlog(locale: string): boolean {
  return locale === 'en' || locale === 'zh';
}

/** Locale root path, e.g. '/' for en and '/de/' for de. */
export function localePath(locale: string): string {
  return locale === 'en' ? '/' : `/${locale}/`;
}
