import type { DwgEngineFaqCopy } from './dwgEngineFaq'
import { dwgEngineFaqDocsEn as DOCS } from './dwgEngineFaqDocs'

/** English copy for the standalone DWG Engine FAQ page. */
export const dwgEngineFaqEn: DwgEngineFaqCopy = {
  metaTitle: 'DWG Engine FAQ – Licensing, Pricing, Trial & Integration | MLightCAD',
  metaDescription:
    'Answers to the most common DWG Engine questions: whether a license is tied to a legal entity or a product, white-label and closed-source distribution, perpetual licenses and upgrade packages, trial policy, Node.js server-side integration, Tianzheng and 3D solid support, and GPL compliance boundaries.',
  metaKeywords:
    'DWG Engine FAQ, DWG parser licensing, white-label CAD license, perpetual license, LibreDWG alternative, Tianzheng DWG, Node.js DWG parsing, GPL compliance',
  eyebrow: 'FAQ',
  title: 'DWG Engine FAQ',
  lead: 'The questions customers ask most about license scope, pricing and upgrades, trial policy, technical integration, and GPL compliance. If your question is not answered here, email us directly.',
  buyCta: 'Buy perpetual license',
  buyHref: '/dwg-engine.html#pricing',
  contactCta: 'Email us',
  contactHref: 'mailto:support@mlightcad.com?subject=DWG%20Engine%20FAQ',
  tocLabel: 'Quick navigation',
  backCta: 'Back to the DWG Engine page',
  backHref: '/dwg-engine.html',
  disclaimer:
    'Note: the following summarizes our license terms and the current state of the product. It is not legal advice; the License file shipped with the package governs in all cases. For major decisions that involve a compliance judgement, please also consult your legal team.',
  groups: [
    {
      id: 'basics',
      title: 'Product & capabilities',
      items: [
        {
          q: 'What is DWG Engine, and how does it differ from the open-source LibreDWG stack?',
          a: 'DWG Engine is a commercial DWG parsing and conversion engine for web, Node.js, desktop, and mobile. It ships as the pre-built npm package <code>@mlightcad/dwg-converter</code> (compiled / bundled, source code not included). It is a commercial alternative to the LibreDWG stack: lower memory usage, support for larger DWG files, more accurate parsing of production drawings, and it keeps the rest of MLightCAD pure MIT once GPL dependencies are removed.',
        },
        {
          q: 'Which platforms are supported?',
          a: 'Web browsers, Node.js on the server (no browser or Web Worker required), Windows desktop applications, and mobile platforms such as iOS / Android (embedded inside a closed-source app). The license makes no distinction between platforms.',
        },
        {
          q: 'Will the parser output force me to change my rendering code or plugins?',
          a: 'No. It registers as an <code>AcDbDatabaseConverter</code> through <code>AcDbDatabaseConverterManager</code>, exactly the same path as LibreDWG. The output conforms to the MIT-licensed <code>@mlightcad/data-model</code>, so rendering, plugins, and higher-level features stay unchanged.',
        },
        {
          q: 'Which DWG versions are supported?',
          a: 'AutoCAD R13 (AC1012) through R2018–2025 in the AC1032 format, covering R13 / R14, R2000, R2004, R2007, R2010, R2013, and R2018. Older R1.40–R12 files (AC1.40, AC2.10, AC1002–AC1009) are handled by a separate pre-R13 reader that decodes common entities such as lines, points, circles, arcs, text, polylines, block references, SOLID/TRACE, dimensions, 3D lines / 3D faces, and viewports.',
        },
        {
          q: 'Are 3D solids supported?',
          a: 'Yes: 3DSOLID, REGION, BODY, SURFACE (planar / extruded / revolved / lofted / swept), and MESH (SubD meshes). Solids are parsed from ACIS data into vertices, edges, and faces: edges are drawn as a wireframe first; planar and conical face boundaries are then tessellated and displayed as a shaded mesh. If a given face type is not supported yet (spheres, tori, spline surfaces, and so on), the whole solid falls back to an edge wireframe; SAT text on its own also falls back to a wireframe; when nothing can be parsed, a bounding box is used instead. Note that this is parsing and display only; it does not include solid modeling, boolean operations, or solid editing.',
        },
        {
          q: 'Are Tianzheng architectural drawings supported?',
          a: `Yes, and you do not have to convert the drawing to T3 first. The converter decodes Tianzheng TCH_* / TH_* / TDb* (AEC_* / IAEC_*) custom entities directly, and also decodes Tianzheng data streams wrapped in ACAD_PROXY_ENTITY, covering the T5/T6/T7/T8/T20/T30 format generations (R2000 and later) with plaintext, XOR (0x02–0x08), TgDataEncrypt (0xDF), and GUID-key (0x0A) encrypted streams. The result is semantic entities rather than proxy entities: walls, door and window openings, rooms / spaces, title blocks, outlines, stairs, sloped roofs, floor slabs, paths, dimensions and radial dimensions, elevations, drawing titles, coordinates, and plumbing / HVAC / electrical pipe segments and equipment. If an individual custom class or a damaged record cannot be decoded semantically, it automatically falls back to the proxy graphics embedded in the drawing. The documented workflow of converting the drawing to T3 and then opening it also still works: <a href="${DOCS.tianzheng}" target="_blank" rel="noopener">Support for Tianzheng DWG drawings</a>.`,
        },
      ],
    },
    {
      id: 'licensing',
      title: 'License scope & business model',
      items: [
        {
          q: 'Is the license tied to a company or to a product?',
          a: 'To a legal entity, not to a product. One commercial license per legal entity lets you integrate DWG Engine into any number of your own products on any platform: web, desktop, mobile, SaaS, AI Agent, and others, and ship it to your own customers with those products.',
        },
        {
          q: 'How many users, tenants, projects, or files does one license cover?',
          a: 'None of them are limited. No royalties, no per-seat or per-file fees, and no usage caps.',
        },
        {
          q: 'Can we white-label / OEM it? Must MLightCAD branding appear?',
          a: 'Yes, and at no extra cost. You can use your own product name, trademark, logo, and visual design, rework the interface, add your own CAD commands and business features, and ship an independent installer for sale without any MLightCAD logo appearing.',
        },
        {
          q: 'Can we sell a complete CAD application under our own brand?',
          a: 'Yes. Using the parser as an embedded component of a complete CAD application and selling that application as a standalone commercial product is fine. The only restriction is this: you may not redistribute or resell the parser itself as a standalone DWG parsing library or SDK.',
        },
        {
          q: 'Do we have to open-source our application?',
          a: 'No. The license allows embedding and redistribution inside a closed-source application (desktop, mobile, or web), as well as use in SaaS, on-premise, and white-labeled environments. The open-source MLightCAD components you use remain under their own licenses (MIT for the core stack).',
        },
        {
          q: 'Can we ship it with our own installer or client? We release many versions continuously - does the license still hold?',
          a: 'Yes. Any delivery format works, including desktop installers (Windows, macOS, Linux), mobile apps, internal / offline deployment packages, and Docker images, with no separate notification or extra fee. Continuous version releases do not affect the validity of the license either: it is perpetual and does not expire with application releases.',
        },
        {
          q: 'Can subsidiaries, a parent company, or affiliates share one license?',
          a: 'By default, no. Parent companies, subsidiaries, and affiliates are separate legal entities and each needs its own license, unless agreed otherwise in writing.',
        },
        {
          q: 'Does the license cover server-side DWG preprocessing and ACEX generation?',
          a: `It does. See the <a href="${DOCS.nextjsDemo}" target="_blank" rel="noopener">server-side rendering demo project</a>, which supports both the free libredwg-converter and the commercial dwg-converter.`,
        },
        {
          q: 'Besides DWG Engine, does any other component require a paid license?',
          a: 'No. DWG Engine is currently the only component that requires a commercial license; the remaining MLightCAD components are open source under MIT.',
        },
      ],
    },
    {
      id: 'pricing',
      title: 'Pricing, upgrades & purchasing',
      items: [
        {
          q: 'How much does it cost?',
          a: '$3,000 for a perpetual license (one-time); upgrade packages are included for the first year, then $1,500 / year (optional). No royalties, no per-seat fees, no usage caps.',
        },
        {
          q: 'If we skip upgrade packages for a few years, can we still upgrade to the latest version later?',
          a: 'Yes. After skipping upgrade packages for several years, you can still pay $1,500 in any given year to upgrade directly to the latest version at that time, with no back payment for the years you skipped.',
        },
        {
          q: 'What happens if we stop paying for upgrades?',
          a: 'You can keep using the versions you already have, permanently and offline; you simply will not receive new upgrade packages until you renew.',
        },
        {
          q: 'How do we buy? How do we get the license and the package after payment?',
          a: `Pay online on the <a href="${DOCS.pricing}">purchase page</a> (processed by Paddle). After a successful payment you will receive an email containing the License Key; then give us your GitHub account and we will grant read-only access to the private package <code>@mlightcad/dwg-converter</code>.`,
        },
        {
          q: 'Does the license require online validation?',
          a: 'No. The license is fully offline: it does not contact MLightCAD servers, and there is no periodic online check. This is one of the core principles of MLightCAD: fully offline, data stays secure.',
        },
      ],
    },
    {
      id: 'trial',
      title: 'Trial & evaluation',
      items: [
        {
          q: 'Is there a trial version, and how long does it last?',
          a: 'Yes. A trial license is valid for one month. That said, we have temporarily suspended trial applications in some countries and regions and will reopen them once the policy is adjusted.',
        },
        {
          q: 'If we cannot apply for a trial right now, how should we evaluate?',
          a: `You can verify the capabilities in the online demos on our site first: <a href="${DOCS.viewer}" target="_blank" rel="noopener">CAD Viewer</a>, <a href="${DOCS.editor}" target="_blank" rel="noopener">CAD Editor</a>, and <a href="${DOCS.example}" target="_blank" rel="noopener">realdwg-web-example</a> all run the commercial DWG Engine. Note that these online demos show a trial-expired notice one month after first use, so finish your evaluation within that window; once it passes, you can order directly on the purchase page.`,
        },
        {
          q: 'Can the online demos be used to verify Tianzheng drawings?',
          a: 'Yes. The online demos support Tianzheng drawings; if a Tianzheng drawing does not display correctly, send it to us and we will investigate.',
        },
        {
          q: 'Can individual developers apply for a trial?',
          a: 'Trials are intended for companies and organizations; we do not accept individual applications at this time. You can evaluate with the online demos above first, or purchase the perpetual license directly.',
        },
        {
          q: 'Do trial and commercial licenses differ in features?',
          a: 'Trial and commercial licenses use the same npm package; the only difference is the validity period. Once a trial expires you need a commercial License Key to keep using it.',
        },
      ],
    },
    {
      id: 'technical',
      title: 'Technical integration',
      items: [
        {
          q: 'Does it run on a Node.js server (no browser / Web Worker required)?',
          a: `Yes. The <a href="${DOCS.nextjsDemo}" target="_blank" rel="noopener">server-side rendering demo project</a> demonstrates server-side parsing and pre-rendering and can be downloaded and tried directly; several customers have already integrated on this approach.`,
        },
        {
          q: 'Mobile devices are tight on memory and compute. Which architecture do you recommend?',
          a: 'We recommend server-side pre-rendering: the server converts the drawing once into an ACEX bundle with <code>@mlightcad/cad-html-exporter</code>, and the mobile client only loads and displays the geometry, so the first screen appears faster and memory and CPU usage are lower. The demo project above compares the "live parsing" and "pre-rendered" modes so you can choose per scenario. The demo README also documents its practical limits (the demo uses a serial conversion queue, a file cap of about 200MB, and ACEX must be served as uncompressed binary).',
        },
        {
          q: 'How do we integrate it? Is there documentation?',
          a: `Just register an <code>AcDbDatabaseConverter</code>, the same path as LibreDWG. Install and registration steps are in <a href="${DOCS.install}" target="_blank" rel="noopener">Install and use the proprietary DWG converter</a>.`,
        },
        {
          q: 'How are fonts handled?',
          a: `We do not provide font licensing; you need to host the fonts yourself. See <a href="${DOCS.fonts}" target="_blank" rel="noopener">Self-hosted fonts and templates</a>.`,
        },
        {
          q: 'Can we distribute through the iOS App Store?',
          a: 'Yes. The license allows embedding the package in a closed-source mobile app and distributing it through app stores without open-sourcing your app; users, tenants, and file counts are unlimited.',
        },
        {
          q: 'Does the commercial license cover libredwg-web and the bundled GNU LibreDWG WebAssembly?',
          a: 'No. The commercial license covers the <code>@mlightcad/dwg-converter</code> package itself, whose very purpose is to let closed-source products that cannot distribute GPL-3.0 code remove their GPL dependency. If you keep using libredwg-web or GNU LibreDWG WebAssembly, you still have to comply with their respective GPL-3.0 terms.',
        },
      ],
    },
    {
      id: 'compliance',
      title: 'Open source, GPL & compliance',
      items: [
        {
          q: 'Why is DWG Engine the only component that requires a commercial license?',
          a: 'Our aim is to build infrastructure: apart from DWG Engine, we publish our source code under the MIT license so you can customize and modify it freely. DWG Engine is licensed separately so that closed-source products can remove GPL-3.0 dependencies completely.',
        },
        {
          q: 'What license does @mlightcad/libredwg-converter use?',
          a: 'GPL-3.0. It is required to run only inside a Web Worker, which is a deliberate licensing design: at runtime it isolates the GPL LibreDWG parser from the MIT-licensed main application (the boundary between the Worker and the main thread is a runtime boundary, not static linking).',
        },
        {
          q: 'What if we do not buy the commercial parser and stay on the LibreDWG path?',
          a: 'Entirely possible, but you must comply with the terms of GPL-3.0. How far GPL copyleft reaches depends on your architecture, so we recommend consulting your legal team first; we can also explain our understanding.',
        },
      ],
    },
    {
      id: 'support',
      title: 'Support & contact',
      items: [
        {
          q: 'Does the perpetual license include technical support?',
          a: 'Yes. Support is mainly by email: on business days we usually respond within 24 hours, and the vast majority of issues are resolved within 3 days. If you need custom development, send us the requirements for assessment.',
        },
        {
          q: 'Who do I contact with commercial, licensing, or compliance questions before purchase?',
          a: 'Email support@mlightcad.com with your company / organization name, intended use, and deployment model (SaaS, on-premise, desktop, white-label, and so on) and we will reply as soon as possible.',
        },
      ],
    },
  ],
  relatedTitle: 'Related links',
  related: [
    {
      name: 'DWG Engine product & purchasing',
      desc: 'Scope, license terms, pricing, and online purchase.',
      href: '/dwg-engine.html',
      icon: '/assets/products/dwg-engine.svg',
    },
    {
      name: 'Installation & usage',
      desc: 'Wire the proprietary DWG converter into the MLightCAD data model.',
      href: DOCS.install,
      icon: '/assets/resources/development-guide.svg',
    },
    {
      name: 'Server-side rendering demo',
      desc: 'Next.js example comparing live parsing and pre-rendered viewing architectures.',
      href: DOCS.nextjsDemo,
      icon: '/assets/resources/server-side.svg',
    },
  ],
  imageAlt: 'DWG Engine frequently asked questions and answers',
}
