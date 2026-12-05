// Product facts that appear in more than one place.
//
// Every value here is a fact about the plugin that the site asserts, and each
// one has gone stale on this site at least once (the licence was MIT after the
// plugin moved to Apache-2.0; the hero footer still said v1.29 four releases
// later; the features row said eleven languages when there were fourteen).
// Keeping them in one file, and asserting on them in tests/product-facts.test.ts,
// is what stops the next release from repeating that.
//
// The plugin version is derived from package.json rather than typed here: the
// site version is `<plugin>-web`, so package.json is already the single source.

import pkg from '../../package.json';

/** The website version, e.g. `1.33.0-web`. */
export const WEBSITE_VERSION: string = pkg.version;

/** The plugin release this site documents, e.g. `1.33.0`. */
export const PLUGIN_VERSION: string = WEBSITE_VERSION.replace(/-web$/, '');

export const PRODUCT = {
  /** The plugin's licence. NOT the website's — this one is stated on the page. */
  license: 'Apache-2.0',
  licenseUrl: 'https://opensource.org/licenses/Apache-2.0',
  /** UI languages *and* wiki-output languages; both lists are the same size. */
  outputLanguages: 14,
  /** What the plugin runs on, per the plugin README. */
  platforms: 'Desktop + mobile',
} as const;

/** Hero foot rule: durable facts only. Never a version number — see AGENTS.md #3. */
export const HERO_FOOTLINE = `${PRODUCT.platforms} · ${PRODUCT.license}`;
