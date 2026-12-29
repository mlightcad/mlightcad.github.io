import { existsSync } from 'node:fs'
import { resolve } from 'node:path'
import type { Plugin } from 'vite'
import { defineConfig } from 'vite'
import { viteStaticCopy } from 'vite-plugin-static-copy'
import { COOKIE_CONSENT_KEY } from './src/cookie-consent-key'

/** Inlined into HTML exports; cad-editor defaults to `./assets/viewer-runtime.iife.js`. */
const VIEWER_RUNTIME_SRC = resolve(
  __dirname,
  'node_modules/@mlightcad/cad-html-plugin/dist/viewer-runtime.iife.js',
)
const hasViewerRuntime = existsSync(VIEWER_RUNTIME_SRC)
if (!hasViewerRuntime) {
  console.warn(
    '[mlightcad.github.io] viewer-runtime.iife.js not found — HTML export will embed a broken runtime. ' +
      'Ensure @mlightcad/cad-html-plugin is installed.',
  )
}

/** Serve unhashed /site-chrome.js in `vite dev` for satellite apps. */
function siteChromeDevAlias(): Plugin {
  return {
    name: 'site-chrome-dev-alias',
    configureServer(server) {
      server.middlewares.use((req, _res, next) => {
        const raw = req.url ?? ''
        const queryAt = raw.indexOf('?')
        const path = queryAt === -1 ? raw : raw.slice(0, queryAt)
        if (path === '/site-chrome.js') {
          const search = queryAt === -1 ? '' : raw.slice(queryAt)
          req.url = `/src/site-chrome.ts${search}`
        }
        next()
      })
    },
  }
}

/**
 * Vite extracts CSS from the JS entry and does not load it unless an HTML
 * page links the file. Inline that CSS so satellite pages get styles from
 * the single `/site-chrome.js` module.
 */
function siteChromeCssInject(): Plugin {
  return {
    name: 'site-chrome-css-inject',
    apply: 'build',
    generateBundle(_options, bundle) {
      const jsName = 'site-chrome.js'
      const js = bundle[jsName]
      if (!js || js.type !== 'chunk') {
        this.error('site-chrome.js was not emitted')
      }

      const cssNames = [...(js.viteMetadata?.importedCss ?? [])].filter((name) => name.includes('site-chrome'))
      const names = cssNames.length > 0 ? cssNames : Object.keys(bundle).filter((name) => name.endsWith('site-chrome.css'))
      if (names.length === 0) {
        this.error('site-chrome CSS was not emitted')
      }

      const cssText = names
        .map((name) => {
          const asset = bundle[name]
          if (!asset || asset.type !== 'asset') {
            this.error(`Missing CSS asset ${name}`)
          }
          return typeof asset.source === 'string' ? asset.source : new TextDecoder().decode(asset.source)
        })
        .join('\n')

      const snippet =
        '(()=>{if(document.querySelector("style[data-site-chrome]"))return;' +
        'const s=document.createElement("style");s.dataset.siteChrome="";' +
        `s.textContent=${JSON.stringify(cssText)};document.head.appendChild(s)})();`
      js.code = insertAfterModuleImports(js.code, snippet)

      for (const name of names) {
        if (!isReferencedElsewhere(bundle, name, jsName)) delete bundle[name]
      }
    },
  }
}

/** True when another output file still points at this CSS asset. */
function isReferencedElsewhere(
  bundle: Record<string, { type: string; code?: string; source?: string | Uint8Array; viteMetadata?: { importedCss?: Set<string> } }>,
  cssName: string,
  jsName: string,
): boolean {
  for (const [fileName, item] of Object.entries(bundle)) {
    if (fileName === jsName || fileName === cssName) continue
    if (item.type === 'chunk' && item.viteMetadata?.importedCss?.has(cssName)) return true
    const text = item.type === 'chunk' ? item.code ?? '' : typeof item.source === 'string' ? item.source : ''
    if (text.includes(cssName)) return true
  }
  return false
}

/** Insert `snippet` after the leading import declarations of a built module. */
function insertAfterModuleImports(code: string, snippet: string): string {
  const importRe = /import[\s\S]*?from\s*["'][^"']+["']\s*;|import\s*["'][^"']+["']\s*;/g
  let cursor = 0
  let match: RegExpExecArray | null
  while ((match = importRe.exec(code))) {
    if (match.index !== cursor && !/^\s*$/.test(code.slice(cursor, match.index))) break
    cursor = match.index + match[0].length
  }
  return code.slice(0, cursor) + snippet + code.slice(cursor)
}

const GOOGLE_TAG_ID = 'GTM-5LQ6JTQM'

/** EEA, UK, and Switzerland: analytics cookies wait for opt-in via the cookie bar. */
const OPT_IN_REGIONS = [
  'AT', 'BE', 'BG', 'HR', 'CY', 'CZ', 'DK', 'EE', 'FI', 'FR', 'DE', 'GR', 'HU', 'IE', 'IT', 'LV', 'LT',
  'LU', 'MT', 'NL', 'PL', 'PT', 'RO', 'SK', 'SI', 'ES', 'SE', 'IS', 'LI', 'NO', 'GB', 'CH',
]

/**
 * Consent Mode defaults must run before the Google tag loads; a stored choice from the cookie bar overrides them.
 * The trailing `gtm.js` event is what fires GTM's Page View / All Pages triggers.
 */
const GOOGLE_TAG_INIT = `window.dataLayer = window.dataLayer || [];
function gtag(){dataLayer.push(arguments);}
gtag('consent', 'default', {ad_storage: 'denied', ad_user_data: 'denied', ad_personalization: 'denied', analytics_storage: 'denied', region: ${JSON.stringify(OPT_IN_REGIONS)}});
gtag('consent', 'default', {ad_storage: 'denied', ad_user_data: 'denied', ad_personalization: 'denied', analytics_storage: 'granted'});
try {
  var choice = localStorage.getItem(${JSON.stringify(COOKIE_CONSENT_KEY)});
  if (choice === 'granted' || choice === 'denied') gtag('consent', 'update', {analytics_storage: choice});
} catch (e) {}
dataLayer.push({'gtm.start': new Date().getTime(), event: 'gtm.js'});`

const GOOGLE_TAG_HTML = `<script>${GOOGLE_TAG_INIT}</script>
    <script async src="https://www.googletagmanager.com/gtm.js?id=${GOOGLE_TAG_ID}"></script>`

/**
 * Inject the Google tag into every built page; skipped in `vite dev` so local visits are not counted.
 * Placed right after `<meta charset>`, which must stay within the first 1024 bytes of the document.
 */
function googleTag(): Plugin {
  return {
    name: 'google-tag',
    apply: 'build',
    transformIndexHtml(html) {
      const charset = /<meta\s+charset=[^>]*>/i
      if (!charset.test(html)) {
        throw new Error('google-tag: page is missing <meta charset>')
      }
      return html.replace(charset, (meta) => `${meta}\n    ${GOOGLE_TAG_HTML}`)
    },
  }
}

/**
 * Resolve Vite's `__vite-optional-peer-dep:…` placeholders for peers we do not
 * install (e.g. OneDrive / Google Drive). Without this, import-analysis fails
 * the Cad Editor page when prebundled `@mlightcad/cad-editor` hits a missing
 * optional peer.
 */
function stubOptionalPeerDeps(): Plugin {
  const prefix = '__vite-optional-peer-dep:'
  const virtualPrefix = '\0optional-peer:'
  return {
    name: 'stub-optional-peer-deps',
    resolveId(id) {
      if (!id.startsWith(prefix)) return null
      return virtualPrefix + id.slice(prefix.length)
    },
    load(id) {
      if (!id.startsWith(virtualPrefix)) return null
      // Side-effect CSS / lazy panels we do not ship: empty module is enough.
      return 'export default {};'
    },
  }
}

/**
 * Homepage entry must never eagerly load the CAD stack.
 * Lazy boundary: `import('./try-drawing/viewer')` in `src/try-drawing.ts`
 * (and `cad-viewer-app` on the Editor page).
 *
 * Do not put the whole viewer stack in `manualChunks` — that can pull the
 * Vite preload helper into a large chunk and make `main` statically import it.
 * A narrow geometry/pdf chunk below is OK and silences a Rollup circular
 * re-export warning from `@mlightcad/geometry-engine` + `pdf-renderer`.
 */
export default defineConfig({
  base: '/',
  /**
   * Prefer onnxruntime-web's non-bundle entry (`ort.min.mjs`) so the ~10MB
   * WASM is loaded from `vendor/onnxruntime/` via `wasmPaths`, not inlined
   * into a JS chunk as a base64 data URL (`ort.bundle.min.mjs`).
   */
  resolve: {
    conditions: ['onnxruntime-web-use-extern-wasm'],
  },
  build: {
    target: 'es2022',
    cssCodeSplit: true,
    // Do not inject modulepreload for lazy viewer / plugin chunks.
    modulePreload: false,
    rollupOptions: {
      input: {
        main: resolve(__dirname, 'index.html'),
        parser: resolve(__dirname, 'dwg-parser.html'),
        embed: resolve(__dirname, 'embed.html'),
        iframePlugin: resolve(__dirname, 'iframe-plugin.html'),
        cadViewer: resolve(__dirname, 'cad-viewer.html'),
        cadDiffViewer: resolve(__dirname, 'cad-diff-viewer.html'),
        cadEditor: resolve(__dirname, 'cad-editor.html'),
        mlightcadStudio: resolve(__dirname, 'mlightcad-studio.html'),
        tutorial: resolve(__dirname, 'tutorial.html'),
        terms: resolve(__dirname, 'terms.html'),
        privacy: resolve(__dirname, 'privacy.html'),
        refunds: resolve(__dirname, 'refunds.html'),
        licensePortal: resolve(__dirname, 'license-portal.html'),
        dwgEngine: resolve(__dirname, 'dwg-engine.html'),
        dwgEngineFaq: resolve(__dirname, 'dwg-engine-faq.html'),
        commercial: resolve(__dirname, 'commercial.html'),
        cadSdk: resolve(__dirname, 'cad-sdk.html'),
        aiCad: resolve(__dirname, 'ai-cad.html'),
        cadFlow: resolve(__dirname, 'cad-flow.html'),
        useCases: resolve(__dirname, 'use-cases.html'),
        mobileSolutions: resolve(__dirname, 'mobile-solutions.html'),
        benchmarks: resolve(__dirname, 'benchmarks.html'),
        siteChrome: resolve(__dirname, 'src/site-chrome.ts'),
      },
      output: {
        entryFileNames: (chunk) =>
          chunk.name === 'siteChrome' ? 'site-chrome.js' : 'assets/[name]-[hash].js',
        chunkFileNames: 'assets/[name]-[hash].js',
        assetFileNames: (asset) => {
          const names = 'names' in asset && Array.isArray(asset.names) ? asset.names : []
          const fileName = names[0] ?? asset.name ?? ''
          if (fileName.includes('siteChrome') || fileName.includes('site-chrome')) {
            return 'site-chrome[extname]'
          }
          return 'assets/[name]-[hash][extname]'
        },
        /**
         * Keep geometry-engine leaf + barrel modules with pdf-renderer so Rollup
         * does not split a circular re-export (`AcGeMatrix3d`) across chunks.
         * Also isolate Vue / Element Plus so idle prefetch can download them in
         * parallel with the cad-viewer app chunk (still lazy — not on first paint).
         */
        manualChunks(id) {
          if (
            id.includes('@mlightcad/geometry-engine') ||
            id.includes('@mlightcad/pdf-renderer')
          ) {
            return 'mlightcad-geometry'
          }
          // Match `vue` / `@vue/*` / `vue-i18n` without catching `@vueuse`.
          if (
            /node_modules[/\\]vue[/\\]/.test(id) ||
            /node_modules[/\\]\.pnpm[/\\]vue@/.test(id) ||
            /node_modules[/\\]vue-i18n[/\\]/.test(id) ||
            /node_modules[/\\]\.pnpm[/\\]vue-i18n@/.test(id) ||
            /node_modules[/\\]@vue[/\\]/.test(id) ||
            /node_modules[/\\]\.pnpm[/\\]@vue\+/.test(id)
          ) {
            return 'vue-vendor'
          }
          if (
            /node_modules[/\\]element-plus[/\\]/.test(id) ||
            /node_modules[/\\]\.pnpm[/\\]element-plus@/.test(id) ||
            id.includes('@element-plus')
          ) {
            return 'element-plus'
          }
        },
      },
    },
  },
  optimizeDeps: {
    // Prebundling rewrites import.meta.url into .vite/deps, so the companion
    // `import(new URL('./dwg-parser-main.js', import.meta.url))` resolves to a
    // missing file. Serve the package from node_modules instead (prod build OK).
    exclude: ['@mlightcad/dwg-converter'],
    esbuildOptions: {
      // Match `resolve.conditions` so dep prebundling also picks ort.min.mjs.
      conditions: ['onnxruntime-web-use-extern-wasm'],
    },
    // Keep cad-editor peers discoverable so optional CSS/JS imports resolve
    // instead of becoming broken `__vite-optional-peer-dep:` placeholders.
    include: [
      '@mlightcad/cad-editor',
      '@mlightcad/cad-agent-plugin',
      '@mlightcad/cad-html-plugin',
      '@mlightcad/cad-llm-plugin',
      '@mlightcad/cad-paddleocr-plugin',
      '@mlightcad/cad-pdf-plugin',
      '@mlightcad/cad-svg-plugin',
    ],
  },
  server: {
    cors: true,
  },
  preview: {
    cors: true,
  },
  plugins: [
    stubOptionalPeerDeps(),
    siteChromeDevAlias(),
    siteChromeCssInject(),
    googleTag(),
    viteStaticCopy({
      targets: [
        {
          // CJK codepage tables for main-thread DWG parsing.
          src: './node_modules/@mlightcad/dwg-converter/dist/dwg-codepage-*.bin',
          dest: 'assets',
        },
        {
          // ONNX Runtime wasm for local PaddleOCR (`wasmPaths: ./vendor/onnxruntime/`).
          src: './node_modules/onnxruntime-web/dist/ort-wasm*',
          dest: 'vendor/onnxruntime',
        },
        // Required for CAD Editor / Viewer HTML export (`chtml`). Without this,
        // fetch falls through to the SPA index.html and the export embeds HTML
        // as JS → Uncaught SyntaxError: Unexpected token '<'.
        ...(hasViewerRuntime
          ? [
              {
                // vite-plugin-static-copy globs with tinyglobby, which treats
                // `\` as an escape char — pass a POSIX-style absolute path.
                src: VIEWER_RUNTIME_SRC.replaceAll('\\', '/'),
                dest: 'assets',
              },
            ]
          : []),
      ],
    }),
  ],
})
