import { COOKIE_CONSENT_KEY } from './cookie-consent-key'
import { t } from './i18n'
import { applyCommonI18n, locale } from './shared'

type ConsentChoice = 'granted' | 'denied'

declare global {
  interface Window {
    /** Defined by the Google tag snippet that `vite.config.ts` injects into production builds. */
    gtag?: (...args: unknown[]) => void
  }
}

function readChoice(): ConsentChoice | null {
  try {
    const value = localStorage.getItem(COOKIE_CONSENT_KEY)
    return value === 'granted' || value === 'denied' ? value : null
  } catch {
    return null
  }
}

function saveChoice(choice: ConsentChoice): void {
  try {
    localStorage.setItem(COOKIE_CONSENT_KEY, choice)
  } catch {
    /* storage blocked: the choice still applies to this page view */
  }
}

/** Build the bottom consent bar, translated for the active locale. */
function createBar(): HTMLElement {
  const bar = document.createElement('div')
  bar.className = 'cookie-bar'
  bar.hidden = true
  bar.innerHTML = `
    <div class="shell cookie-bar__inner" role="region" data-i18n-aria="cookieConsent.settings">
      <p class="cookie-bar__text">
        <span data-i18n="cookieConsent.message"></span>
        <a href="/privacy.html" data-i18n="footer.privacy"></a>
      </p>
      <div class="cookie-bar__actions">
        <button type="button" class="cookie-bar__btn" data-cookie-choice="denied" data-i18n="cookieConsent.reject"></button>
        <button type="button" class="cookie-bar__btn cookie-bar__btn--primary" data-cookie-choice="granted" data-i18n="cookieConsent.accept"></button>
      </div>
    </div>`
  applyCommonI18n(t(locale), bar)
  return bar
}

/**
 * Mount the analytics consent bar and the footer "Cookie settings" entry.
 * No-op when the Google tag is absent (e.g. `vite dev`), so nothing asks for consent that is not used.
 */
export function mountCookieConsent(): void {
  const gtag = window.gtag
  if (typeof gtag !== 'function' || document.querySelector('.cookie-bar')) return

  const bar = createBar()
  document.body.appendChild(bar)

  bar.querySelectorAll<HTMLButtonElement>('[data-cookie-choice]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const choice = btn.dataset.cookieChoice === 'granted' ? 'granted' : 'denied'
      saveChoice(choice)
      gtag('consent', 'update', { analytics_storage: choice })
      bar.hidden = true
    })
  })

  document.querySelectorAll<HTMLButtonElement>('[data-cookie-settings]').forEach((btn) => {
    btn.hidden = false
    btn.addEventListener('click', () => {
      bar.hidden = false
    })
  })

  if (!readChoice()) bar.hidden = false
}
