/** Localized copy for the mobile solutions page. */
export interface MobileSolutionsCopy {
  metaTitle: string
  metaDescription: string
  metaKeywords: string
  eyebrow: string
  title: string
  lead: string
  heroImageAlt: string
  primaryCta: string
  primaryHref: string
  secondaryCta: string
  secondaryHref: string
  pillarsEyebrow: string
  pillarsTitle: string
  pillarsLead: string
  pillars: {
    id: string
    title: string
    body: string
    points: string[]
    /** Absolute URL and/or locale-aware docs path under `/mlightcad/docs/`. */
    links: { label: string; href?: string; docsPath?: string }[]
  }[]
  ctaTitle: string
  ctaLead: string
  ctaPrimary: string
  ctaPrimaryHref: string
  ctaSecondary: string
  ctaSecondaryHref: string
}

const MOBILE_VIEWER_DEMO = 'https://mlightcad.com/mlightcad/self-contained-html/canteen.html'
const NEXTJS_DEMO = 'https://github.com/mlightcad/cad-viewer-nextjs-demo'
const HOST_BRIDGE_DEMO = 'https://mlightcad.com/mlightcad/host-bridge-demo/index.html'

const TOUCH_DOCS = [
  { docsPath: 'guide/operations' },
  { docsPath: 'guide/simulated-mouse' },
  { docsPath: 'guide/magnifier' },
  { docsPath: 'guide/session-panel' },
] as const

export const mobileSolutionsEn: MobileSolutionsCopy = {
  metaTitle: 'Mobile Solutions — Touch CAD Viewer & Prerender | MLightCAD',
  metaDescription:
    'Ship CAD on phones and tablets: touch-first viewing, server-side prerender for faster opens, and HTML Viewer Host Bridge for custom mobile hosts.',
  metaKeywords:
    'mobile CAD, touch CAD viewer, DWG mobile, server prerender, ACEX, HTML viewer host bridge, MLightCAD',
  eyebrow: 'Mobile solutions',
  title: 'CAD that fits phones and tablets',
  lead: 'The same viewer adapts to small screens and touch. Prerender once on the server to open faster with less CPU and memory. Extend the HTML viewer with a host bridge when you embed it in your app.',
  heroImageAlt: 'CAD drawings viewed on a phone with touch gestures and fast open',
  primaryCta: 'Try mobile Viewer',
  primaryHref: MOBILE_VIEWER_DEMO,
  secondaryCta: 'See the three pillars',
  secondaryHref: '#pillars',
  pillarsEyebrow: 'Approach',
  pillarsTitle: 'Three ways to ship mobile CAD',
  pillarsLead:
    'Start with touch-ready viewing, add prerender when open speed matters, and customize the HTML host when your product needs its own chrome.',
  pillars: [
    {
      id: 'touch',
      title: 'Mobile adaptation',
      body: 'Viewer already adapts to mobile viewport sizes and touch interaction — pan, pinch-zoom, tap to pick, and long-press selection — without a separate mobile CAD product.',
      points: [
        'Browse and edit gesture sets tuned for fingers',
        'Simulated mouse, magnifier, and session panel for precise mobile work',
        'Same drawing fidelity as desktop, in a phone-sized layout',
      ],
      links: [
        { label: 'Operations', docsPath: TOUCH_DOCS[0].docsPath },
        { label: 'Simulated mouse', docsPath: TOUCH_DOCS[1].docsPath },
        { label: 'Magnifier', docsPath: TOUCH_DOCS[2].docsPath },
        { label: 'Session panel', docsPath: TOUCH_DOCS[3].docsPath },
      ],
    },
    {
      id: 'prerender',
      title: 'Server-side prerender',
      body: 'Convert the drawing once into a display package on the server. Later opens skip heavy DWG parsing — faster first paint and lower peak CPU/memory on phones and tablets.',
      points: [
        'Convert once, open many times from portals and share links',
        'Built for pan, zoom, layers, and measure on field devices',
        'Reference the Next.js demo to wire prerender into your stack',
      ],
      links: [{ label: 'Server prerender demo', href: NEXTJS_DEMO }],
    },
    {
      id: 'host-bridge',
      title: 'Extend the mobile view',
      body: 'When you ship a custom mobile HTML viewer, the Host Bridge lets the host page talk to the embedded viewer — chrome, navigation, and product-specific controls stay yours.',
      points: [
        'Extend and customize the mobile HTML viewer host',
        'Keep MLightCAD rendering while owning the app shell',
        'Documented integration path for product teams',
      ],
      links: [
        { label: 'Developer guide', docsPath: 'development/html-viewer-host-bridge' },
        { label: 'Extension demo', href: HOST_BRIDGE_DEMO },
      ],
    },
  ],
  ctaTitle: 'Build mobile CAD on the same engine',
  ctaLead: 'Start from the mobile viewer, then prerender and host-bridge when your product needs them.',
  ctaPrimary: 'Try mobile Viewer',
  ctaPrimaryHref: MOBILE_VIEWER_DEMO,
  ctaSecondary: 'Build with CAD SDK',
  ctaSecondaryHref: '/cad-sdk.html',
}

export const mobileSolutionsZh: MobileSolutionsCopy = {
  ...mobileSolutionsEn,
  metaTitle: '移动端解决方案 — 触摸适配、预渲染与 Host Bridge | MLightCAD',
  metaDescription:
    '在手机和平板上交付 CAD：Viewer 已适配屏幕与触摸；服务端预渲染加快打开并降低 CPU/内存；HTML Viewer Host Bridge 自定义移动端 HTML 查看器。',
  metaKeywords:
    '移动端 CAD, 触摸 CAD 查看器, DWG 手机, 服务端预渲染, ACEX, HTML Viewer Host Bridge, MLightCAD',
  eyebrow: '移动端解决方案',
  title: '让 CAD 适配手机与平板',
  lead: '同一套 Viewer 已适配小屏与触摸。服务端预渲染一次，打开更快、占用更少。嵌入你的 App 时，可用 Host Bridge 扩展 HTML 查看器。',
  heroImageAlt: '手机上通过触摸手势快速打开 CAD 图纸',
  primaryCta: '试用移动端 Viewer',
  secondaryCta: '查看三大能力',
  pillarsEyebrow: '方案',
  pillarsTitle: '交付移动端 CAD 的三条路径',
  pillarsLead: '从触摸就绪的查看开始；打开速度重要时加上预渲染；需要自有壳层时用 Host Bridge 定制。',
  pillars: [
    {
      id: 'touch',
      title: '移动端适配',
      body: 'Viewer 本身已适配移动端屏幕大小与触摸交互 — 单指/双指平移、捏合缩放、点击拾取、长按框选 — 无需另做一套移动 CAD。',
      points: [
        '浏览与编辑手势针对手指操作优化',
        '模拟鼠标、放大镜与会话面板，方便精细操作',
        '与桌面端同一套图纸保真，布局适配小屏',
      ],
      links: [
        { label: '操作方式', docsPath: 'guide/operations' },
        { label: '模拟鼠标', docsPath: 'guide/simulated-mouse' },
        { label: '放大镜', docsPath: 'guide/magnifier' },
        { label: '会话面板', docsPath: 'guide/session-panel' },
      ],
    },
    {
      id: 'prerender',
      title: '服务端预渲染',
      body: '在服务端把图纸转换一次为显示包。之后打开跳过沉重的 DWG 解析 — 首屏更快，手机与平板上的峰值 CPU/内存更低。',
      points: [
        '转换一次，可在门户与分享链接中反复打开',
        '面向平移、缩放、图层与测量等现场查看场景',
        '可参考 Next.js 示例项目接入预渲染',
      ],
      links: [{ label: '服务器端渲染演示', href: NEXTJS_DEMO }],
    },
    {
      id: 'host-bridge',
      title: '扩展移动端视图',
      body: '当你交付自定义的移动端 HTML 查看器时，Host Bridge 让宿主页面与内嵌 Viewer 通信 — 导航与业务控件留在你的产品里。',
      points: [
        '自定义并扩展移动端 HTML viewer 宿主',
        '保留 MLightCAD 渲染能力，同时拥有自己的应用壳',
        '面向产品团队的文档化集成路径',
      ],
      links: [
        { label: '开发指南', docsPath: 'development/html-viewer-host-bridge' },
        { label: '扩展演示', href: HOST_BRIDGE_DEMO },
      ],
    },
  ],
  ctaTitle: '在同一套引擎上构建移动端 CAD',
  ctaLead: '从移动端 Viewer 开始，需要时再接入预渲染与 Host Bridge。',
  ctaPrimary: '试用移动端 Viewer',
  ctaSecondary: '用 CAD SDK 构建',
}

export const mobileSolutionsJa: MobileSolutionsCopy = {
  ...mobileSolutionsEn,
  metaTitle: 'モバイルソリューション — タッチ対応・事前レンダリング | MLightCAD',
  metaDescription:
    'スマホとタブレット向け CAD：Viewer は画面サイズとタッチに対応済み。サーバー側事前レンダリングで高速オープンと低負荷。Host Bridge でモバイル HTML ビューアを拡張。',
  metaKeywords:
    'モバイル CAD, タッチ CAD ビューア, DWG モバイル, サーバー事前レンダリング, ACEX, HTML Viewer Host Bridge, MLightCAD',
  eyebrow: 'モバイルソリューション',
  title: 'スマホとタブレットにフィットする CAD',
  lead: '同じ Viewer が小画面とタッチに対応。サーバーで一度事前レンダリングすれば、より速く、CPU/メモリも抑えられます。アプリに埋め込むときは Host Bridge で HTML ビューアを拡張できます。',
  heroImageAlt: 'スマホでタッチ操作しながら CAD 図面を素早く開く',
  primaryCta: 'モバイル Viewer を試す',
  secondaryCta: '3 つの柱を見る',
  pillarsEyebrow: 'アプローチ',
  pillarsTitle: 'モバイル CAD を届ける 3 つの道',
  pillarsLead:
    'タッチ対応の閲覧から始め、開く速さが重要なら事前レンダリングを、自前のシェルが必要なら Host Bridge でカスタマイズします。',
  pillars: [
    {
      id: 'touch',
      title: 'モバイル対応',
      body: 'Viewer 自体がモバイルの画面サイズとタッチ操作に対応 — パン、ピンチズーム、タップ選択、長押し選択 — 別のモバイル CAD は不要です。',
      points: [
        '指向けに調整された閲覧・編集ジェスチャ',
        '精密操作のための模擬マウス、拡大鏡、セッションパネル',
        'デスクトップと同じ図面忠実度をスマホ向けレイアウトで',
      ],
      links: [
        { label: '操作方法', docsPath: 'guide/operations' },
        { label: '模擬マウス', docsPath: 'guide/simulated-mouse' },
        { label: '拡大鏡', docsPath: 'guide/magnifier' },
        { label: 'セッションパネル', docsPath: 'guide/session-panel' },
      ],
    },
    {
      id: 'prerender',
      title: 'サーバー側事前レンダリング',
      body: 'サーバーで図面を一度表示用パッケージに変換。以降のオープンは重い DWG 解析をスキップ — 初回表示が速く、スマホ・タブレットのピーク CPU/メモリも低くなります。',
      points: [
        '一度変換すれば、ポータルや共有リンクから何度でも開ける',
        '現場端末でのパン・ズーム・レイヤー・計測向け',
        'Next.js デモを参考に事前レンダリングを組み込める',
      ],
      links: [{ label: 'サーバー事前レンダリングのデモ', href: NEXTJS_DEMO }],
    },
    {
      id: 'host-bridge',
      title: 'モバイルビューを拡張',
      body: '独自のモバイル HTML ビューアを届けるとき、Host Bridge がホストページと埋め込み Viewer を繋ぎます — ナビや業務 UI はあなたの製品のままです。',
      points: [
        'モバイル HTML ビューアのホストを拡張・カスタマイズ',
        'MLightCAD の描画を保ちつつアプリシェルは自前で',
        '製品チーム向けのドキュメント化された連携パス',
      ],
      links: [
        { label: '開発ガイド', docsPath: 'development/html-viewer-host-bridge' },
        { label: '拡張デモ', href: HOST_BRIDGE_DEMO },
      ],
    },
  ],
  ctaTitle: '同じエンジンでモバイル CAD を構築',
  ctaLead: 'モバイル Viewer から始め、必要なら事前レンダリングと Host Bridge を足します。',
  ctaPrimary: 'モバイル Viewer を試す',
  ctaSecondary: 'CAD SDK で構築',
}

export const mobileSolutionsKo: MobileSolutionsCopy = {
  ...mobileSolutionsEn,
  metaTitle: '모바일 솔루션 — 터치 CAD Viewer & 프리렌더 | MLightCAD',
  metaDescription:
    '휴대폰과 태블릿용 CAD: Viewer는 화면과 터치를 이미 지원. 서버 프리렌더로 빠른 열기와 낮은 CPU/메모리. Host Bridge로 모바일 HTML 뷰어 확장.',
  metaKeywords:
    '모바일 CAD, 터치 CAD 뷰어, DWG 모바일, 서버 프리렌더, ACEX, HTML Viewer Host Bridge, MLightCAD',
  eyebrow: '모바일 솔루션',
  title: '휴대폰과 태블릿에 맞는 CAD',
  lead: '같은 Viewer가 작은 화면과 터치에 맞춰집니다. 서버에서 한 번 프리렌더하면 더 빨리 열리고 CPU/메모리도 덜 씁니다. 앱에 넣을 때는 Host Bridge로 HTML 뷰어를 확장하세요.',
  heroImageAlt: '휴대폰에서 터치 제스처로 CAD 도면을 빠르게 열기',
  primaryCta: '모바일 Viewer 체험',
  secondaryCta: '세 가지 축 보기',
  pillarsEyebrow: '접근',
  pillarsTitle: '모바일 CAD를 전달하는 세 가지 길',
  pillarsLead:
    '터치 준비된 보기로 시작하고, 열기 속도가 중요하면 프리렌더를, 자체 셸이 필요하면 Host Bridge로 맞춤화합니다.',
  pillars: [
    {
      id: 'touch',
      title: '모바일 적응',
      body: 'Viewer 자체가 모바일 화면 크기와 터치 상호작용에 맞춰져 있습니다 — 팬, 핀치 줌, 탭 선택, 길게 눌러 선택 — 별도 모바일 CAD가 필요 없습니다.',
      points: [
        '손가락에 맞춘 탐색·편집 제스처',
        '정밀 작업을 위한 시뮬레이션 마우스, 돋보기, 세션 패널',
        '데스크톱과 같은 도면 충실도를 폰 레이아웃으로',
      ],
      links: [
        { label: '조작 방식', docsPath: 'guide/operations' },
        { label: '시뮬레이션 마우스', docsPath: 'guide/simulated-mouse' },
        { label: '돋보기', docsPath: 'guide/magnifier' },
        { label: '세션 패널', docsPath: 'guide/session-panel' },
      ],
    },
    {
      id: 'prerender',
      title: '서버 측 프리렌더',
      body: '서버에서 도면을 한 번 표시 패키지로 변환합니다. 이후 열기는 무거운 DWG 파싱을 건너뜁니다 — 첫 화면이 빠르고 휴대폰·태블릿의 최대 CPU/메모리가 낮아집니다.',
      points: [
        '한 번 변환하면 포털과 공유 링크에서 여러 번 열 수 있음',
        '현장 기기에서의 팬·줌·레이어·측정용',
        'Next.js 데모를 참고해 프리렌더를 스택에 연결',
      ],
      links: [{ label: '서버 렌더링 데모', href: NEXTJS_DEMO }],
    },
    {
      id: 'host-bridge',
      title: '모바일 뷰 확장',
      body: '맞춤 모바일 HTML 뷰어를 제공할 때 Host Bridge가 호스트 페이지와 임베드 Viewer를 연결합니다 — 탐색과 업무 UI는 제품에 남습니다.',
      points: [
        '모바일 HTML 뷰어 호스트를 확장·맞춤화',
        'MLightCAD 렌더링은 유지하고 앱 셸은 직접 소유',
        '제품 팀을 위한 문서화된 통합 경로',
      ],
      links: [
        { label: '개발 가이드', docsPath: 'development/html-viewer-host-bridge' },
        { label: '확장 데모', href: HOST_BRIDGE_DEMO },
      ],
    },
  ],
  ctaTitle: '같은 엔진으로 모바일 CAD 구축',
  ctaLead: '모바일 Viewer에서 시작한 뒤 필요할 때 프리렌더와 Host Bridge를 추가하세요.',
  ctaPrimary: '모바일 Viewer 체험',
  ctaSecondary: 'CAD SDK로 구축',
}

export const mobileSolutionsEs: MobileSolutionsCopy = {
  ...mobileSolutionsEn,
  metaTitle: 'Soluciones móviles — Viewer táctil y prerender | MLightCAD',
  metaDescription:
    'CAD en móviles y tabletas: el Viewer ya se adapta a pantalla y tacto; prerender en servidor para abrir más rápido con menos CPU/memoria; Host Bridge para extender el HTML viewer.',
  metaKeywords:
    'CAD móvil, viewer CAD táctil, DWG móvil, prerender servidor, ACEX, HTML Viewer Host Bridge, MLightCAD',
  eyebrow: 'Soluciones móviles',
  title: 'CAD que cabe en móviles y tabletas',
  lead: 'El mismo Viewer se adapta a pantallas pequeñas y al tacto. Prerenderice una vez en el servidor para abrir más rápido con menos CPU y memoria. Amplíe el HTML viewer con Host Bridge al incrustarlo en su app.',
  heroImageAlt: 'Planos CAD en un teléfono con gestos táctiles y apertura rápida',
  primaryCta: 'Probar Viewer móvil',
  secondaryCta: 'Ver los tres pilares',
  pillarsEyebrow: 'Enfoque',
  pillarsTitle: 'Tres formas de llevar CAD al móvil',
  pillarsLead:
    'Empiece con visualización táctil; añada prerender cuando importe la velocidad de apertura; personalice el host HTML cuando su producto necesite su propia interfaz.',
  pillars: [
    {
      id: 'touch',
      title: 'Adaptación móvil',
      body: 'El Viewer ya se adapta al tamaño de pantalla móvil y a la interacción táctil — pan, pellizco, toque para seleccionar y pulsación larga — sin un CAD móvil aparte.',
      points: [
        'Gestos de navegación y edición pensados para dedos',
        'Ratón simulado, lupa y panel de sesión para trabajo preciso',
        'Misma fidelidad de plano que en escritorio, en un layout de teléfono',
      ],
      links: [
        { label: 'Operaciones', docsPath: 'guide/operations' },
        { label: 'Ratón simulado', docsPath: 'guide/simulated-mouse' },
        { label: 'Lupa', docsPath: 'guide/magnifier' },
        { label: 'Panel de sesión', docsPath: 'guide/session-panel' },
      ],
    },
    {
      id: 'prerender',
      title: 'Prerender en el servidor',
      body: 'Convierta el plano una vez en un paquete de visualización en el servidor. Las aperturas siguientes omiten el análisis DWG pesado — primera imagen más rápida y menos pico de CPU/memoria en móviles y tabletas.',
      points: [
        'Convierta una vez y abra muchas veces desde portales y enlaces',
        'Pensado para pan, zoom, capas y medición en campo',
        'Use el demo Next.js para conectar el prerender a su stack',
      ],
      links: [{ label: 'Demo de render en servidor', href: NEXTJS_DEMO }],
    },
    {
      id: 'host-bridge',
      title: 'Ampliar la vista móvil',
      body: 'Al entregar un HTML viewer móvil a medida, Host Bridge conecta la página anfitriona con el Viewer incrustado — la navegación y los controles de producto siguen siendo suyos.',
      points: [
        'Amplíe y personalice el host del HTML viewer móvil',
        'Conserve el render de MLightCAD y posea el shell de la app',
        'Ruta de integración documentada para equipos de producto',
      ],
      links: [
        { label: 'Guía de desarrollo', docsPath: 'development/html-viewer-host-bridge' },
        { label: 'Demo de extensión', href: HOST_BRIDGE_DEMO },
      ],
    },
  ],
  ctaTitle: 'Construya CAD móvil sobre el mismo motor',
  ctaLead: 'Empiece por el Viewer móvil; luego añada prerender y Host Bridge cuando haga falta.',
  ctaPrimary: 'Probar Viewer móvil',
  ctaSecondary: 'Construir con CAD SDK',
}

export const mobileSolutionsPt: MobileSolutionsCopy = {
  ...mobileSolutionsEn,
  metaTitle: 'Soluções móveis — Viewer touch e pré-render | MLightCAD',
  metaDescription:
    'CAD em telefones e tablets: o Viewer já se adapta a tela e toque; pré-render no servidor para abrir mais rápido com menos CPU/memória; Host Bridge para estender o HTML viewer.',
  metaKeywords:
    'CAD móvel, viewer CAD touch, DWG móvel, pré-render servidor, ACEX, HTML Viewer Host Bridge, MLightCAD',
  eyebrow: 'Soluções móveis',
  title: 'CAD que cabe em telefones e tablets',
  lead: 'O mesmo Viewer se adapta a telas pequenas e ao toque. Pré-renderize uma vez no servidor para abrir mais rápido com menos CPU e memória. Estenda o HTML viewer com Host Bridge ao incorporar no seu app.',
  heroImageAlt: 'Desenhos CAD no telefone com gestos de toque e abertura rápida',
  primaryCta: 'Experimentar Viewer móvel',
  secondaryCta: 'Ver os três pilares',
  pillarsEyebrow: 'Abordagem',
  pillarsTitle: 'Três caminhos para entregar CAD móvel',
  pillarsLead:
    'Comece com visualização pronta para toque; adicione pré-render quando a velocidade de abertura importar; personalize o host HTML quando o produto precisar do próprio chrome.',
  pillars: [
    {
      id: 'touch',
      title: 'Adaptação móvel',
      body: 'O Viewer já se adapta ao tamanho de tela móvel e à interação por toque — pan, pinça, toque para selecionar e pressionar longo — sem um CAD móvel separado.',
      points: [
        'Gestos de navegação e edição pensados para os dedos',
        'Mouse simulado, lupa e painel de sessão para trabalho preciso',
        'Mesma fidelidade de desenho do desktop, em layout de telefone',
      ],
      links: [
        { label: 'Operações', docsPath: 'guide/operations' },
        { label: 'Mouse simulado', docsPath: 'guide/simulated-mouse' },
        { label: 'Lupa', docsPath: 'guide/magnifier' },
        { label: 'Painel de sessão', docsPath: 'guide/session-panel' },
      ],
    },
    {
      id: 'prerender',
      title: 'Pré-render no servidor',
      body: 'Converta o desenho uma vez em um pacote de exibição no servidor. Aberturas seguintes pulam o parsing DWG pesado — primeira imagem mais rápida e menor pico de CPU/memória em telefones e tablets.',
      points: [
        'Converta uma vez e abra muitas vezes em portais e links',
        'Feito para pan, zoom, camadas e medição em campo',
        'Use o demo Next.js para ligar o pré-render ao seu stack',
      ],
      links: [{ label: 'Demo de render no servidor', href: NEXTJS_DEMO }],
    },
    {
      id: 'host-bridge',
      title: 'Estender a vista móvel',
      body: 'Ao entregar um HTML viewer móvel sob medida, o Host Bridge liga a página host ao Viewer embutido — navegação e controles do produto continuam seus.',
      points: [
        'Estenda e personalize o host do HTML viewer móvel',
        'Mantenha o render MLightCAD e possua o shell do app',
        'Caminho de integração documentado para times de produto',
      ],
      links: [
        { label: 'Guia de desenvolvimento', docsPath: 'development/html-viewer-host-bridge' },
        { label: 'Demo de extensão', href: HOST_BRIDGE_DEMO },
      ],
    },
  ],
  ctaTitle: 'Construa CAD móvel no mesmo motor',
  ctaLead: 'Comece pelo Viewer móvel; depois adicione pré-render e Host Bridge quando precisar.',
  ctaPrimary: 'Experimentar Viewer móvel',
  ctaSecondary: 'Construir com CAD SDK',
}

export const mobileSolutionsRu: MobileSolutionsCopy = {
  ...mobileSolutionsEn,
  metaTitle: 'Мобильные решения — сенсорный Viewer и пререндер | MLightCAD',
  metaDescription:
    'CAD на телефонах и планшетах: Viewer уже адаптирован к экрану и касаниям; серверный пререндер ускоряет открытие и снижает CPU/память; Host Bridge расширяет HTML viewer.',
  metaKeywords:
    'мобильный CAD, сенсорный CAD viewer, DWG мобильный, серверный пререндер, ACEX, HTML Viewer Host Bridge, MLightCAD',
  eyebrow: 'Мобильные решения',
  title: 'CAD, который помещается на телефон и планшет',
  lead: 'Тот же Viewer подстраивается под маленький экран и касания. Один пререндер на сервере — быстрее открытие и меньше пик CPU/памяти. Встраивая в приложение, расширяйте HTML viewer через Host Bridge.',
  heroImageAlt: 'CAD-чертежи на телефоне с жестами касания и быстрым открытием',
  primaryCta: 'Попробовать мобильный Viewer',
  secondaryCta: 'Смотреть три опоры',
  pillarsEyebrow: 'Подход',
  pillarsTitle: 'Три пути доставки мобильного CAD',
  pillarsLead:
    'Начните с сенсорного просмотра; добавьте пререндер, когда важна скорость открытия; настройте HTML-хост, когда продукту нужна своя оболочка.',
  pillars: [
    {
      id: 'touch',
      title: 'Мобильная адаптация',
      body: 'Viewer уже адаптирован к размеру мобильного экрана и касаниям — pan, pinch-zoom, tap для выбора, long-press — без отдельного мобильного CAD.',
      points: [
        'Жесты просмотра и правки, заточенные под пальцы',
        'Симулированная мышь, лупа и панель сессии для точной работы',
        'Та же точность чертежа, что на desktop, в телефонной вёрстке',
      ],
      links: [
        { label: 'Способы работы', docsPath: 'guide/operations' },
        { label: 'Симулированная мышь', docsPath: 'guide/simulated-mouse' },
        { label: 'Лупа', docsPath: 'guide/magnifier' },
        { label: 'Панель сессии', docsPath: 'guide/session-panel' },
      ],
    },
    {
      id: 'prerender',
      title: 'Серверный пререндер',
      body: 'Сервер один раз превращает чертёж в пакет для просмотра. Дальнейшие открытия пропускают тяжёлый разбор DWG — быстрее первый кадр и ниже пик CPU/памяти на телефонах и планшетах.',
      points: [
        'Конвертация один раз — много открытий из порталов и ссылок',
        'Для pan, zoom, слоёв и измерения в поле',
        'Подключайте пререндер по примеру Next.js-демо',
      ],
      links: [{ label: 'Демо серверного рендера', href: NEXTJS_DEMO }],
    },
    {
      id: 'host-bridge',
      title: 'Расширить мобильный вид',
      body: 'Когда вы отдаёте свой мобильный HTML viewer, Host Bridge связывает страницу-хост со встроенным Viewer — навигация и продуктовые контролы остаются вашими.',
      points: [
        'Расширяйте и настраивайте хост мобильного HTML viewer',
        'Сохраните рендер MLightCAD и владейте оболочкой приложения',
        'Документированный путь интеграции для продуктовых команд',
      ],
      links: [
        { label: 'Руководство разработчика', docsPath: 'development/html-viewer-host-bridge' },
        { label: 'Демо расширения', href: HOST_BRIDGE_DEMO },
      ],
    },
  ],
  ctaTitle: 'Собирайте мобильный CAD на том же движке',
  ctaLead: 'Начните с мобильного Viewer, затем добавьте пререндер и Host Bridge по необходимости.',
  ctaPrimary: 'Попробовать мобильный Viewer',
  ctaSecondary: 'Собрать на CAD SDK',
}

export const mobileSolutionsCs: MobileSolutionsCopy = {
  ...mobileSolutionsEn,
  metaTitle: 'Mobilní řešení — dotykový Viewer a předrender | MLightCAD',
  metaDescription:
    'CAD na telefonech a tabletech: Viewer už se přizpůsobí obrazovce a dotyku; serverový předrender zrychlí otevření a sníží CPU/paměť; Host Bridge rozšíří HTML viewer.',
  metaKeywords:
    'mobilní CAD, dotykový CAD viewer, DWG mobilní, serverový předrender, ACEX, HTML Viewer Host Bridge, MLightCAD',
  eyebrow: 'Mobilní řešení',
  title: 'CAD, které se vejde do telefonu a tabletu',
  lead: 'Stejný Viewer se přizpůsobí malé obrazovce a dotyku. Jednou předrenderujte na serveru — rychlejší otevření a nižší CPU/paměť. Při vložení do aplikace rozšiřte HTML viewer přes Host Bridge.',
  heroImageAlt: 'CAD výkresy na telefonu s dotykovými gesty a rychlým otevřením',
  primaryCta: 'Vyzkoušet mobilní Viewer',
  secondaryCta: 'Zobrazit tři pilíře',
  pillarsEyebrow: 'Přístup',
  pillarsTitle: 'Tři cesty k mobilnímu CAD',
  pillarsLead:
    'Začněte dotykovým prohlížením; přidejte předrender, když záleží na rychlosti otevření; přizpůsobte HTML host, když produkt potřebuje vlastní chrome.',
  pillars: [
    {
      id: 'touch',
      title: 'Mobilní přizpůsobení',
      body: 'Viewer už se přizpůsobí velikosti mobilní obrazovky a dotykové interakci — pan, pinch-zoom, klepnutí a dlouhé stisknutí — bez samostatného mobilního CADu.',
      points: [
        'Gesta prohlížení a úprav laděná na prsty',
        'Simulovaná myš, lupa a session panel pro přesnou práci',
        'Stejná věrnost výkresu jako na desktopu, v telefonním layoutu',
      ],
      links: [
        { label: 'Způsob ovládání', docsPath: 'guide/operations' },
        { label: 'Simulovaná myš', docsPath: 'guide/simulated-mouse' },
        { label: 'Lupa', docsPath: 'guide/magnifier' },
        { label: 'Panel relace', docsPath: 'guide/session-panel' },
      ],
    },
    {
      id: 'prerender',
      title: 'Serverový předrender',
      body: 'Server jednou převede výkres na zobrazovací balíček. Další otevření přeskočí těžké parsování DWG — rychlejší první vykreslení a nižší špička CPU/paměti na telefonech a tabletech.',
      points: [
        'Převod jednou, otevření mnohokrát z portálů a odkazů',
        'Pro pan, zoom, vrstvy a měření v terénu',
        'Zapojte předrender podle Next.js dema',
      ],
      links: [{ label: 'Demo serverového renderu', href: NEXTJS_DEMO }],
    },
    {
      id: 'host-bridge',
      title: 'Rozšířit mobilní pohled',
      body: 'Když dodáváte vlastní mobilní HTML viewer, Host Bridge propojí hostitelskou stránku s vloženým Viewerem — navigace a produktové ovládání zůstávají vaše.',
      points: [
        'Rozšiřte a přizpůsobte hostitele mobilního HTML vieweru',
        'Zachovejte render MLightCAD a vlastněte shell aplikace',
        'Dokumentovaná integrační cesta pro produktové týmy',
      ],
      links: [
        { label: 'Vývojářský průvodce', docsPath: 'development/html-viewer-host-bridge' },
        { label: 'Demo rozšíření', href: HOST_BRIDGE_DEMO },
      ],
    },
  ],
  ctaTitle: 'Stavějte mobilní CAD na stejném enginu',
  ctaLead: 'Začněte mobilním Viewerem; pak podle potřeby přidejte předrender a Host Bridge.',
  ctaPrimary: 'Vyzkoušet mobilní Viewer',
  ctaSecondary: 'Stavět s CAD SDK',
}
