import './styles/main.css'
import { scrambleText, setupPageFX } from './fx'
import { t } from './i18n'
import { dwgEngineFaqCopies, dwgEngineFaqZh } from './i18n/dwgEngineFaq'
import { applyPageMeta } from './seo'
import { mountShell } from './shell'
import {
  applyCommonI18n,
  locale,
  observeReveals,
  setupLocaleToggle,
  setupNav,
  setupWebGL,
} from './shared'

/** Active FAQ copy; locales without a translation fall back to Chinese. */
function faqCopy() {
  return dwgEngineFaqCopies[locale] ?? dwgEngineFaqZh
}

/** Replace the text/href of an optional element. */
function setText(selector: string, value: string): void {
  const el = document.querySelector<HTMLElement>(selector)
  if (el) el.textContent = value
}

/** Render the FAQ groups, table of contents, and closing links. */
function renderBody(): void {
  const root = document.querySelector('[data-faq-body]')
  if (!root) return
  const copy = faqCopy()

  const toc = copy.groups
    .map((group) => `<a href="#${group.id}">${group.title}</a>`)
    .join('')

  const groups = copy.groups
    .map((group) => {
      const items = group.items
        .map((item) => `<details class="faq"><summary>${item.q}</summary><p>${item.a}</p></details>`)
        .join('')
      return [
        `<section class="doc-block reveal" id="${group.id}">`,
        `<h2>${group.title}</h2>`,
        `<div class="faq-list">${items}</div>`,
        `</section>`,
      ].join('\n')
    })
    .join('\n')

  const related = copy.related
    .map((link) => {
      const external = link.href.startsWith('http')
      const attrs = external ? ' target="_blank" rel="noopener"' : ''
      return [
        `<a class="product-card" href="${link.href}"${attrs}>`,
        `<img class="product-card__icon" src="${link.icon}" alt="" width="48" height="48" loading="lazy" decoding="async" />`,
        `<div class="product-card__copy"><strong>${link.name}</strong><span>${link.desc}</span></div>`,
        `</a>`,
      ].join('')
    })
    .join('')

  root.innerHTML = [
    `<nav class="faq-nav reveal" aria-label="${copy.tocLabel}">`,
    `<span class="faq-nav__label">${copy.tocLabel}</span>`,
    toc,
    `</nav>`,
    groups,
    `<section class="doc-block doc-block--closing reveal" id="more">`,
    `<h2>${copy.relatedTitle}</h2>`,
    `<div class="resource-grid">${related}</div>`,
    `<p class="doc-note">${copy.disclaimer}</p>`,
    `<p class="doc-cta doc-cta--row">`,
    `<a class="btn btn--primary btn--glow" href="${copy.buyHref}">${copy.buyCta}</a>`,
    `<a class="btn btn--ghost" href="${copy.backHref}">${copy.backCta}</a>`,
    `</p>`,
    `</section>`,
  ].join('\n')
}

/** Sections are injected after load; restore deep links like #licensing. */
function scrollToHash(): void {
  const id = decodeURIComponent(location.hash.replace(/^#/, ''))
  const target = id ? document.getElementById(id) : null
  if (!target) return
  // Instant jumps: the browser may still be restoring a previous offset while
  // smooth scrolling here would be cancelled mid-flight.
  const jump = (): void => target.scrollIntoView({ behavior: 'instant', block: 'start' })
  requestAnimationFrame(jump)
  window.setTimeout(jump, 400)
}

/** Apply locale to meta tags, nav, hero, and FAQ body. */
function applyI18n(): void {
  const copy = faqCopy()
  const dict = t(locale)

  applyPageMeta({
    title: copy.metaTitle,
    description: copy.metaDescription,
    keywords: copy.metaKeywords,
    locale,
    path: '/dwg-engine-faq.html',
  })

  applyCommonI18n(dict)

  setText('[data-faq-eyebrow]', copy.eyebrow)
  setText('[data-faq-title]', copy.title)
  setText('[data-faq-lead]', copy.lead)
  setText('[data-faq-buy]', copy.buyCta)
  setText('[data-faq-contact]', copy.contactCta)

  const buy = document.querySelector<HTMLAnchorElement>('[data-faq-buy]')
  if (buy) buy.href = copy.buyHref
  const contact = document.querySelector<HTMLAnchorElement>('[data-faq-contact]')
  if (contact) contact.href = copy.contactHref
  const image = document.querySelector<HTMLImageElement>('[data-faq-image]')
  if (image) image.alt = copy.imageAlt

  renderBody()

  const scrambleEl = document.querySelector<HTMLElement>('[data-scramble]')
  window.setTimeout(() => scrambleText(scrambleEl, copy.eyebrow), 450)
  observeReveals()
  scrollToHash()
}

mountShell('dwg-engine')
// Deep links target sections that only exist after the body renders.
if ('scrollRestoration' in history) history.scrollRestoration = 'manual'
applyI18n()
setupLocaleToggle(() => applyI18n())
setupNav()
setupPageFX()
void setupWebGL()
