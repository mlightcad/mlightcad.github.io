/** Localized copy for the industry solutions page. */
export interface UseCasesCopy {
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
  industryTitle: string
  industryLead: string
  cases: { id: string; title: string; body: string }[]
}

export const useCasesEn: UseCasesCopy = {
  metaTitle: 'Industry Solutions — Construction, Manufacturing & GIS | MLightCAD',
  metaDescription:
    'Embed DWG/DXF into construction, manufacturing, GIS, and document management workflows — drawings inside the products people already use.',
  metaKeywords:
    'CAD SaaS, construction drawings browser, manufacturing DWG, GIS CAD, document management DWG, industry CAD, MLightCAD',
  eyebrow: 'Industry solutions',
  title: 'CAD where users already work',
  lead: 'Teams do not want another desktop CAD seat. They want drawings inside the products they already ship — construction, manufacturing, GIS, and document systems.',
  heroImageAlt:
    'CAD drawings embedded across construction, manufacturing, GIS, and SaaS products',
  primaryCta: 'Build with CAD SDK',
  primaryHref: '/cad-sdk.html',
  secondaryCta: 'Try CAD Viewer',
  secondaryHref: 'https://mlightcad.github.io/mlightcad/',
  cases: [
    {
      id: 'construction',
      title: 'Construction',
      body: 'Review construction drawings directly in the browser — field teams, PMs, and partners open the same DWG/DXF without installing AutoCAD.',
    },
    {
      id: 'manufacturing',
      title: 'Manufacturing',
      body: 'Embed DWG/DXF viewing into MES, ERP, or PLM so operators and planners inspect parts and layouts inside the tools they already use.',
    },
    {
      id: 'gis',
      title: 'GIS',
      body: 'Combine CAD drawings with geospatial workflows — open engineering drawings next to maps without standing up a separate CAD stack.',
    },
    {
      id: 'dms',
      title: 'Document management',
      body: 'Preview engineering drawings in your DMS or vault without desktop CAD software — pan, zoom, layers, and measure in the tab.',
    },
  ],
  industryTitle: 'By industry',
  industryLead:
    'Construction, manufacturing, GIS, and document systems need drawings inside the tools people already use.',
}

export const useCasesZh: UseCasesCopy = {
  ...useCasesEn,
  metaTitle: '行业解决方案 — 面向施工、制造与 GIS 的 Web CAD | MLightCAD',
  metaDescription:
    '把 DWG/DXF 嵌入施工、制造、GIS 与文档管理工作流 — 让图纸出现在用户已经在用的产品里。',
  metaKeywords:
    'CAD SaaS, 施工图纸浏览器, 制造业 DWG, GIS CAD, 文档管理 DWG, 行业解决方案, MLightCAD',
  eyebrow: '行业解决方案',
  title: '把 CAD 嵌入现有产品',
  lead: '团队不想再买一套桌面 CAD。他们想在已有产品里直接看图 — 施工、制造、GIS 与文档系统。',
  heroImageAlt: 'CAD 图纸嵌入施工、制造、GIS 与 SaaS 产品',
  primaryCta: '用 CAD SDK 构建',
  secondaryCta: '试用 CAD Viewer',
  cases: [
    {
      id: 'construction',
      title: '施工与工程协同',
      body: '在浏览器中直接审阅施工图 — 现场、项目经理与合作方打开同一份 DWG/DXF，无需安装 AutoCAD。',
    },
    {
      id: 'manufacturing',
      title: '制造业',
      body: '把 DWG/DXF 查看嵌入 MES、ERP 或 PLM，让操作员与计划员在现有工具内检查零件与布局。',
    },
    {
      id: 'gis',
      title: 'GIS',
      body: '把 CAD 图纸与地理空间工作流结合 — 在地图旁打开工程图，无需另建 CAD 技术栈。',
    },
    {
      id: 'dms',
      title: '文档管理',
      body: '在 DMS 或图纸库中预览工程图，无需桌面 CAD — 在标签页内平移、缩放、图层与测量。',
    },
  ],
  industryTitle: '按行业',
  industryLead: '施工、制造、GIS 和文档系统，都需要把图纸放进用户已经在用的工具里。',
}

export const useCasesJa: UseCasesCopy = {
  ...useCasesEn,
  metaTitle: '業界ソリューション — 建設・製造・GIS 向け Web CAD | MLightCAD',
  metaDescription:
    'DWG/DXF を建設・製造・GIS・文書管理ワークフローへ — すでに使っている製品の中で図面を開く。',
  eyebrow: '業界ソリューション',
  title: '既存製品に CAD を置く',
  lead: 'チームは別のデスクトップ CAD 席を欲しくありません。既に出荷している製品の中で図面を見たい：建設、製造、GIS、文書システム。',
  heroImageAlt: '建設・製造・GIS・SaaS 製品に埋め込まれた CAD 図面',
  primaryCta: 'CAD SDK で構築',
  secondaryCta: 'CAD Viewer を試す',
  cases: [
    {
      id: 'construction',
      title: '建設',
      body: '施工図をブラウザで直接レビュー — 現場・PM・協力会社が同じ DWG/DXF を開き、AutoCAD 不要。',
    },
    {
      id: 'manufacturing',
      title: '製造',
      body: 'MES / ERP / PLM に DWG/DXF 表示を埋め込み、現場と計画が既存ツール内で部品・レイアウトを確認。',
    },
    {
      id: 'gis',
      title: 'GIS',
      body: 'CAD 図面と地理空間ワークフローを組み合わせ — 別 CAD スタックなしで地図の横に図面を開く。',
    },
    {
      id: 'dms',
      title: '文書管理',
      body: 'DMS や図面庫でエンジニアリング図面をプレビュー — タブ内でパン・ズーム・レイヤー・計測。',
    },
  ],
  industryTitle: '業界別',
  industryLead:
    '建設、製造、GIS、文書システムは、すでに使っているツールの中で図面を開く必要があります。',
}

export const useCasesKo: UseCasesCopy = {
  ...useCasesEn,
  metaTitle: '산업 솔루션 — 건설·제조·GIS용 Web CAD | MLightCAD',
  metaDescription:
    '건설, 제조, GIS, 문서 관리 워크플로에 DWG/DXF를 임베드합니다 — 사람들이 이미 쓰는 제품 안에서 도면을 엽니다.',
  eyebrow: '산업 솔루션',
  title: '사용자가 일하는 곳에 CAD를',
  lead: '팀은 또 다른 데스크톱 CAD 좌석을 원하지 않습니다. 이미 출하한 제품 안에서 도면을 보고 싶어 합니다 — 건설, 제조, GIS, 문서 시스템.',
  heroImageAlt: '건설·제조·GIS·SaaS 제품에 임베드된 CAD 도면',
  primaryCta: 'CAD SDK로 구축',
  secondaryCta: 'CAD Viewer 체험',
  cases: [
    {
      id: 'construction',
      title: '건설',
      body: '브라우저에서 시공 도면을 바로 리뷰 — 현장, PM, 협력사가 같은 DWG/DXF를 열고 AutoCAD 설치가 필요 없습니다.',
    },
    {
      id: 'manufacturing',
      title: '제조',
      body: 'MES·ERP·PLM에 DWG/DXF 보기를 넣어 작업자와 계획이 기존 도구 안에서 부품과 레이아웃을 확인합니다.',
    },
    {
      id: 'gis',
      title: 'GIS',
      body: 'CAD 도면과 지리공간 워크플로를 결합 — 별도 CAD 스택 없이 지도 옆에서 공학 도면을 엽니다.',
    },
    {
      id: 'dms',
      title: '문서 관리',
      body: 'DMS나 도면 저장소에서 공학 도면을 미리보기 — 탭에서 팬·줌·레이어·측정.',
    },
  ],
  industryTitle: '산업별',
  industryLead:
    '건설, 제조, GIS, 문서 시스템은 사람들이 이미 쓰는 도구 안에서 도면을 열어야 합니다.',
}

export const useCasesEs: UseCasesCopy = {
  ...useCasesEn,
  metaTitle: 'Soluciones por industria — Construcción, fabricación y GIS | MLightCAD',
  metaDescription:
    'Incruste DWG/DXF en construcción, fabricación, GIS y gestión documental — planos dentro de los productos que la gente ya usa.',
  eyebrow: 'Soluciones por industria',
  title: 'CAD donde ya trabajan',
  lead: 'Los equipos no quieren otro asiento de CAD de escritorio. Quieren dibujos dentro de los productos que ya envían: construcción, fabricación, GIS y sistemas documentales.',
  heroImageAlt:
    'Dibujos CAD incrustados en productos de construcción, fabricación, GIS y SaaS',
  primaryCta: 'Construir con CAD SDK',
  secondaryCta: 'Probar CAD Viewer',
  cases: [
    {
      id: 'construction',
      title: 'Construcción',
      body: 'Revise planos de obra en el navegador — campo, PMs y socios abren el mismo DWG/DXF sin instalar AutoCAD.',
    },
    {
      id: 'manufacturing',
      title: 'Fabricación',
      body: 'Incruste visualización DWG/DXF en MES, ERP o PLM para que operadores y planificadores inspeccionen piezas y layouts en las herramientas que ya usan.',
    },
    {
      id: 'gis',
      title: 'GIS',
      body: 'Combine dibujos CAD con flujos geoespaciales — abra planos de ingeniería junto a mapas sin un stack CAD aparte.',
    },
    {
      id: 'dms',
      title: 'Gestión documental',
      body: 'Previsualice planos de ingeniería en su DMS sin CAD de escritorio — pan, zoom, capas y medición en la pestaña.',
    },
  ],
  industryTitle: 'Por industria',
  industryLead:
    'Construcción, fabricación, GIS y sistemas documentales necesitan los planos dentro de las herramientas que la gente ya usa.',
}

export const useCasesPt: UseCasesCopy = {
  ...useCasesEn,
  metaTitle: 'Soluções por setor — Construção, manufatura e GIS | MLightCAD',
  metaDescription:
    'Incorpore DWG/DXF em construção, manufatura, GIS e gestão documental — desenhos dentro dos produtos que as pessoas já usam.',
  eyebrow: 'Soluções por setor',
  title: 'CAD onde os usuários já trabalham',
  lead: 'Times não querem outro assento de CAD desktop. Querem desenhos dentro dos produtos que já enviam: construção, manufatura, GIS e sistemas de documentos.',
  heroImageAlt:
    'Desenhos CAD incorporados em produtos de construção, manufatura, GIS e SaaS',
  primaryCta: 'Construir com CAD SDK',
  secondaryCta: 'Experimentar CAD Viewer',
  cases: [
    {
      id: 'construction',
      title: 'Construção',
      body: 'Revise desenhos de obra no navegador — campo, PMs e parceiros abrem o mesmo DWG/DXF sem instalar AutoCAD.',
    },
    {
      id: 'manufacturing',
      title: 'Manufatura',
      body: 'Incorpore visualização DWG/DXF em MES, ERP ou PLM para operadores e planejadores inspecionarem peças e layouts nas ferramentas que já usam.',
    },
    {
      id: 'gis',
      title: 'GIS',
      body: 'Combine desenhos CAD com fluxos geoespaciais — abra plantas de engenharia ao lado de mapas sem um stack CAD separado.',
    },
    {
      id: 'dms',
      title: 'Gestão documental',
      body: 'Pré-visualize desenhos de engenharia no DMS sem CAD desktop — pan, zoom, camadas e medição na aba.',
    },
  ],
  industryTitle: 'Por setor',
  industryLead:
    'Construção, manufatura, GIS e sistemas de documentos precisam dos desenhos dentro das ferramentas que as pessoas já usam.',
}

export const useCasesRu: UseCasesCopy = {
  ...useCasesEn,
  metaTitle: 'Отраслевые решения — строительство, производство и GIS | MLightCAD',
  metaDescription:
    'Встраивайте DWG/DXF в строительство, производство, GIS и документооборот — чертежи внутри продуктов, которыми уже пользуются.',
  eyebrow: 'Отраслевые решения',
  title: 'CAD там, где уже работают',
  lead: 'Командам не нужно ещё одно место desktop CAD. Им нужны чертежи внутри уже поставляемых продуктов — строительство, производство, GIS и документные системы.',
  heroImageAlt:
    'CAD-чертежи, встроенные в продукты строительства, производства, GIS и SaaS',
  primaryCta: 'Собрать на CAD SDK',
  secondaryCta: 'Попробовать CAD Viewer',
  cases: [
    {
      id: 'construction',
      title: 'Строительство',
      body: 'Просматривайте строительные чертежи прямо в браузере — полевые команды, PM и партнёры открывают тот же DWG/DXF без AutoCAD.',
    },
    {
      id: 'manufacturing',
      title: 'Производство',
      body: 'Встройте просмотр DWG/DXF в MES, ERP или PLM, чтобы операторы и планировщики смотрели детали и планировки в привычных инструментах.',
    },
    {
      id: 'gis',
      title: 'GIS',
      body: 'Сочетайте CAD-чертежи с геопространственными сценариями — открывайте инженерные чертежи рядом с картами без отдельного CAD-стека.',
    },
    {
      id: 'dms',
      title: 'Документооборот',
      body: 'Предпросмотр инженерных чертежей в DMS без desktop CAD — pan, zoom, слои и измерение во вкладке.',
    },
  ],
  industryTitle: 'По отраслям',
  industryLead:
    'Строительству, производству, GIS и документным системам нужны чертежи внутри инструментов, которыми люди уже пользуются.',
}

export const useCasesCs: UseCasesCopy = {
  ...useCasesEn,
  metaTitle: 'Oborová řešení — stavebnictví, výroba a GIS | MLightCAD',
  metaDescription:
    'Vložte DWG/DXF do stavebnictví, výroby, GIS a správy dokumentů — výkresy uvnitř produktů, které lidé už používají.',
  eyebrow: 'Oborová řešení',
  title: 'CAD tam, kde uživatelé pracují',
  lead: 'Týmy nechtějí další desktopové CAD místo. Chtějí výkresy uvnitř produktů, které už dodávají — stavebnictví, výroba, GIS a dokumentové systémy.',
  heroImageAlt:
    'CAD výkresy vložené do produktů pro stavebnictví, výrobu, GIS a SaaS',
  primaryCta: 'Stavět s CAD SDK',
  secondaryCta: 'Vyzkoušet CAD Viewer',
  cases: [
    {
      id: 'construction',
      title: 'Stavebnictví',
      body: 'Prohlížejte stavební výkresy přímo v prohlížeči — terén, PM i partneři otevřou stejný DWG/DXF bez instalace AutoCADu.',
    },
    {
      id: 'manufacturing',
      title: 'Výroba',
      body: 'Vložte prohlížení DWG/DXF do MES, ERP nebo PLM, aby operátoři a plánovači kontrolovali díly a layouty v nástrojích, které už používají.',
    },
    {
      id: 'gis',
      title: 'GIS',
      body: 'Kombinujte CAD výkresy s geoprostorovými workflows — otevírejte technické výkresy vedle map bez samostatného CAD stacku.',
    },
    {
      id: 'dms',
      title: 'Správa dokumentů',
      body: 'Náhled technických výkresů v DMS bez desktop CADu — pan, zoom, vrstvy a měření v záložce.',
    },
  ],
  industryTitle: 'Podle odvětví',
  industryLead:
    'Stavebnictví, výroba, GIS a dokumentové systémy potřebují výkresy v nástrojích, které lidé už používají.',
}
