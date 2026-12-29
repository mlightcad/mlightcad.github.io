/** Documentation and demo URLs used by the DWG Engine FAQ page. */
export interface DwgEngineFaqDocs {
  /** Install & register the proprietary DWG converter. */
  install: string
  /** Tianzheng DWG drawings guide. */
  tianzheng: string
  /** Self-hosted fonts and templates. */
  fonts: string
  /** Next.js server-side rendering demo repository. */
  nextjsDemo: string
  /** realdwg-web example running the commercial converter. */
  example: string
  /** CAD viewer demo. */
  viewer: string
  /** CAD editor demo. */
  editor: string
  /** Pricing section of the DWG Engine page. */
  pricing: string
}

const shared = {
  fonts: 'https://mlightcad.com/mlightcad/docs/development/self-hosted-fonts-and-templates.html',
  nextjsDemo: 'https://github.com/mlightcad/cad-viewer-nextjs-demo',
  example: 'https://mlightcad.com/realdwg-web-example/',
  viewer: 'https://mlightcad.com/cad-viewer.html',
  editor: 'https://mlightcad.com/cad-editor.html',
  pricing: 'https://mlightcad.com/dwg-engine.html#pricing',
}

/** Chinese documentation paths and commercial guide. */
export const dwgEngineFaqDocsZh: DwgEngineFaqDocs = {
  ...shared,
  install:
    'https://mlightcad.com/mlightcad/docs/zh/development/install-and-use-proprietary-dwg-converter.html',
  tianzheng:
    'https://mlightcad.com/mlightcad/docs/zh/development/supporting-tianzheng-dwg-drawings.html',
}

/** English documentation paths and commercial guide, also used by other locales. */
export const dwgEngineFaqDocsEn: DwgEngineFaqDocs = {
  ...shared,
  install:
    'https://mlightcad.com/mlightcad/docs/development/install-and-use-proprietary-dwg-converter.html',
  tianzheng:
    'https://mlightcad.com/mlightcad/docs/development/supporting-tianzheng-dwg-drawings.html',
}
