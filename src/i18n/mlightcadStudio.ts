/** Shared shape for MLightCAD Studio product page copy. */

/** One feature block on the MLightCAD Studio product page. */
export interface MlightcadStudioFeature {
  id: string
  title: string
  body: string
  /** Optional bullet points under the body paragraph. */
  points?: string[]
  image: string
  imageAlt: string
}

/** Localized copy for the MLightCAD Studio product page. */
export interface MlightcadStudioCopy {
  metaTitle: string
  metaDescription: string
  metaKeywords: string
  eyebrow: string
  title: string
  lead: string
  downloadCta: string
  downloadHref: string
  githubCta: string
  githubHref: string
  articleCta: string
  articleHref: string
  heroImageAlt: string
  highlightsLabel: string
  highlights: string[]
  featuresEyebrow: string
  featuresTitle: string
  featuresLead: string
  features: MlightcadStudioFeature[]
  useCasesTitle: string
  useCasesLead: string
  useCasesImage: string
  useCasesImageAlt: string
  useCases: string[]
  ctaTitle: string
  ctaLead: string
  editorCta: string
  editorHref: string
}

const DOWNLOAD_HREF = 'https://github.com/mlightcad/mlightcad-studio/releases'
const GITHUB_HREF = 'https://github.com/mlightcad/mlightcad-studio'
const ARTICLE_HREF =
  'https://medium.com/@mlightcad/from-the-browser-to-the-desktop-meet-mlightcad-studio-a-surprisingly-small-cad-application-8044f8453223'
const EDITOR_HREF = '/cad-editor.html'

const FEATURE_IMAGES = {
  workflow: '/assets/mlightcad-studio/workflow.svg',
  lightweight: '/assets/mlightcad-studio/lightweight.svg',
  sameEngine: '/assets/mlightcad-studio/same-engine.svg',
  ai: '/assets/mlightcad-studio/ai.svg',
  platforms: '/assets/mlightcad-studio/platforms.svg',
} as const

const USE_CASES_IMAGE = '/assets/mlightcad-studio/use-cases.svg'

export const mlightcadStudioEn: MlightcadStudioCopy = {
  metaTitle: 'MLightCAD Studio — Lightweight Desktop DWG/DXF CAD | MLightCAD',
  metaDescription:
    'Cross-platform desktop CAD for DWG/DXF: view, measure, annotate, and edit fully offline. Built with Tauri on the same engine as MLightCAD web — surprisingly small installers for Windows, macOS, and Linux.',
  metaKeywords:
    'MLightCAD Studio, desktop CAD, DWG editor, DXF editor, offline CAD, Tauri CAD, lightweight CAD, Windows CAD, macOS CAD, Linux CAD',
  eyebrow: 'Desktop CAD',
  title: 'MLightCAD Studio',
  lead: 'A surprisingly small desktop CAD app for DWG/DXF — view, measure, annotate, and edit fully offline on Windows, macOS, and Linux. Same engine as the web products, packaged as a native app.',
  downloadCta: 'Download',
  downloadHref: DOWNLOAD_HREF,
  githubCta: 'View on GitHub',
  githubHref: GITHUB_HREF,
  articleCta: 'Read the story',
  articleHref: ARTICLE_HREF,
  heroImageAlt: 'MLightCAD Studio desktop CAD window editing a DWG drawing',
  highlightsLabel: 'Why teams choose it',
  highlights: [
    'Windows, macOS, and Linux installers from one release page',
    'Built-in AI — agent, MCP, smart blocks, and PDF recovery',
    'Built with Tauri — Windows ~7 MB with free LibreDWG; under 5 MB with the commercial DWG engine',
    'Same CAD engine as CAD Viewer and CAD Editor on the web',
  ],
  featuresEyebrow: 'Product highlights',
  featuresTitle: 'Desktop CAD without the bloat',
  featuresLead:
    'Get a familiar drafting workflow in a standalone app — without hundreds of megabytes of install overhead or a browser tab in the way.',
  features: [
    {
      id: 'workflow',
      title: 'Full 2D CAD workflow',
      body: 'Open DWG and DXF drawings, navigate and render them, manage layers, measure geometry, add annotations, and edit entities — the everyday drafting work engineers expect from a traditional CAD application.',
      image: FEATURE_IMAGES.workflow,
      imageAlt: 'View, measure, annotate, and edit drawings in MLightCAD Studio',
    },
    {
      id: 'ai',
      title: 'Built-in AI capabilities',
      body: 'Studio ships with AI-oriented CAD tools. Tool calls run locally — your drawing data stays on the machine.',
      points: [
        'AI Agent — describe what you need in natural language; the model draws, queries, and edits for you, with Simple and High reasoning modes',
        'MCP — connect Claude Desktop, Cursor, and other AI clients to open drawings, query entities, and save results',
        'Smart Blocks — find identical copies and convert them to block references; text-only variants become attributes',
        'PDF Drawing Recovery — rebuild CAD entities from PDF vectors, recover exploded text with OCR, and restore dimensions',
      ],
      image: FEATURE_IMAGES.ai,
      imageAlt: 'AI agent assisting with a local drawing canvas',
    },
    {
      id: 'lightweight',
      title: 'Surprisingly small footprint',
      body: 'Packaged with Tauri so the app reuses the MLightCAD engine without bundling a full Chromium runtime. Public builds use the free LibreDWG Converter DWG parser, so Windows installers are about 7 MB. With MLightCAD’s commercial DWG engine, the package can be under 5 MB — still far smaller than traditional CAD installs.',
      image: FEATURE_IMAGES.lightweight,
      imageAlt: 'Lightweight Tauri desktop package compared to heavyweight CAD installs',
    },
    {
      id: 'same-engine',
      title: 'One engine, web and desktop',
      body: 'Studio shares the same underlying CAD engine and core capabilities as the browser products. Improvements to parsing, rendering, and editing benefit both experiences — one stack, two ways to work.',
      image: FEATURE_IMAGES.sameEngine,
      imageAlt: 'Shared CAD engine powering web products and MLightCAD Studio',
    },
    {
      id: 'platforms',
      title: 'Cross-platform installers',
      body: 'Download installers for Windows, macOS, and Linux from GitHub Releases. Pick the package for your platform and start working with drawings in minutes.',
      image: FEATURE_IMAGES.platforms,
      imageAlt: 'Windows, macOS, and Linux installers for MLightCAD Studio',
    },
  ],
  useCasesTitle: 'Who it’s for',
  useCasesLead:
    'Engineers and teams who prefer a standalone desktop app for local drawings — without giving up the shared MLightCAD engine.',
  useCasesImage: USE_CASES_IMAGE,
  useCasesImageAlt: 'Use cases for desktop CAD, offline work, and local-file workflows',
  useCases: [
    'Engineers who want a native app instead of a browser tab',
    'Teams working with local files in offline or air-gapped environments',
    'Users who need DWG/DXF view and edit without a heavyweight CAD seat',
    'Organizations that already use MLightCAD on the web and want the same engine on the desktop',
  ],
  ctaTitle: 'Ready to try MLightCAD Studio?',
  ctaLead: 'Download the latest build for your platform — free and open source under the MIT license.',
  editorCta: 'Try CAD Editor in the browser',
  editorHref: EDITOR_HREF,
}

export const mlightcadStudioZh: MlightcadStudioCopy = {
  metaTitle: 'MLightCAD Studio — 轻量级桌面 DWG/DXF CAD | MLightCAD',
  metaDescription:
    '跨平台桌面 CAD，支持 DWG/DXF：查看、测量、标注与编辑，完全离线。基于 Tauri，与 Web 版共用同一引擎 — Windows、macOS、Linux 安装包异常轻量。',
  metaKeywords:
    'MLightCAD Studio, 桌面 CAD, DWG 编辑器, DXF 编辑器, 离线 CAD, Tauri CAD, 轻量 CAD, Windows CAD, macOS CAD, Linux CAD',
  eyebrow: '桌面 CAD',
  title: 'MLightCAD Studio',
  lead: '一款异常轻量的桌面 CAD — 在 Windows、macOS、Linux 上完全离线查看、测量、标注与编辑 DWG/DXF。与 Web 产品共用同一引擎，打包为原生应用。',
  downloadCta: '下载安装包',
  downloadHref: DOWNLOAD_HREF,
  githubCta: '查看 GitHub',
  githubHref: GITHUB_HREF,
  articleCta: '阅读介绍文章',
  articleHref: ARTICLE_HREF,
  heroImageAlt: 'MLightCAD Studio 桌面窗口中编辑 DWG 图纸',
  highlightsLabel: '团队选择它的理由',
  highlights: [
    '同一发布页提供 Windows、macOS 与 Linux 安装包',
    '内置 AI — Agent、MCP、智能块与 PDF 还原',
    '基于 Tauri — 免费 LibreDWG 解析器下 Windows 约 7 MB；商用 DWG 引擎可小于 5 MB',
    '与 Web 版 CAD Viewer、CAD Editor 共用同一 CAD 引擎',
  ],
  featuresEyebrow: '产品亮点',
  featuresTitle: '没有臃肿负担的桌面 CAD',
  featuresLead: '在独立应用中获得熟悉的绘图工作流 — 不必安装数百兆的桌面套件，也不必依赖浏览器标签页。',
  features: [
    {
      id: 'workflow',
      title: '完整的 2D CAD 工作流',
      body: '打开 DWG/DXF，导航与渲染图纸，管理图层，测量几何，添加标注并编辑实体 — 工程师对传统 CAD 应用的日常期望。',
      image: FEATURE_IMAGES.workflow,
      imageAlt: '在 MLightCAD Studio 中查看、测量、标注与编辑图纸',
    },
    {
      id: 'ai',
      title: '内置 AI 能力',
      body: 'Studio 内置面向 CAD 的 AI 能力。工具调用在本地运行，图纸数据不会离开本机。',
      points: [
        'AI Agent — 用自然语言描述需求，模型即可帮你绘图、查询与编辑；支持 Simple / High 两种推理模式',
        'MCP — 连接 Claude Desktop、Cursor 等 AI 客户端，打开图纸、查询实体并保存结果',
        '智能块 — 自动查找相同副本并转为块参照；仅文字不同的副本可转为块属性',
        'PDF 图纸还原 — 从 PDF 矢量重建 CAD 实体，OCR 恢复打散文字，并还原尺寸标注',
      ],
      image: FEATURE_IMAGES.ai,
      imageAlt: 'AI Agent 协助处理本地图纸',
    },
    {
      id: 'lightweight',
      title: '异常轻量的安装体积',
      body: '使用 Tauri 打包，复用 MLightCAD 引擎而无需捆绑完整 Chromium。当前公开版基于免费的 LibreDWG Converter DWG 解析器，Windows 安装包约 7 MB；若使用 MLightCAD 商用 DWG 引擎，安装包可小于 5 MB — 仍远小于传统 CAD 安装包。',
      image: FEATURE_IMAGES.lightweight,
      imageAlt: '轻量 Tauri 桌面包与重量级 CAD 安装对比',
    },
    {
      id: 'same-engine',
      title: '同一引擎，Web 与桌面',
      body: 'Studio 与浏览器产品共享同一底层 CAD 引擎与核心能力。解析、渲染与编辑的改进可同时惠及两端 — 一套技术栈，两种使用方式。',
      image: FEATURE_IMAGES.sameEngine,
      imageAlt: '共用 CAD 引擎驱动 Web 产品与 MLightCAD Studio',
    },
    {
      id: 'platforms',
      title: '跨平台安装包',
      body: '从 GitHub Releases 下载 Windows、macOS 与 Linux 安装包。按平台选择包体，几分钟即可开始处理图纸。',
      image: FEATURE_IMAGES.platforms,
      imageAlt: 'MLightCAD Studio 的 Windows、macOS 与 Linux 安装包',
    },
  ],
  useCasesTitle: '适用场景',
  useCasesLead: '更偏好独立桌面应用处理本地图纸的工程师与团队 — 同时保留共用的 MLightCAD 引擎。',
  useCasesImage: USE_CASES_IMAGE,
  useCasesImageAlt: '桌面 CAD、离线作业与本地文件工作流的适用场景',
  useCases: [
    '希望使用原生应用而非浏览器标签页的工程师',
    '在离线或气隙环境中处理本地文件的团队',
    '需要 DWG/DXF 查看与编辑、但不想安装重量级 CAD 席位的用户',
    '已在 Web 端使用 MLightCAD、并希望在桌面使用同一引擎的组织',
  ],
  ctaTitle: '准备好试用 MLightCAD Studio 了吗？',
  ctaLead: '下载适合你平台的最新版本 — 免费开源，MIT 许可。',
  editorCta: '在浏览器中试用 CAD Editor',
  editorHref: EDITOR_HREF,
}

export const mlightcadStudioJa: MlightcadStudioCopy = {
  metaTitle: 'MLightCAD Studio — 軽量デスクトップ DWG/DXF CAD | MLightCAD',
  metaDescription:
    'クロスプラットフォームのデスクトップ CAD。DWG/DXF をオフラインで表示・計測・注釈・編集。Tauri 製で Web 版と同じエンジン — Windows / macOS / Linux 向けの驚くほど小さなインストーラー。',
  metaKeywords:
    'MLightCAD Studio, デスクトップ CAD, DWG エディタ, DXF エディタ, オフライン CAD, Tauri CAD, 軽量 CAD',
  eyebrow: 'デスクトップ CAD',
  title: 'MLightCAD Studio',
  lead: '驚くほど小さなデスクトップ CAD。Windows / macOS / Linux で DWG/DXF を完全オフラインで表示・計測・注釈・編集。Web 製品と同じエンジンをネイティブアプリにパッケージ。',
  downloadCta: 'ダウンロード',
  downloadHref: DOWNLOAD_HREF,
  githubCta: 'GitHub で見る',
  githubHref: GITHUB_HREF,
  articleCta: '紹介記事を読む',
  articleHref: ARTICLE_HREF,
  heroImageAlt: 'MLightCAD Studio のデスクトップウィンドウで DWG を編集',
  highlightsLabel: '選ばれる理由',
  highlights: [
    '1 つのリリースページから Windows / macOS / Linux インストーラー',
    '内蔵 AI — エージェント、MCP、スマートブロック、PDF 復元',
    'Tauri 製 — 無料 LibreDWG では Windows 約 7 MB、商用 DWG エンジンなら 5 MB 未満も可能',
    'Web の CAD Viewer / CAD Editor と同じ CAD エンジン',
  ],
  featuresEyebrow: '製品ハイライト',
  featuresTitle: '肥大化しないデスクトップ CAD',
  featuresLead:
    'スタンドアロンアプリで慣れ親しんだ製図ワークフローを — 数百 MB のインストールやブラウザタブは不要。',
  features: [
    {
      id: 'workflow',
      title: 'フル 2D CAD ワークフロー',
      body: 'DWG/DXF を開き、ナビゲートとレンダリング、レイヤー管理、計測、注釈、エンティティ編集 — 従来の CAD に期待される日常作業。',
      image: FEATURE_IMAGES.workflow,
      imageAlt: 'MLightCAD Studio で図面を表示・計測・注釈・編集',
    },
    {
      id: 'ai',
      title: '内蔵 AI 機能',
      body: 'Studio には CAD 向け AI 機能が組み込まれています。ツール呼び出しはローカル実行され、図面データは端末から出ません。',
      points: [
        'AI Agent — 自然言語で指示すると、モデルが描画・照会・編集を実行。Simple / High の推論モードあり',
        'MCP — Claude Desktop や Cursor などの AI クライアントを接続し、図面を開いて照会・保存',
        'Smart Blocks — 同一コピーを検出してブロック参照に変換。文字だけ違うものは属性化可能',
        'PDF Drawing Recovery — PDF ベクタから CAD エンティティを再構築し、OCR で分解テキストを復元、寸法も回復',
      ],
      image: FEATURE_IMAGES.ai,
      imageAlt: 'ローカル図面を支援する AI エージェント',
    },
    {
      id: 'lightweight',
      title: '驚くほど小さなフットプリント',
      body: 'Tauri でパッケージし、フル Chromium を同梱せずに MLightCAD エンジンを再利用。公開ビルドは無料の LibreDWG Converter DWG パーサーを使うため、Windows インストーラーは約 7 MB。MLightCAD の商用 DWG エンジンなら 5 MB 未満にもできます — 従来の CAD インストールよりはるかに小さいままです。',
      image: FEATURE_IMAGES.lightweight,
      imageAlt: '軽量 Tauri パッケージと重量級 CAD インストールの比較',
    },
    {
      id: 'same-engine',
      title: '1 つのエンジン、Web とデスクトップ',
      body: 'Studio はブラウザ製品と同じ CAD エンジンとコア機能を共有。解析・描画・編集の改善が両方に届く — 1 つのスタック、2 つの体験。',
      image: FEATURE_IMAGES.sameEngine,
      imageAlt: '共通 CAD エンジンが Web と Studio を駆動',
    },
    {
      id: 'platforms',
      title: 'クロスプラットフォームインストーラー',
      body: 'GitHub Releases から Windows / macOS / Linux 用を入手。プラットフォームに合うパッケージを選び、数分で作業開始。',
      image: FEATURE_IMAGES.platforms,
      imageAlt: 'MLightCAD Studio の各 OS 向けインストーラー',
    },
  ],
  useCasesTitle: '想定ユーザー',
  useCasesLead: 'ローカル図面向けにスタンドアロンアプリを好むエンジニアとチーム — 共有 MLightCAD エンジンはそのまま。',
  useCasesImage: USE_CASES_IMAGE,
  useCasesImageAlt: 'デスクトップ CAD・オフライン作業・ローカルファイル向けユースケース',
  useCases: [
    'ブラウザタブよりネイティブアプリを望むエンジニア',
    'オフラインやエアギャップ環境でローカルファイルを扱うチーム',
    '重量級 CAD シートなしで DWG/DXF の表示・編集が必要なユーザー',
    'Web で MLightCAD を使い、デスクトップでも同じエンジンが欲しい組織',
  ],
  ctaTitle: 'MLightCAD Studio を試しますか？',
  ctaLead: 'お使いのプラットフォーム向け最新ビルドをダウンロード — MIT ライセンスの無料オープンソース。',
  editorCta: 'ブラウザで CAD Editor を試す',
  editorHref: EDITOR_HREF,
}

export const mlightcadStudioKo: MlightcadStudioCopy = {
  metaTitle: 'MLightCAD Studio — 가벼운 데스크톱 DWG/DXF CAD | MLightCAD',
  metaDescription:
    '크로스 플랫폼 데스크톱 CAD. DWG/DXF를 오프라인으로 보기·측정·주석·편집. Tauri 기반, 웹과 동일 엔진 — Windows, macOS, Linux용 매우 작은 설치 패키지.',
  metaKeywords:
    'MLightCAD Studio, 데스크톱 CAD, DWG 편집기, DXF 편집기, 오프라인 CAD, Tauri CAD, 경량 CAD',
  eyebrow: '데스크톱 CAD',
  title: 'MLightCAD Studio',
  lead: '놀랍도록 작은 데스크톱 CAD. Windows, macOS, Linux에서 DWG/DXF를 완전히 오프라인으로 보고, 측정하고, 주석을 달고, 편집합니다. 웹 제품과 같은 엔진을 네이티브 앱으로 패키징했습니다.',
  downloadCta: '다운로드',
  downloadHref: DOWNLOAD_HREF,
  githubCta: 'GitHub에서 보기',
  githubHref: GITHUB_HREF,
  articleCta: '소개 글 읽기',
  articleHref: ARTICLE_HREF,
  heroImageAlt: 'MLightCAD Studio 데스크톱 창에서 DWG 편집',
  highlightsLabel: '선택하는 이유',
  highlights: [
    '하나의 릴리스 페이지에서 Windows, macOS, Linux 설치 파일',
    '내장 AI — 에이전트, MCP, 스마트 블록, PDF 복원',
    'Tauri 기반 — 무료 LibreDWG면 Windows 약 7 MB, 상용 DWG 엔진이면 5 MB 미만',
    '웹 CAD Viewer / CAD Editor와 동일한 CAD 엔진',
  ],
  featuresEyebrow: '제품 하이라이트',
  featuresTitle: '비대해지지 않는 데스크톱 CAD',
  featuresLead:
    '독립 앱에서 익숙한 제도 워크플로를 — 수백 MB 설치나 브라우저 탭 없이도.',
  features: [
    {
      id: 'workflow',
      title: '완전한 2D CAD 워크플로',
      body: 'DWG/DXF를 열고 탐색·렌더링, 레이어 관리, 기하 측정, 주석 추가, 엔티티 편집 — 전통 CAD에서 기대하는 일상 작업.',
      image: FEATURE_IMAGES.workflow,
      imageAlt: 'MLightCAD Studio에서 도면 보기·측정·주석·편집',
    },
    {
      id: 'ai',
      title: '내장 AI 기능',
      body: 'Studio에는 CAD용 AI 기능이 내장되어 있습니다. 도구 호출은 로컬에서 실행되며, 도면 데이터는 기기를 떠나지 않습니다.',
      points: [
        'AI Agent — 자연어로 요청하면 모델이 그리기·조회·편집을 수행. Simple / High 추론 모드 지원',
        'MCP — Claude Desktop, Cursor 등 AI 클라이언트를 연결해 도면을 열고 조회·저장',
        'Smart Blocks — 동일 사본을 찾아 블록 참조로 변환. 텍스트만 다른 사본은 속성으로 전환 가능',
        'PDF Drawing Recovery — PDF 벡터에서 CAD 엔티티를 재구성하고, OCR로 분해된 텍스트를 복원하며 치수도 복구',
      ],
      image: FEATURE_IMAGES.ai,
      imageAlt: '로컬 도면을 돕는 AI 에이전트',
    },
    {
      id: 'lightweight',
      title: '놀랍도록 작은 용량',
      body: 'Tauri로 패키징해 전체 Chromium 없이 MLightCAD 엔진을 재사용합니다. 공개 빌드는 무료 LibreDWG Converter DWG 파서를 쓰므로 Windows 설치 파일은 약 7 MB입니다. MLightCAD 상용 DWG 엔진을 쓰면 5 MB 미만도 가능하며, 여전히 전통 CAD 설치보다 훨씬 작습니다.',
      image: FEATURE_IMAGES.lightweight,
      imageAlt: '가벼운 Tauri 패키지와 무거운 CAD 설치 비교',
    },
    {
      id: 'same-engine',
      title: '하나의 엔진, 웹과 데스크톱',
      body: 'Studio는 브라우저 제품과 동일한 CAD 엔진과 핵심 기능을 공유합니다. 파싱·렌더링·편집 개선이 양쪽 모두에 적용됩니다.',
      image: FEATURE_IMAGES.sameEngine,
      imageAlt: '공통 CAD 엔진이 웹과 Studio를 구동',
    },
    {
      id: 'platforms',
      title: '크로스 플랫폼 설치 파일',
      body: 'GitHub Releases에서 Windows, macOS, Linux용을 받으세요. 플랫폼에 맞는 패키지를 고르면 몇 분 안에 시작할 수 있습니다.',
      image: FEATURE_IMAGES.platforms,
      imageAlt: 'MLightCAD Studio의 OS별 설치 파일',
    },
  ],
  useCasesTitle: '이런 분들께',
  useCasesLead: '로컬 도면용 독립 데스크톱 앱을 선호하는 엔지니어와 팀 — 공유 MLightCAD 엔진은 그대로.',
  useCasesImage: USE_CASES_IMAGE,
  useCasesImageAlt: '데스크톱 CAD, 오프라인 작업, 로컬 파일 워크플로 사용 사례',
  useCases: [
    '브라우저 탭 대신 네이티브 앱을 원하는 엔지니어',
    '오프라인·에어갭 환경에서 로컬 파일을 다루는 팀',
    '무거운 CAD 시트 없이 DWG/DXF 보기·편집이 필요한 사용자',
    '웹에서 MLightCAD를 쓰며 데스크톱에서도 같은 엔진이 필요한 조직',
  ],
  ctaTitle: 'MLightCAD Studio를 사용해 볼까요?',
  ctaLead: '플랫폼에 맞는 최신 빌드를 다운로드하세요 — MIT 라이선스의 무료 오픈 소스.',
  editorCta: '브라우저에서 CAD Editor 체험',
  editorHref: EDITOR_HREF,
}

export const mlightcadStudioEs: MlightcadStudioCopy = {
  metaTitle: 'MLightCAD Studio — CAD de escritorio ligero DWG/DXF | MLightCAD',
  metaDescription:
    'CAD de escritorio multiplataforma para DWG/DXF: ver, medir, anotar y editar totalmente sin conexión. Construido con Tauri sobre el mismo motor que la web — instaladores sorprendentemente pequeños para Windows, macOS y Linux.',
  metaKeywords:
    'MLightCAD Studio, CAD escritorio, editor DWG, editor DXF, CAD offline, Tauri CAD, CAD ligero',
  eyebrow: 'CAD de escritorio',
  title: 'MLightCAD Studio',
  lead: 'Una app CAD de escritorio sorprendentemente pequeña para DWG/DXF — ver, medir, anotar y editar totalmente sin conexión en Windows, macOS y Linux. El mismo motor que los productos web, empaquetado como app nativa.',
  downloadCta: 'Descargar',
  downloadHref: DOWNLOAD_HREF,
  githubCta: 'Ver en GitHub',
  githubHref: GITHUB_HREF,
  articleCta: 'Leer la historia',
  articleHref: ARTICLE_HREF,
  heroImageAlt: 'Ventana de escritorio de MLightCAD Studio editando un DWG',
  highlightsLabel: 'Por qué lo eligen los equipos',
  highlights: [
    'Instaladores para Windows, macOS y Linux en una sola página de releases',
    'IA integrada — agente, MCP, bloques inteligentes y recuperación PDF',
    'Hecho con Tauri — Windows ~7 MB con LibreDWG gratis; menos de 5 MB con el motor DWG comercial',
    'El mismo motor CAD que CAD Viewer y CAD Editor en la web',
  ],
  featuresEyebrow: 'Aspectos destacados',
  featuresTitle: 'CAD de escritorio sin hinchazón',
  featuresLead:
    'Un flujo de dibujo familiar en una app independiente — sin cientos de megabytes de instalación ni una pestaña del navegador por medio.',
  features: [
    {
      id: 'workflow',
      title: 'Flujo 2D CAD completo',
      body: 'Abre DWG y DXF, navega y renderiza, gestiona capas, mide geometría, añade anotaciones y edita entidades — el trabajo diario que se espera de un CAD tradicional.',
      image: FEATURE_IMAGES.workflow,
      imageAlt: 'Ver, medir, anotar y editar en MLightCAD Studio',
    },
    {
      id: 'ai',
      title: 'Capacidades de IA integradas',
      body: 'Studio incluye herramientas CAD orientadas a IA. Las llamadas a herramientas se ejecutan en local — los datos del dibujo no salen del equipo.',
      points: [
        'AI Agent — describe lo que necesitas en lenguaje natural; el modelo dibuja, consulta y edita por ti, con modos Simple y High',
        'MCP — conecta Claude Desktop, Cursor y otros clientes de IA para abrir dibujos, consultar entidades y guardar resultados',
        'Smart Blocks — encuentra copias idénticas y las convierte en referencias de bloque; variantes solo de texto pasan a atributos',
        'PDF Drawing Recovery — reconstruye entidades CAD desde vectores PDF, recupera texto explotado con OCR y restaura cotas',
      ],
      image: FEATURE_IMAGES.ai,
      imageAlt: 'Agente de IA asistiendo con un dibujo local',
    },
    {
      id: 'lightweight',
      title: 'Huella sorprendentemente pequeña',
      body: 'Empaquetado con Tauri para reutilizar el motor MLightCAD sin incluir Chromium completo. Las builds públicas usan el parser DWG gratuito LibreDWG Converter, así que los instaladores de Windows pesan unos 7 MB. Con el motor DWG comercial de MLightCAD, el paquete puede pesar menos de 5 MB — sigue siendo mucho más pequeño que un CAD tradicional.',
      image: FEATURE_IMAGES.lightweight,
      imageAlt: 'Paquete Tauri ligero frente a instalaciones CAD pesadas',
    },
    {
      id: 'same-engine',
      title: 'Un motor, web y escritorio',
      body: 'Studio comparte el mismo motor CAD y capacidades centrales que los productos del navegador. Las mejoras benefician ambas experiencias.',
      image: FEATURE_IMAGES.sameEngine,
      imageAlt: 'Motor CAD compartido impulsando web y Studio',
    },
    {
      id: 'platforms',
      title: 'Instaladores multiplataforma',
      body: 'Descarga instaladores para Windows, macOS y Linux desde GitHub Releases. Elige el paquete de tu plataforma y empieza en minutos.',
      image: FEATURE_IMAGES.platforms,
      imageAlt: 'Instaladores de Windows, macOS y Linux para MLightCAD Studio',
    },
  ],
  useCasesTitle: 'Para quién es',
  useCasesLead:
    'Ingenieros y equipos que prefieren una app de escritorio para dibujos locales — sin renunciar al motor MLightCAD compartido.',
  useCasesImage: USE_CASES_IMAGE,
  useCasesImageAlt: 'Casos de uso de CAD de escritorio, trabajo offline y archivos locales',
  useCases: [
    'Ingenieros que quieren una app nativa en lugar de una pestaña del navegador',
    'Equipos que trabajan con archivos locales en entornos offline o air-gapped',
    'Usuarios que necesitan ver y editar DWG/DXF sin un asiento CAD pesado',
    'Organizaciones que ya usan MLightCAD en la web y quieren el mismo motor en el escritorio',
  ],
  ctaTitle: '¿Listo para probar MLightCAD Studio?',
  ctaLead: 'Descarga la última build para tu plataforma — gratis y de código abierto bajo licencia MIT.',
  editorCta: 'Probar CAD Editor en el navegador',
  editorHref: EDITOR_HREF,
}

export const mlightcadStudioPt: MlightcadStudioCopy = {
  metaTitle: 'MLightCAD Studio — CAD desktop leve para DWG/DXF | MLightCAD',
  metaDescription:
    'CAD desktop multiplataforma para DWG/DXF: visualizar, medir, anotar e editar totalmente offline. Feito com Tauri no mesmo motor da web — instaladores surpreendentemente pequenos para Windows, macOS e Linux.',
  metaKeywords:
    'MLightCAD Studio, CAD desktop, editor DWG, editor DXF, CAD offline, Tauri CAD, CAD leve',
  eyebrow: 'CAD desktop',
  title: 'MLightCAD Studio',
  lead: 'Um app CAD desktop surpreendentemente pequeno para DWG/DXF — visualizar, medir, anotar e editar totalmente offline no Windows, macOS e Linux. O mesmo motor dos produtos web, empacotado como app nativo.',
  downloadCta: 'Baixar',
  downloadHref: DOWNLOAD_HREF,
  githubCta: 'Ver no GitHub',
  githubHref: GITHUB_HREF,
  articleCta: 'Ler a história',
  articleHref: ARTICLE_HREF,
  heroImageAlt: 'Janela desktop do MLightCAD Studio editando um DWG',
  highlightsLabel: 'Por que as equipes escolhem',
  highlights: [
    'Instaladores para Windows, macOS e Linux em uma única página de releases',
    'IA integrada — agente, MCP, blocos inteligentes e recuperação de PDF',
    'Feito com Tauri — Windows ~7 MB com LibreDWG gratuito; menos de 5 MB com o motor DWG comercial',
    'O mesmo motor CAD do CAD Viewer e CAD Editor na web',
  ],
  featuresEyebrow: 'Destaques do produto',
  featuresTitle: 'CAD desktop sem inchaço',
  featuresLead:
    'Um fluxo de desenho familiar em um app independente — sem centenas de megabytes de instalação nem uma aba do navegador no caminho.',
  features: [
    {
      id: 'workflow',
      title: 'Fluxo 2D CAD completo',
      body: 'Abra DWG e DXF, navegue e renderize, gerencie camadas, meça geometria, adicione anotações e edite entidades — o trabalho diário esperado de um CAD tradicional.',
      image: FEATURE_IMAGES.workflow,
      imageAlt: 'Visualizar, medir, anotar e editar no MLightCAD Studio',
    },
    {
      id: 'ai',
      title: 'Recursos de IA integrados',
      body: 'O Studio inclui ferramentas CAD orientadas a IA. As chamadas de ferramentas rodam localmente — os dados do desenho ficam na máquina.',
      points: [
        'AI Agent — descreva o que precisa em linguagem natural; o modelo desenha, consulta e edita por você, com modos Simple e High',
        'MCP — conecte Claude Desktop, Cursor e outros clientes de IA para abrir desenhos, consultar entidades e salvar resultados',
        'Smart Blocks — encontre cópias idênticas e converta em referências de bloco; variantes só de texto viram atributos',
        'PDF Drawing Recovery — reconstrua entidades CAD a partir de vetores PDF, recupere texto explodido com OCR e restaure cotas',
      ],
      image: FEATURE_IMAGES.ai,
      imageAlt: 'Agente de IA assistindo com um desenho local',
    },
    {
      id: 'lightweight',
      title: 'Pegada surpreendentemente pequena',
      body: 'Empacotado com Tauri para reutilizar o motor MLightCAD sem incluir Chromium completo. As builds públicas usam o parser DWG gratuito LibreDWG Converter, então os instaladores Windows ficam em cerca de 7 MB. Com o motor DWG comercial da MLightCAD, o pacote pode ter menos de 5 MB — ainda bem menor que um CAD tradicional.',
      image: FEATURE_IMAGES.lightweight,
      imageAlt: 'Pacote Tauri leve versus instalações CAD pesadas',
    },
    {
      id: 'same-engine',
      title: 'Um motor, web e desktop',
      body: 'O Studio compartilha o mesmo motor CAD e capacidades centrais dos produtos no navegador. Melhorias beneficiam ambas as experiências.',
      image: FEATURE_IMAGES.sameEngine,
      imageAlt: 'Motor CAD compartilhado alimentando web e Studio',
    },
    {
      id: 'platforms',
      title: 'Instaladores multiplataforma',
      body: 'Baixe instaladores para Windows, macOS e Linux no GitHub Releases. Escolha o pacote da sua plataforma e comece em minutos.',
      image: FEATURE_IMAGES.platforms,
      imageAlt: 'Instaladores Windows, macOS e Linux do MLightCAD Studio',
    },
  ],
  useCasesTitle: 'Para quem é',
  useCasesLead:
    'Engenheiros e equipes que preferem um app desktop para desenhos locais — sem abrir mão do motor MLightCAD compartilhado.',
  useCasesImage: USE_CASES_IMAGE,
  useCasesImageAlt: 'Casos de uso de CAD desktop, trabalho offline e arquivos locais',
  useCases: [
    'Engenheiros que querem um app nativo em vez de uma aba do navegador',
    'Equipes que trabalham com arquivos locais em ambientes offline ou air-gapped',
    'Usuários que precisam ver e editar DWG/DXF sem um assento CAD pesado',
    'Organizações que já usam MLightCAD na web e querem o mesmo motor no desktop',
  ],
  ctaTitle: 'Pronto para experimentar o MLightCAD Studio?',
  ctaLead: 'Baixe a build mais recente para sua plataforma — gratuito e open source sob licença MIT.',
  editorCta: 'Experimentar CAD Editor no navegador',
  editorHref: EDITOR_HREF,
}

export const mlightcadStudioRu: MlightcadStudioCopy = {
  metaTitle: 'MLightCAD Studio — лёгкий настольный CAD для DWG/DXF | MLightCAD',
  metaDescription:
    'Кроссплатформенный настольный CAD для DWG/DXF: просмотр, измерение, аннотации и правка полностью офлайн. На Tauri с тем же движком, что и веб — удивительно маленькие установщики для Windows, macOS и Linux.',
  metaKeywords:
    'MLightCAD Studio, настольный CAD, редактор DWG, редактор DXF, офлайн CAD, Tauri CAD, лёгкий CAD',
  eyebrow: 'Настольный CAD',
  title: 'MLightCAD Studio',
  lead: 'Удивительно маленькое настольное CAD-приложение для DWG/DXF — просмотр, измерение, аннотации и правка полностью офлайн на Windows, macOS и Linux. Тот же движок, что у веб-продуктов, в нативном приложении.',
  downloadCta: 'Скачать',
  downloadHref: DOWNLOAD_HREF,
  githubCta: 'Смотреть на GitHub',
  githubHref: GITHUB_HREF,
  articleCta: 'Читать статью',
  articleHref: ARTICLE_HREF,
  heroImageAlt: 'Окно MLightCAD Studio с редактированием DWG',
  highlightsLabel: 'Почему выбирают',
  highlights: [
    'Установщики для Windows, macOS и Linux на одной странице релизов',
    'Встроенный ИИ — агент, MCP, умные блоки и восстановление PDF',
    'На Tauri — Windows ~7 МБ с бесплатным LibreDWG; меньше 5 МБ с коммерческим DWG-движком',
    'Тот же CAD-движок, что у CAD Viewer и CAD Editor в вебе',
  ],
  featuresEyebrow: 'Возможности продукта',
  featuresTitle: 'Настольный CAD без раздувания',
  featuresLead:
    'Привычный чертёжный процесс в отдельном приложении — без сотен мегабайт установки и без вкладки браузера.',
  features: [
    {
      id: 'workflow',
      title: 'Полный 2D CAD-процесс',
      body: 'Открывайте DWG и DXF, навигируйте и рендерите, управляйте слоями, измеряйте геометрию, добавляйте аннотации и редактируйте объекты — повседневная работа, ожидаемая от традиционного CAD.',
      image: FEATURE_IMAGES.workflow,
      imageAlt: 'Просмотр, измерение, аннотации и правка в MLightCAD Studio',
    },
    {
      id: 'ai',
      title: 'Встроенные возможности ИИ',
      body: 'Studio включает CAD-инструменты с ИИ. Вызовы инструментов выполняются локально — данные чертежа не покидают машину.',
      points: [
        'AI Agent — опишите задачу на естественном языке; модель чертит, запрашивает и правит за вас, режимы Simple и High',
        'MCP — подключайте Claude Desktop, Cursor и другие ИИ-клиенты, чтобы открывать чертежи, запрашивать объекты и сохранять результаты',
        'Smart Blocks — находит одинаковые копии и превращает в ссылки на блоки; варианты только с текстом — в атрибуты',
        'PDF Drawing Recovery — восстанавливает CAD-сущности из PDF-векторов, возвращает взорванный текст через OCR и восстанавливает размеры',
      ],
      image: FEATURE_IMAGES.ai,
      imageAlt: 'ИИ-агент помогает с локальным чертежом',
    },
    {
      id: 'lightweight',
      title: 'Удивительно маленький размер',
      body: 'Упаковано на Tauri: движок MLightCAD без полного Chromium. Публичные сборки используют бесплатный DWG-парсер LibreDWG Converter, поэтому установщики Windows около 7 МБ. С коммерческим DWG-движком MLightCAD пакет может быть меньше 5 МБ — всё ещё намного легче традиционного CAD.',
      image: FEATURE_IMAGES.lightweight,
      imageAlt: 'Лёгкий пакет Tauri против тяжёлых CAD-установок',
    },
    {
      id: 'same-engine',
      title: 'Один движок — веб и десктоп',
      body: 'Studio делит тот же CAD-движок и базовые возможности с браузерными продуктами. Улучшения идут сразу в оба опыта.',
      image: FEATURE_IMAGES.sameEngine,
      imageAlt: 'Общий CAD-движок для веба и Studio',
    },
    {
      id: 'platforms',
      title: 'Кроссплатформенные установщики',
      body: 'Скачайте установщики для Windows, macOS и Linux с GitHub Releases. Выберите пакет для своей платформы и начните за минуты.',
      image: FEATURE_IMAGES.platforms,
      imageAlt: 'Установщики Windows, macOS и Linux для MLightCAD Studio',
    },
  ],
  useCasesTitle: 'Для кого',
  useCasesLead:
    'Инженеры и команды, которым нужно отдельное десктоп-приложение для локальных чертежей — без отказа от общего движка MLightCAD.',
  useCasesImage: USE_CASES_IMAGE,
  useCasesImageAlt: 'Сценарии настольного CAD, офлайн-работы и локальных файлов',
  useCases: [
    'Инженеры, которым нужно нативное приложение вместо вкладки браузера',
    'Команды с локальными файлами в офлайн или air-gapped средах',
    'Пользователи, которым нужен просмотр и правка DWG/DXF без тяжёлого CAD-места',
    'Организации, уже использующие MLightCAD в вебе и желающие тот же движок на десктопе',
  ],
  ctaTitle: 'Готовы попробовать MLightCAD Studio?',
  ctaLead: 'Скачайте последнюю сборку для своей платформы — бесплатно и с открытым исходным кодом под MIT.',
  editorCta: 'Попробовать CAD Editor в браузере',
  editorHref: EDITOR_HREF,
}

export const mlightcadStudioCs: MlightcadStudioCopy = {
  metaTitle: 'MLightCAD Studio — lehký desktopový CAD pro DWG/DXF | MLightCAD',
  metaDescription:
    'Multiplatformní desktopový CAD pro DWG/DXF: prohlížení, měření, anotace a úpravy zcela offline. Postaveno na Tauri se stejným enginem jako web — překvapivě malé instalátory pro Windows, macOS a Linux.',
  metaKeywords:
    'MLightCAD Studio, desktopový CAD, editor DWG, editor DXF, offline CAD, Tauri CAD, lehký CAD',
  eyebrow: 'Desktopový CAD',
  title: 'MLightCAD Studio',
  lead: 'Překvapivě malá desktopová CAD aplikace pro DWG/DXF — prohlížejte, měřte, anotujte a upravujte zcela offline na Windows, macOS a Linux. Stejný engine jako webové produkty, balený jako nativní aplikace.',
  downloadCta: 'Stáhnout',
  downloadHref: DOWNLOAD_HREF,
  githubCta: 'Zobrazit na GitHubu',
  githubHref: GITHUB_HREF,
  articleCta: 'Přečíst příběh',
  articleHref: ARTICLE_HREF,
  heroImageAlt: 'Okno MLightCAD Studio s úpravou DWG výkresu',
  highlightsLabel: 'Proč si ho týmy vybírají',
  highlights: [
    'Instalátory pro Windows, macOS a Linux na jedné stránce releasů',
    'Vestavěná AI — agent, MCP, chytré bloky a obnova PDF',
    'Postaveno na Tauri — Windows ~7 MB s bezplatným LibreDWG; pod 5 MB s komerčním DWG enginem',
    'Stejný CAD engine jako CAD Viewer a CAD Editor na webu',
  ],
  featuresEyebrow: 'Hlavní body produktu',
  featuresTitle: 'Desktopový CAD bez zbytečné váhy',
  featuresLead:
    'Známý výkresový workflow v samostatné aplikaci — bez stovek megabajtů instalace a bez karty prohlížeče v cestě.',
  features: [
    {
      id: 'workflow',
      title: 'Kompletní 2D CAD workflow',
      body: 'Otevřete DWG a DXF, navigujte a renderujte, spravujte vrstvy, měřte geometrii, přidávejte anotace a upravujte entity — každodenní práce očekávaná od tradičního CAD.',
      image: FEATURE_IMAGES.workflow,
      imageAlt: 'Prohlížení, měření, anotace a úpravy v MLightCAD Studio',
    },
    {
      id: 'ai',
      title: 'Vestavěné AI schopnosti',
      body: 'Studio obsahuje CAD nástroje orientované na AI. Volání nástrojů běží lokálně — data výkresu neopouštějí počítač.',
      points: [
        'AI Agent — popište potřebu přirozeným jazykem; model za vás kreslí, dotazuje a upravuje, režimy Simple a High',
        'MCP — připojte Claude Desktop, Cursor a další AI klienty k otevírání výkresů, dotazům na entity a ukládání výsledků',
        'Smart Blocks — najde stejné kopie a převede je na blokové reference; varianty jen s textem se stanou atributy',
        'PDF Drawing Recovery — znovu sestaví CAD entity z PDF vektorů, OCR obnoví rozložený text a obnoví kóty',
      ],
      image: FEATURE_IMAGES.ai,
      imageAlt: 'AI agent pomáhá s lokálním výkresem',
    },
    {
      id: 'lightweight',
      title: 'Překvapivě malá stopa',
      body: 'Baleno s Tauri, aby se znovu použil engine MLightCAD bez kompletního Chromia. Veřejné buildy používají bezplatný DWG parser LibreDWG Converter, takže instalátory Windows mají kolem 7 MB. S komerčním DWG enginem MLightCAD může být balíček pod 5 MB — stále mnohem menší než tradiční CAD.',
      image: FEATURE_IMAGES.lightweight,
      imageAlt: 'Lehký balíček Tauri versus těžké CAD instalace',
    },
    {
      id: 'same-engine',
      title: 'Jeden engine, web i desktop',
      body: 'Studio sdílí stejný CAD engine a základní schopnosti jako prohlížečové produkty. Vylepšení prospívají oběma zážitkům.',
      image: FEATURE_IMAGES.sameEngine,
      imageAlt: 'Sdílený CAD engine pohání web i Studio',
    },
    {
      id: 'platforms',
      title: 'Multiplatformní instalátory',
      body: 'Stáhněte instalátory pro Windows, macOS a Linux z GitHub Releases. Vyberte balíček pro svou platformu a začněte během minut.',
      image: FEATURE_IMAGES.platforms,
      imageAlt: 'Instalátory Windows, macOS a Linux pro MLightCAD Studio',
    },
  ],
  useCasesTitle: 'Pro koho je',
  useCasesLead:
    'Inženýři a týmy, kteří preferují samostatnou desktopovou aplikaci pro místní výkresy — bez vzdání se sdíleného enginu MLightCAD.',
  useCasesImage: USE_CASES_IMAGE,
  useCasesImageAlt: 'Případy užití desktopového CAD, offline práce a místních souborů',
  useCases: [
    'Inženýři, kteří chtějí nativní aplikaci místo karty prohlížeče',
    'Týmy pracující s místními soubory v offline nebo air-gapped prostředí',
    'Uživatelé, kteří potřebují prohlížet a upravovat DWG/DXF bez těžkého CAD místa',
    'Organizace, které už používají MLightCAD na webu a chtějí stejný engine na desktopu',
  ],
  ctaTitle: 'Připraveni vyzkoušet MLightCAD Studio?',
  ctaLead: 'Stáhněte nejnovější build pro svou platformu — zdarma a open source pod licencí MIT.',
  editorCta: 'Vyzkoušet CAD Editor v prohlížeči',
  editorHref: EDITOR_HREF,
}
