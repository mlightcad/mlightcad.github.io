import footerHtml from './partials/footer.html?raw'
import homeNavHtml from './partials/home-nav.html?raw'
import { mountCookieConsent } from './cookie-consent'
import { markActiveNav } from './shared'

/** Marketing-site page that owns the shared header/footer shell. */
export type SitePage =
  | 'home'
  | 'iframe-plugin'
  | 'cad-viewer'
  | 'cad-diff-viewer'
  | 'cad-editor'
  | 'mlightcad-studio'
  | 'legal'
  | 'tutorial'
  | 'portal'
  | 'dwg-engine'
  | 'commercial'
  | 'cad-sdk'
  | 'ai-cad'
  | 'cad-flow'
  | 'use-cases'
  | 'mobile-solutions'
  | 'benchmarks'

/**
 * Replace a placeholder node with the given HTML fragment.
 *
 * @param selector - CSS selector for the placeholder element.
 * @param html - Markup that becomes the placeholder's `outerHTML`.
 */
function replacePlaceholder(selector: string, html: string): void {
  const host = document.querySelector(selector)
  if (!host) return
  host.outerHTML = html.trim()
}

/** Inject shared header/footer and mark active nav. */
export function mountShell(page: SitePage): void {
  replacePlaceholder('[data-site-nav]', homeNavHtml)
  replacePlaceholder('[data-site-footer]', footerHtml)
  mountCookieConsent()
  if (page !== 'legal' && page !== 'portal') {
    markActiveNav(page)
  }
}
