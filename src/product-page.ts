import './styles/main.css'
import { scrambleText, setupPageFX } from './fx'
import { cadViewerDocsUrl, t } from './i18n'
import { applyPageMeta } from './seo'
import { mountShell, type SitePage } from './shell'
import {
  applyCommonI18n,
  locale,
  observeReveals,
  setupLocaleToggle,
  setupNav,
  setupWebGL,
} from './shared'

/** Marketing product pages that share the homepage nav shell. */
export type ProductPageId =
  | 'commercial'
  | 'cad-sdk'
  | 'use-cases'
  | 'benchmarks'
  | 'ai-cad'
  | 'cad-flow'
  | 'mobile-solutions'

function listHtml(items: string[]): string {
  return `<ul class="doc-list doc-list--split">${items.map((item) => `<li>${item}</li>`).join('')}</ul>`
}

function renderCommercial(): string {
  const p = t(locale).commercial
  const rows = p.rows
    .map(
      (row) =>
        `<tr><th scope="row">${row.capability}</th><td>${row.open}</td><td>${row.commercial}</td></tr>`,
    )
    .join('')
  return [
    `<section class="section" id="compare"><div class="shell">`,
    `<p class="eyebrow reveal">${p.tableTitle}</p>`,
    `<h2 class="section__title reveal">${p.tableTitle}</h2>`,
    `<p class="section__lead reveal">${p.tableLead}</p>`,
    `<div class="doc-table-wrap reveal"><table class="doc-table">`,
    `<thead><tr><th>${p.colCapability}</th><th>${p.colOpen}</th><th>${p.colCommercial}</th></tr></thead>`,
    `<tbody>${rows}</tbody></table></div>`,
    `<p class="doc-note reveal">${p.note}</p>`,
    `</div></section>`,
    `<section class="section" id="cta"><div class="shell">`,
    `<h2 class="section__title reveal">${p.ctaTitle}</h2>`,
    `<p class="section__lead reveal">${p.ctaLead}</p>`,
    `<div class="hero__ctas reveal">`,
    `<a class="btn btn--primary btn--glow" href="${p.pricingHref}">${p.pricingCta}</a>`,
    `<a class="btn btn--ghost" href="${p.engineHref}">${p.engineCta}</a>`,
    `</div></div></section>`,
  ].join('\n')
}

/** Resolve homepage product/resource icon for a CAD SDK integration path. */
function cadSdkPathIcon(id: string): string {
  const folder = id === 'iframe-plugin' ? 'resources' : 'products'
  return `/assets/${folder}/${id}.svg`
}

function renderCadSdk(): string {
  const p = t(locale).cadSdk
  const paths = p.paths
    .map((pathItem) => {
      const icon = cadSdkPathIcon(pathItem.id)
      return [
        `<article class="path-card path-card--icon">`,
        `  <img class="path-card__icon" src="${icon}" alt="" width="48" height="48" loading="lazy" decoding="async" />`,
        `  <div class="path-card__copy">`,
        `    <h3>${pathItem.title}</h3>`,
        `    <p>${pathItem.body}</p>`,
        `    <p><a class="btn btn--ghost" href="${pathItem.href}">${pathItem.cta}</a></p>`,
        `  </div>`,
        `</article>`,
      ].join('')
    })
    .join('')
  return [
    `<section class="section" id="embed"><div class="shell">`,
    `<p class="eyebrow reveal">${p.embedTitle}</p>`,
    `<h2 class="section__title reveal">${p.embedTitle}</h2>`,
    `<p class="section__lead reveal">${p.embedLead}</p>`,
    `<pre class="code-block reveal"><code>${p.embedSnippet.replace(/</g, '&lt;')}</code></pre>`,
    `<h3 class="reveal">${p.npmTitle}</h3>`,
    `<pre class="code-block reveal"><code>${p.npmSnippet}</code></pre>`,
    `</div></section>`,
    `<section class="section" id="capabilities"><div class="shell">`,
    `<h2 class="section__title reveal">${p.capabilitiesTitle}</h2>`,
    `<div class="reveal">${listHtml(p.capabilities)}</div>`,
    `</div></section>`,
    `<section class="section" id="paths"><div class="shell">`,
    `<h2 class="section__title reveal">${p.pathsTitle}</h2>`,
    `<p class="section__lead reveal">${p.pathsLead}</p>`,
    `<div class="path-grid reveal">${paths}</div>`,
    `</div></section>`,
  ].join('\n')
}

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
}

/** Icon path for a use-case industry or architecture card. */
function useCaseIcon(id: string): string {
  return `/assets/user-cases/${id}.svg`
}

function renderUseCases(): string {
  const p = t(locale).useCases
  const cards = p.cases
    .map((c) => {
      const icon = useCaseIcon(c.id)
      return [
        `<article class="path-card path-card--icon" id="${escapeHtml(c.id)}">`,
        `<img class="path-card__icon" src="${escapeHtml(icon)}" alt="" width="48" height="48" loading="lazy" decoding="async" />`,
        `<div class="path-card__copy">`,
        `<h3>${escapeHtml(c.title)}</h3>`,
        `<p>${escapeHtml(c.body)}</p>`,
        `</div>`,
        `</article>`,
      ].join('')
    })
    .join('')
  return [
    `<section class="section" id="cases"><div class="shell">`,
    `<div class="path-grid reveal">${cards}</div>`,
    `</div></section>`,
  ].join('\n')
}

/** Resolve 48px icon for a CAD Flow capability card. */
function cadFlowCardIcon(id: string): string {
  return `/assets/cad-flow/${id}.svg`
}

function renderCadFlow(): string {
  const p = t(locale).cadFlow
  const pain = p.painItems
    .map(
      (item) =>
        `<article class="path-card"><h3>${escapeHtml(item.title)}</h3><p>${escapeHtml(item.body)}</p></article>`,
    )
    .join('')
  const capabilities = p.capabilities
    .map((item) => {
      const icon = cadFlowCardIcon(item.id)
      return [
        `<article class="path-card path-card--icon" id="${escapeHtml(item.id)}">`,
        `  <img class="path-card__icon" src="${icon}" alt="" width="48" height="48" loading="lazy" decoding="async" />`,
        `  <div class="path-card__copy">`,
        `    <h3>${escapeHtml(item.title)}</h3>`,
        `    <p>${escapeHtml(item.body)}</p>`,
        `    <p class="doc-note">${escapeHtml(item.outcome)}</p>`,
        `  </div>`,
        `</article>`,
      ].join('')
    })
    .join('')
  const difference = p.differenceItems
    .map(
      (item) =>
        `<article class="path-card"><h3>${escapeHtml(item.title)}</h3><p>${escapeHtml(item.body)}</p></article>`,
    )
    .join('')
  return [
    `<section class="section" id="pain"><div class="shell">`,
    `<p class="eyebrow reveal">${escapeHtml(p.painEyebrow)}</p>`,
    `<h2 class="section__title reveal">${escapeHtml(p.painTitle)}</h2>`,
    `<p class="section__lead reveal">${escapeHtml(p.painLead)}</p>`,
    `<div class="path-grid reveal">${pain}</div>`,
    `</div></section>`,
    `<section class="section" id="capabilities"><div class="shell">`,
    `<p class="eyebrow reveal">${escapeHtml(p.capabilitiesEyebrow)}</p>`,
    `<h2 class="section__title reveal">${escapeHtml(p.capabilitiesTitle)}</h2>`,
    `<p class="section__lead reveal">${escapeHtml(p.capabilitiesLead)}</p>`,
    `<div class="path-grid reveal">${capabilities}</div>`,
    `</div></section>`,
    `<section class="section" id="difference"><div class="shell">`,
    `<h2 class="section__title reveal">${escapeHtml(p.differenceTitle)}</h2>`,
    `<p class="section__lead reveal">${escapeHtml(p.differenceLead)}</p>`,
    `<div class="path-grid reveal">${difference}</div>`,
    `</div></section>`,
    `<section class="section" id="cta"><div class="shell">`,
    `<h2 class="section__title reveal">${escapeHtml(p.ctaTitle)}</h2>`,
    `<p class="section__lead reveal">${escapeHtml(p.ctaLead)}</p>`,
    `<div class="hero__ctas reveal">`,
    `<a class="btn btn--primary btn--glow" href="${escapeHtml(p.ctaPrimaryHref)}" target="_blank" rel="noopener">${escapeHtml(p.ctaPrimary)}</a>`,
    `<a class="btn btn--ghost" href="${escapeHtml(p.ctaSecondaryHref)}">${escapeHtml(p.ctaSecondary)}</a>`,
    `</div>`,
    `</div></section>`,
  ].join('\n')
}

/** Resolve icon for a mobile-solutions pillar card. */
function mobileSolutionsIcon(id: string): string {
  if (id === 'prerender') return '/assets/user-cases/server-prerender.svg'
  return `/assets/mobile-solutions/${id}.svg`
}

function renderMobileSolutions(): string {
  const p = t(locale).mobileSolutions
  const pillars = p.pillars
    .map((pillar) => {
      const icon = mobileSolutionsIcon(pillar.id)
      const points = pillar.points.map((item) => `<li>${escapeHtml(item)}</li>`).join('')
      const links = pillar.links
        .map((link) => {
          const href = link.docsPath
            ? cadViewerDocsUrl(link.docsPath, locale)
            : (link.href ?? '#')
          return `<a class="btn btn--ghost" href="${escapeHtml(href)}" target="_blank" rel="noopener">${escapeHtml(link.label)}</a>`
        })
        .join('')
      return [
        `<article class="path-card path-card--icon" id="${escapeHtml(pillar.id)}">`,
        `  <img class="path-card__icon" src="${escapeHtml(icon)}" alt="" width="48" height="48" loading="lazy" decoding="async" />`,
        `  <div class="path-card__copy">`,
        `    <h3>${escapeHtml(pillar.title)}</h3>`,
        `    <p>${escapeHtml(pillar.body)}</p>`,
        `    <ul class="render-points">${points}</ul>`,
        `    <div class="hero__ctas render-actions">${links}</div>`,
        `  </div>`,
        `</article>`,
      ].join('')
    })
    .join('')
  return [
    `<section class="section" id="pillars"><div class="shell">`,
    `<p class="eyebrow reveal">${escapeHtml(p.pillarsEyebrow)}</p>`,
    `<h2 class="section__title reveal">${escapeHtml(p.pillarsTitle)}</h2>`,
    `<p class="section__lead reveal">${escapeHtml(p.pillarsLead)}</p>`,
    `<div class="path-grid reveal">${pillars}</div>`,
    `</div></section>`,
    `<section class="section" id="cta"><div class="shell">`,
    `<h2 class="section__title reveal">${escapeHtml(p.ctaTitle)}</h2>`,
    `<p class="section__lead reveal">${escapeHtml(p.ctaLead)}</p>`,
    `<div class="hero__ctas reveal">`,
    `<a class="btn btn--primary btn--glow" href="${escapeHtml(p.ctaPrimaryHref)}" target="_blank" rel="noopener">${escapeHtml(p.ctaPrimary)}</a>`,
    `<a class="btn btn--ghost" href="${escapeHtml(p.ctaSecondaryHref)}">${escapeHtml(p.ctaSecondary)}</a>`,
    `</div></div></section>`,
  ].join('\n')
}

/** Resolve 48px icon for an AI solutions scenario or workflow card. */
function aiCadCardIcon(id: string): string {
  if (id === 'in-app') return '/assets/products/ai-cad.svg'
  return `/assets/ai-cad/${id}.svg`
}

function renderAiCad(): string {
  const p = t(locale).aiCad
  const pain = p.painItems
    .map(
      (item) =>
        `<article class="path-card"><h3>${escapeHtml(item.title)}</h3><p>${escapeHtml(item.body)}</p></article>`,
    )
    .join('')
  const scenarios = p.scenarios
    .map((item) => {
      const icon = aiCadCardIcon(item.id)
      return [
        `<article class="path-card path-card--icon" id="${escapeHtml(item.id)}">`,
        `  <img class="path-card__icon" src="${icon}" alt="" width="48" height="48" loading="lazy" decoding="async" />`,
        `  <div class="path-card__copy">`,
        `    <h3>${escapeHtml(item.title)}</h3>`,
        `    <p>${escapeHtml(item.body)}</p>`,
        `    <p class="doc-note">${escapeHtml(item.outcome)}</p>`,
        `  </div>`,
        `</article>`,
      ].join('')
    })
    .join('')
  const ways = p.ways
    .map((item) => {
      const icon = aiCadCardIcon(item.id)
      const external = item.href.startsWith('http')
      return [
        `<article class="path-card path-card--icon" id="${escapeHtml(item.id)}">`,
        `  <img class="path-card__icon" src="${icon}" alt="" width="48" height="48" loading="lazy" decoding="async" />`,
        `  <div class="path-card__copy">`,
        `    <h3>${escapeHtml(item.title)}</h3>`,
        `    <p>${escapeHtml(item.body)}</p>`,
        `    <p><a class="btn btn--ghost" href="${escapeHtml(item.href)}"${external ? ' target="_blank" rel="noopener"' : ''}>${escapeHtml(item.cta)}</a></p>`,
        `  </div>`,
        `</article>`,
      ].join('')
    })
    .join('')
  const difference = p.differenceItems
    .map(
      (item) =>
        `<article class="path-card"><h3>${escapeHtml(item.title)}</h3><p>${escapeHtml(item.body)}</p></article>`,
    )
    .join('')
  return [
    `<section class="section" id="pain"><div class="shell">`,
    `<p class="eyebrow reveal">${escapeHtml(p.painEyebrow)}</p>`,
    `<h2 class="section__title reveal">${escapeHtml(p.painTitle)}</h2>`,
    `<p class="section__lead reveal">${escapeHtml(p.painLead)}</p>`,
    `<div class="path-grid reveal">${pain}</div>`,
    `</div></section>`,
    `<section class="section" id="scenarios"><div class="shell">`,
    `<p class="eyebrow reveal">${escapeHtml(p.scenariosEyebrow)}</p>`,
    `<h2 class="section__title reveal">${escapeHtml(p.scenariosTitle)}</h2>`,
    `<p class="section__lead reveal">${escapeHtml(p.scenariosLead)}</p>`,
    `<div class="path-grid reveal">${scenarios}</div>`,
    `</div></section>`,
    `<section class="section" id="ways"><div class="shell">`,
    `<p class="eyebrow reveal">${escapeHtml(p.waysEyebrow)}</p>`,
    `<h2 class="section__title reveal">${escapeHtml(p.waysTitle)}</h2>`,
    `<p class="section__lead reveal">${escapeHtml(p.waysLead)}</p>`,
    `<div class="path-grid reveal">${ways}</div>`,
    `</div></section>`,
    `<section class="section" id="difference"><div class="shell">`,
    `<h2 class="section__title reveal">${escapeHtml(p.differenceTitle)}</h2>`,
    `<p class="section__lead reveal">${escapeHtml(p.differenceLead)}</p>`,
    `<div class="path-grid reveal">${difference}</div>`,
    `</div></section>`,
    `<section class="section" id="cta"><div class="shell">`,
    `<h2 class="section__title reveal">${escapeHtml(p.ctaTitle)}</h2>`,
    `<p class="section__lead reveal">${escapeHtml(p.ctaLead)}</p>`,
    `<div class="hero__ctas reveal">`,
    `<a class="btn btn--primary btn--glow" href="${escapeHtml(p.ctaPrimaryHref)}" target="_blank" rel="noopener">${escapeHtml(p.ctaPrimary)}</a>`,
    `<a class="btn btn--ghost" href="${escapeHtml(p.ctaSecondaryHref)}">${escapeHtml(p.ctaSecondary)}</a>`,
    `<a class="btn btn--ghost" href="${escapeHtml(p.ctaDevHref)}" target="_blank" rel="noopener">${escapeHtml(p.ctaDevLabel)}</a>`,
    `</div>`,
    `</div></section>`,
  ].join('\n')
}

function renderBenchmarks(): string {
  const p = t(locale).benchmarks
  const pillars = p.pillars
    .map(
      (item) =>
        `<article class="path-card"><h3>${escapeHtml(item.title)}</h3><p>${escapeHtml(item.body)}</p></article>`,
    )
    .join('')
  const evidence = p.evidenceItems
    .map((item) => {
      const copy = [
        `<div class="evidence-split__copy">`,
        `<h3>${escapeHtml(item.title)}</h3>`,
        `<p>${escapeHtml(item.body)}</p>`,
      ]
      if (item.tableSummary) {
        copy.push(`<p class="memory-note">${escapeHtml(item.tableSummary)}</p>`)
      }
      if (item.note) {
        copy.push(`<p class="doc-note">${escapeHtml(item.note)}</p>`)
      }
      copy.push(`</div>`)

      const side: string[] = [`<div class="evidence-split__side">`]
      if (item.tableHeaders && item.tableRows?.length) {
        const head = item.tableHeaders
          .map((label) => `<th scope="col">${escapeHtml(label)}</th>`)
          .join('')
        const rows = item.tableRows
          .map(
            (row) =>
              `<tr><td>${escapeHtml(row.viewer)}</td><td>${escapeHtml(row.memory)}</td></tr>`,
          )
          .join('')
        side.push(`<div class="feature__memory">`)
        if (item.tableCaption) {
          side.push(`<h4>${escapeHtml(item.tableCaption)}</h4>`)
        }
        side.push(
          `<table class="memory"><thead><tr>${head}</tr></thead><tbody>${rows}</tbody></table>`,
        )
        side.push(`</div>`)
      }
      side.push(`</div>`)

      return [
        `<article class="evidence-split">`,
        copy.join(''),
        side.join(''),
        `</article>`,
      ].join('')
    })
    .join('')
  return [
    `<section class="section" id="architecture"><div class="shell">`,
    `<p class="eyebrow reveal">${escapeHtml(p.architectureTitle)}</p>`,
    `<h2 class="section__title reveal">${escapeHtml(p.architectureTitle)}</h2>`,
    `<p class="section__lead reveal">${escapeHtml(p.architectureLead)}</p>`,
    `<div class="path-grid reveal">${pillars}</div>`,
    `</div></section>`,
    `<section class="section" id="evidence"><div class="shell">`,
    `<h2 class="section__title reveal">${escapeHtml(p.evidenceTitle)}</h2>`,
    `<p class="section__lead reveal">${escapeHtml(p.evidenceLead)}</p>`,
    `<div class="evidence-grid reveal">${evidence}</div>`,
    `<p class="doc-note reveal">${escapeHtml(p.caveat)}</p>`,
    `</div></section>`,
    `<section class="section" id="cta"><div class="shell">`,
    `<h2 class="section__title reveal">${escapeHtml(p.ctaTitle)}</h2>`,
    `<p class="section__lead reveal">${escapeHtml(p.ctaLead)}</p>`,
    `<div class="hero__ctas reveal">`,
    `<a class="btn btn--primary btn--glow" href="${escapeHtml(p.primaryHref)}" target="_blank" rel="noopener">${escapeHtml(p.primaryCta)}</a>`,
    `<a class="btn btn--ghost" href="${escapeHtml(p.secondaryHref)}">${escapeHtml(p.secondaryCta)}</a>`,
    `</div></div></section>`,
  ].join('\n')
}

const renderers: Record<ProductPageId, () => string> = {
  commercial: renderCommercial,
  'cad-sdk': renderCadSdk,
  'use-cases': renderUseCases,
  benchmarks: renderBenchmarks,
  'ai-cad': renderAiCad,
  'cad-flow': renderCadFlow,
  'mobile-solutions': renderMobileSolutions,
}

const metaKeys: Record<
  ProductPageId,
  | 'commercial'
  | 'cadSdk'
  | 'useCases'
  | 'benchmarks'
  | 'aiCad'
  | 'cadFlow'
  | 'mobileSolutions'
> = {
  commercial: 'commercial',
  'cad-sdk': 'cadSdk',
  'use-cases': 'useCases',
  benchmarks: 'benchmarks',
  'ai-cad': 'aiCad',
  'cad-flow': 'cadFlow',
  'mobile-solutions': 'mobileSolutions',
}

const paths: Record<ProductPageId, string> = {
  commercial: '/commercial.html',
  'cad-sdk': '/cad-sdk.html',
  'use-cases': '/use-cases.html',
  benchmarks: '/benchmarks.html',
  'ai-cad': '/ai-cad.html',
  'cad-flow': '/cad-flow.html',
  'mobile-solutions': '/mobile-solutions.html',
}

/** Boot a shared marketing product page. */
export function mountProductPage(page: ProductPageId): void {
  const applyI18n = (): void => {
    const dict = t(locale)
    const copy = dict[metaKeys[page]]
    applyPageMeta({
      title: copy.metaTitle,
      description: copy.metaDescription,
      keywords: copy.metaKeywords,
      locale,
      path: paths[page],
    })
    applyCommonI18n(dict)

    const body = document.querySelector('[data-page-body]')
    if (body) body.innerHTML = renderers[page]()

    const scramble = document.querySelector<HTMLElement>('[data-scramble]')
    if (scramble && 'eyebrow' in copy && typeof copy.eyebrow === 'string') {
      window.setTimeout(() => scrambleText(scramble, copy.eyebrow), 450)
    }
    observeReveals()
  }

  mountShell(page as SitePage)
  applyI18n()
  setupLocaleToggle(() => applyI18n())
  setupNav()
  setupPageFX({ boot: false })
  void setupWebGL()
}
