/** Localized copy for the CAD Flow product page. */
export interface CadFlowCopy {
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
  painEyebrow: string
  painTitle: string
  painLead: string
  painItems: { title: string; body: string }[]
  capabilitiesEyebrow: string
  capabilitiesTitle: string
  capabilitiesLead: string
  capabilities: { id: string; title: string; body: string; outcome: string }[]
  differenceTitle: string
  differenceLead: string
  differenceItems: { title: string; body: string }[]
  ctaTitle: string
  ctaLead: string
  ctaPrimary: string
  ctaPrimaryHref: string
  ctaSecondary: string
  ctaSecondaryHref: string
}

const FLOW_DEMO = 'https://mlightcad.com/mlightcad/cad-flow/'

export const cadFlowEn: CadFlowCopy = {
  metaTitle: 'CAD Flow — Understand Every Drawing | MLightCAD',
  metaDescription:
    'AI-powered DWG/DXF understanding, extraction, editing, generation, and conversion in the browser. Attach one drawing, ask in plain language, get structured results.',
  metaKeywords:
    'CAD Flow, AI CAD, DWG extraction, BOM extraction, title block, drawing edit, drawing generation, DXF from image, DWG to PDF, MLightCAD',
  eyebrow: 'CAD Flow',
  title: 'Understand every drawing',
  lead: 'AI-powered DWG / DXF understanding · extraction · editing · generation · conversion — all in the browser, one file at a time.',
  heroImageAlt: 'CAD Flow: chat with a drawing to extract, edit, generate, and convert',
  primaryCta: 'Try CAD Flow',
  primaryHref: FLOW_DEMO,
  secondaryCta: 'See what it can do',
  secondaryHref: '#capabilities',
  painEyebrow: 'The reality',
  painTitle: 'Drawings still hide work that should be automatic',
  painLead:
    'Title blocks, BOMs, dimensions, and exports are everyday tasks. They should not require opening a heavy desktop CAD seat every time.',
  painItems: [
    {
      title: 'Data trapped on the sheet',
      body: 'Title-block fields, schedules, and measured sizes are visible to people — and opaque to most software.',
    },
    {
      title: 'Conversion is a chore',
      body: 'PDF, offline HTML, and PNG exports are needed constantly, but the tooling is scattered across apps.',
    },
    {
      title: 'Images are not CAD yet',
      body: 'Scans and photos of drawings stay as pictures until someone redraws them by hand.',
    },
  ],
  capabilitiesEyebrow: 'Capabilities',
  capabilitiesTitle: 'What CAD Flow helps you do',
  capabilitiesLead:
    'A focused AI workflow for one drawing: attach a file, pick a task, and work side by side with the canvas.',
  capabilities: [
    {
      id: 'extract',
      title: 'Information extraction',
      body: 'Pull title blocks and frames, BOMs and door/window schedules, dimensions, and drawing summaries into structured results you can reuse.',
      outcome: 'Turn geometry and text into tables and data.',
    },
    {
      id: 'edit',
      title: 'Drawing edits',
      body: 'Describe batch changes in plain language — move groups, rename layers, isolate a frame, insert standard blocks — and apply them on the live drawing. Coming soon to CAD Flow.',
      outcome: 'Finish repetitive edits without a custom macro for every request.',
    },
    {
      id: 'generate',
      title: 'Drawing generation',
      body: 'Restore an editable DXF from a drawing image, with live progressive preview on the canvas as the agent works.',
      outcome: 'Go from picture to CAD without redrawing every line.',
    },
    {
      id: 'convert',
      title: 'Drawing conversion',
      body: 'Export PDF, self-contained offline HTML, or PNG in one flow — without leaving the browser session.',
      outcome: 'Share and archive with the formats your team already uses.',
    },
  ],
  differenceTitle: 'Why CAD Flow feels different',
  differenceLead:
    'Built on the same script-first CAD Agent stack as CAD Viewer and CAD Editor — local execution, controlled tools, results you can check.',
  differenceItems: [
    {
      title: '100% browser',
      body: 'No backend required for the showcase. Parse and run AI tools client-side so drawings stay on the device.',
    },
    {
      title: 'Task-oriented',
      body: 'One file per run. Extraction, editing, generation, and conversion are first-class workflows on a focused canvas.',
    },
    {
      title: 'Same intelligence family',
      body: 'Shares the CAD script runtime with the in-app CAD Agent and MCP server — one brain, different surfaces.',
    },
  ],
  ctaTitle: 'Open a drawing and ask',
  ctaLead: 'Start with one DWG, DXF, or drawing image in the browser.',
  ctaPrimary: 'Try CAD Flow',
  ctaPrimaryHref: FLOW_DEMO,
  ctaSecondary: 'Explore AI solutions',
  ctaSecondaryHref: '/ai-cad.html',
}

export const cadFlowZh: CadFlowCopy = {
  ...cadFlowEn,
  metaTitle: 'CAD Flow — 帮你看懂每张图 | MLightCAD',
  metaDescription:
    '在浏览器中用 AI 理解、提取、修改、生成与转换 DWG/DXF：标题栏与 BOM、批量改图、从图还原可编辑 DXF、一键导出 PDF/HTML/PNG。',
  metaKeywords:
    'CAD Flow, AI CAD, DWG 提取, BOM 提取, 标题栏, 图纸修改, 图纸生成, 图片转 DXF, DWG 转 PDF, MLightCAD',
  eyebrow: 'CAD Flow',
  title: '帮你看懂每张图',
  lead: 'AI 驱动的 DWG / DXF 理解 · 提取 · 修改 · 生成 · 转换 — 纯浏览器，一次处理一张图。',
  heroImageAlt: 'CAD Flow：与图纸对话，完成提取、修改、生成与转换',
  primaryCta: '试用 CAD Flow',
  secondaryCta: '看看能做什么',
  painEyebrow: '现状',
  painTitle: '图纸里仍有大量不该再靠手做的事',
  painLead: '读图框、抽明细、对尺寸、出 PDF/HTML — 这些日常工作不该每次都打开沉重的桌面 CAD。',
  painItems: [
    {
      title: '信息锁在图面上',
      body: '标题栏字段、明细表、尺寸对人眼一目了然 — 对大多数软件却只是散落的几何与文字。',
    },
    {
      title: '转换工具分散',
      body: 'PDF、离线 HTML、PNG 导出天天要用，却散落在不同应用里。',
    },
    {
      title: '图片还不是 CAD',
      body: '扫描件与照片停在像素层，直到有人手动画一遍。',
    },
  ],
  capabilitiesEyebrow: '能力',
  capabilitiesTitle: 'CAD Flow 能帮你做什么',
  capabilitiesLead: '面向单张图纸的 AI 工作流：附上文件、选择任务，与画布并排完成工作。',
  capabilities: [
    {
      id: 'extract',
      title: '信息提取',
      body: '抽取标题栏与图框、BOM 与门窗表、尺寸与图纸摘要，得到可复用的结构化结果。',
      outcome: '把几何与文字变成表格与数据。',
    },
    {
      id: 'edit',
      title: '图纸修改',
      body: '用自然语言描述批量变更 — 移动实体组、重命名图层、按图框隔离、插入标准块 — 直接作用在当前图纸上。CAD Flow 即将支持。',
      outcome: '重复修改不必再为每个需求写专用宏。',
    },
    {
      id: 'generate',
      title: '图纸生成',
      body: '从图纸图像还原可编辑 DXF，并在画布上随 Agent 进度实时预览。',
      outcome: '从图片到 CAD，不必逐条重画。',
    },
    {
      id: 'convert',
      title: '图纸转换',
      body: '在同一次流程中导出 PDF、自包含离线 HTML 或 PNG — 无需离开浏览器会话。',
      outcome: '用团队已经在用的格式分享与归档。',
    },
  ],
  differenceTitle: '为什么体验不一样',
  differenceLead:
    '与 CAD Viewer / CAD Editor 同源的脚本优先 CAD Agent 技术栈 — 本地执行、受控工具、结果可核对。',
  differenceItems: [
    {
      title: '纯浏览器',
      body: '展示版无需后端。解析与 AI 工具在客户端运行，图纸留在本机。',
    },
    {
      title: '任务导向',
      body: '一次一张图。提取、修改、生成、转换是一等能力，在专注的画布上完成。',
    },
    {
      title: '同一套智能',
      body: '与应用内 CAD Agent、MCP Server 共享 CAD 脚本运行时 — 一个大脑，多种入口。',
    },
  ],
  ctaTitle: '打开一张图，直接提问',
  ctaLead: '在浏览器中从一份 DWG、DXF 或图纸图像开始。',
  ctaPrimary: '试用 CAD Flow',
  ctaSecondary: '了解 AI 解决方案',
}

export const cadFlowJa: CadFlowCopy = {
  ...cadFlowEn,
  metaTitle: 'CAD Flow — 図面を理解する | MLightCAD',
  metaDescription:
    'ブラウザで AI による DWG/DXF の理解・抽出・編集・生成・変換。1 枚の図面を添付し、自然言語で依頼して構造化結果を得ます。',
  metaKeywords:
    'CAD Flow, AI CAD, DWG 抽出, BOM 抽出, 表題欄, 図面編集, 図面生成, 画像から DXF, DWG to PDF, MLightCAD',
  title: '図面を理解する',
  lead: 'AI による DWG / DXF の理解 · 抽出 · 編集 · 生成 · 変換 — すべてブラウザで、1 ファイルずつ。',
  heroImageAlt: 'CAD Flow：図面と対話し、抽出・編集・生成・変換',
  primaryCta: 'CAD Flow を試す',
  secondaryCta: 'できることを見る',
  painEyebrow: '現実',
  painTitle: '図面にはまだ手作業のままの仕事が残っている',
  painLead:
    '表題欄、BOM、寸法、書き出しは日常業務です。そのたびに重いデスクトップ CAD を開く必要はありません。',
  painItems: [
    {
      title: 'データが図面上に閉じ込められている',
      body: '表題欄フィールド、明細、測定寸法は人には見えるが、多くのソフトには不透明なままです。',
    },
    {
      title: '変換が手間',
      body: 'PDF・オフライン HTML・PNG の書き出しは毎日必要ですが、ツールはアプリごとに散らばっています。',
    },
    {
      title: '画像はまだ CAD ではない',
      body: 'スキャンや写真は、誰かが手で描き直すまでピクセルのままです。',
    },
  ],
  capabilitiesEyebrow: 'できること',
  capabilitiesTitle: 'CAD Flow が助けること',
  capabilitiesLead:
    '1 枚の図面向けの AI ワークフロー：ファイルを添付し、タスクを選び、キャンバスと並んで作業します。',
  capabilities: [
    {
      id: 'extract',
      title: '情報抽出',
      body: '表題欄と図枠、BOM と建具表、寸法、図面要約を再利用できる構造化結果に取り出します。',
      outcome: '幾何と文字を表とデータに変える。',
    },
    {
      id: 'edit',
      title: '図面編集',
      body: '自然言語で一括変更を指示 — グループ移動、レイヤー名変更、図枠の分離、標準ブロック挿入 — を開いている図面に適用。CAD Flow でまもなく対応。',
      outcome: '要求ごとに専用マクロを書かずに繰り返し編集を終える。',
    },
    {
      id: 'generate',
      title: '図面生成',
      body: '図面画像から編集可能な DXF を復元し、Agent の進行に合わせてキャンバスでライブプレビュー。',
      outcome: '線を一本ずつ描き直さずに画像から CAD へ。',
    },
    {
      id: 'convert',
      title: '図面変換',
      body: '同じフローで PDF・自己完結のオフライン HTML・PNG を書き出し — ブラウザセッションを離れずに。',
      outcome: 'チームがすでに使う形式で共有・保管。',
    },
  ],
  differenceTitle: 'なぜ体験が違うのか',
  differenceLead:
    'CAD Viewer / CAD Editor と同じスクリプト優先の CAD Agent スタック — ローカル実行、制御されたツール、確認できる結果。',
  differenceItems: [
    {
      title: '100% ブラウザ',
      body: 'ショーケースにバックエンドは不要。解析と AI ツールはクライアント側で動き、図面は端末に残ります。',
    },
    {
      title: 'タスク志向',
      body: '1 回 1 ファイル。抽出・編集・生成・変換は、集中したキャンバス上の一等機能です。',
    },
    {
      title: '同じ知能ファミリー',
      body: 'アプリ内 CAD Agent と MCP サーバーと CAD スクリプト実行系を共有 — ひとつの頭脳、複数の入口。',
    },
  ],
  ctaTitle: '図面を開いて尋ねる',
  ctaLead: 'ブラウザで 1 つの DWG、DXF、または図面画像から始めます。',
  ctaPrimary: 'CAD Flow を試す',
  ctaSecondary: 'AI ソリューションを見る',
}

export const cadFlowKo: CadFlowCopy = {
  ...cadFlowEn,
  metaTitle: 'CAD Flow — 도면을 이해하세요 | MLightCAD',
  metaDescription:
    '브라우저에서 AI로 DWG/DXF 이해·추출·편집·생성·변환. 도면 하나를 첨부하고 자연어로 요청해 구조화된 결과를 얻으세요.',
  metaKeywords:
    'CAD Flow, AI CAD, DWG 추출, BOM 추출, 표제란, 도면 편집, 도면 생성, 이미지에서 DXF, DWG to PDF, MLightCAD',
  title: '도면을 이해하세요',
  lead: 'AI 기반 DWG / DXF 이해 · 추출 · 편집 · 생성 · 변환 — 모두 브라우저에서, 한 번에 한 파일.',
  heroImageAlt: 'CAD Flow: 도면과 대화하며 추출·편집·생성·변환',
  primaryCta: 'CAD Flow 체험',
  secondaryCta: '무엇을 할 수 있는지 보기',
  painEyebrow: '현실',
  painTitle: '도면에는 아직 자동화되지 않은 일이 남아 있습니다',
  painLead:
    '표제란, BOM, 치수, 내보내기는 매일의 업무입니다. 매번 무거운 데스크톱 CAD를 열 필요는 없습니다.',
  painItems: [
    {
      title: '데이터가 도면에 갇혀 있음',
      body: '표제란 필드, 일람표, 측정 치수는 사람 눈에는 보이지만 대부분의 소프트웨어에는 불투명합니다.',
    },
    {
      title: '변환이 번거로움',
      body: 'PDF·오프라인 HTML·PNG 내보내기는 늘 필요하지만 도구는 앱마다 흩어져 있습니다.',
    },
    {
      title: '이미지는 아직 CAD가 아님',
      body: '스캔과 사진은 누군가 손으로 다시 그리기 전까지 픽셀로 남습니다.',
    },
  ],
  capabilitiesEyebrow: '기능',
  capabilitiesTitle: 'CAD Flow가 돕는 일',
  capabilitiesLead:
    '도면 하나용 AI 워크플로: 파일을 첨부하고 작업을 고른 뒤 캔버스와 나란히 진행합니다.',
  capabilities: [
    {
      id: 'extract',
      title: '정보 추출',
      body: '표제란과 도곽, BOM과 창호표, 치수, 도면 요약을 재사용 가능한 구조화 결과로 뽑습니다.',
      outcome: '기하와 문자를 표와 데이터로 바꿉니다.',
    },
    {
      id: 'edit',
      title: '도면 수정',
      body: '자연어로 일괄 변경을 설명 — 그룹 이동, 레이어 이름 변경, 도곽 분리, 표준 블록 삽입 — 을 열린 도면에 적용. CAD Flow에서 곧 지원.',
      outcome: '요청마다 전용 매크로 없이 반복 수정을 끝냅니다.',
    },
    {
      id: 'generate',
      title: '도면 생성',
      body: '도면 이미지에서 편집 가능한 DXF를 복원하고, Agent 진행에 맞춰 캔버스에 실시간 미리보기를 제공합니다.',
      outcome: '선을 하나씩 다시 그리지 않고 이미지에서 CAD로.',
    },
    {
      id: 'convert',
      title: '도면 변환',
      body: '같은 흐름에서 PDF·자체 완비 오프라인 HTML·PNG를 내보냅니다 — 브라우저 세션을 떠나지 않고.',
      outcome: '팀이 이미 쓰는 형식으로 공유·보관.',
    },
  ],
  differenceTitle: '왜 경험이 다른가',
  differenceLead:
    'CAD Viewer / CAD Editor와 같은 스크립트 우선 CAD Agent 스택 — 로컬 실행, 제어된 도구, 확인할 수 있는 결과.',
  differenceItems: [
    {
      title: '100% 브라우저',
      body: '쇼케이스에 백엔드가 필요 없습니다. 파싱과 AI 도구는 클라이언트에서 돌아가고 도면은 기기에 남습니다.',
    },
    {
      title: '작업 지향',
      body: '한 번에 한 파일. 추출·편집·생성·변환은 집중된 캔버스 위의 일등 기능입니다.',
    },
    {
      title: '같은 지능 계열',
      body: '앱 내 CAD Agent·MCP 서버와 CAD 스크립트 런타임을 공유 — 하나의 두뇌, 여러 진입점.',
    },
  ],
  ctaTitle: '도면을 열고 물어보세요',
  ctaLead: '브라우저에서 DWG, DXF 또는 도면 이미지 하나로 시작하세요.',
  ctaPrimary: 'CAD Flow 체험',
  ctaSecondary: 'AI 솔루션 살펴보기',
}

export const cadFlowEs: CadFlowCopy = {
  ...cadFlowEn,
  metaTitle: 'CAD Flow — Entiende cada plano | MLightCAD',
  metaDescription:
    'Comprensión, extracción, edición, generación y conversión de DWG/DXF con IA en el navegador. Adjunta un plano, pide en lenguaje natural y obtén resultados estructurados.',
  metaKeywords:
    'CAD Flow, AI CAD, extracción DWG, extracción BOM, cajetín, edición de planos, generación de planos, DXF desde imagen, DWG a PDF, MLightCAD',
  title: 'Entiende cada plano',
  lead: 'Comprensión · extracción · edición · generación · conversión de DWG / DXF con IA — todo en el navegador, un archivo cada vez.',
  heroImageAlt: 'CAD Flow: conversa con un plano para extraer, editar, generar y convertir',
  primaryCta: 'Probar CAD Flow',
  secondaryCta: 'Ver qué puede hacer',
  painEyebrow: 'La realidad',
  painTitle: 'Los planos aún esconden trabajo que debería ser automático',
  painLead:
    'Cajetines, BOM, cotas y exportaciones son tareas diarias. No deberían exigir abrir un CAD de escritorio pesado cada vez.',
  painItems: [
    {
      title: 'Datos atrapados en la hoja',
      body: 'Campos del cajetín, tablas y cotas medidas son visibles para las personas — y opacos para la mayoría del software.',
    },
    {
      title: 'La conversión es una carga',
      body: 'PDF, HTML offline y PNG se necesitan a diario, pero las herramientas están dispersas entre apps.',
    },
    {
      title: 'Las imágenes aún no son CAD',
      body: 'Escaneos y fotos se quedan en píxeles hasta que alguien las redibuja a mano.',
    },
  ],
  capabilitiesEyebrow: 'Capacidades',
  capabilitiesTitle: 'Qué te ayuda a hacer CAD Flow',
  capabilitiesLead:
    'Un flujo de IA centrado en un plano: adjunta un archivo, elige una tarea y trabaja junto al lienzo.',
  capabilities: [
    {
      id: 'extract',
      title: 'Extracción de información',
      body: 'Extrae cajetines y marcos, BOM y tablas de puertas/ventanas, cotas y resúmenes a resultados estructurados reutilizables.',
      outcome: 'Convierte geometría y texto en tablas y datos.',
    },
    {
      id: 'edit',
      title: 'Edición de planos',
      body: 'Describe cambios por lotes en lenguaje natural — mover grupos, renombrar capas, aislar un marco, insertar bloques — y aplícalos al plano abierto. Próximamente en CAD Flow.',
      outcome: 'Termina ediciones repetitivas sin un macro a medida para cada petición.',
    },
    {
      id: 'generate',
      title: 'Generación de planos',
      body: 'Restaura un DXF editable desde una imagen, con vista previa progresiva en el lienzo mientras el agente trabaja.',
      outcome: 'De la imagen al CAD sin redibujar cada línea.',
    },
    {
      id: 'convert',
      title: 'Conversión de planos',
      body: 'Exporta PDF, HTML offline autocontenido o PNG en un mismo flujo — sin salir del navegador.',
      outcome: 'Comparte y archiva en los formatos que tu equipo ya usa.',
    },
  ],
  differenceTitle: 'Por qué se siente distinto',
  differenceLead:
    'Misma pila de CAD Agent orientada a scripts que CAD Viewer y CAD Editor — ejecución local, herramientas controladas, resultados comprobables.',
  differenceItems: [
    {
      title: '100% navegador',
      body: 'El showcase no necesita backend. El análisis y las herramientas de IA corren en el cliente; los planos se quedan en el dispositivo.',
    },
    {
      title: 'Orientado a tareas',
      body: 'Un archivo por ejecución. Extracción, edición, generación y conversión son flujos de primer nivel en un lienzo enfocado.',
    },
    {
      title: 'Misma familia de inteligencia',
      body: 'Comparte el runtime de scripts CAD con el Agent integrado y el servidor MCP — un cerebro, varias superficies.',
    },
  ],
  ctaTitle: 'Abre un plano y pregunta',
  ctaLead: 'Empieza con un DWG, DXF o imagen de plano en el navegador.',
  ctaPrimary: 'Probar CAD Flow',
  ctaSecondary: 'Explorar soluciones de IA',
}

export const cadFlowPt: CadFlowCopy = {
  ...cadFlowEn,
  metaTitle: 'CAD Flow — Entenda cada desenho | MLightCAD',
  metaDescription:
    'Compreensão, extração, edição, geração e conversão de DWG/DXF com IA no navegador. Anexe um desenho, peça em linguagem natural e obtenha resultados estruturados.',
  metaKeywords:
    'CAD Flow, AI CAD, extração DWG, extração BOM, carimbo, edição de desenhos, geração de desenhos, DXF a partir de imagem, DWG para PDF, MLightCAD',
  title: 'Entenda cada desenho',
  lead: 'Compreensão · extração · edição · geração · conversão de DWG / DXF com IA — tudo no navegador, um arquivo por vez.',
  heroImageAlt: 'CAD Flow: converse com um desenho para extrair, editar, gerar e converter',
  primaryCta: 'Experimentar CAD Flow',
  secondaryCta: 'Ver o que pode fazer',
  painEyebrow: 'A realidade',
  painTitle: 'Desenhos ainda escondem trabalho que deveria ser automático',
  painLead:
    'Carimbos, BOM, cotas e exportações são tarefas do dia a dia. Não deveriam exigir abrir um CAD desktop pesado toda vez.',
  painItems: [
    {
      title: 'Dados presos na folha',
      body: 'Campos do carimbo, tabelas e cotas medidas são visíveis para pessoas — e opacos para a maior parte do software.',
    },
    {
      title: 'Conversão é um fardo',
      body: 'PDF, HTML offline e PNG são necessários o tempo todo, mas as ferramentas ficam espalhadas entre apps.',
    },
    {
      title: 'Imagens ainda não são CAD',
      body: 'Scans e fotos ficam em pixels até alguém redesenhar à mão.',
    },
  ],
  capabilitiesEyebrow: 'Capacidades',
  capabilitiesTitle: 'O que o CAD Flow ajuda a fazer',
  capabilitiesLead:
    'Um fluxo de IA focado em um desenho: anexe um arquivo, escolha uma tarefa e trabalhe ao lado do canvas.',
  capabilities: [
    {
      id: 'extract',
      title: 'Extração de informação',
      body: 'Extraia carimbos e molduras, BOM e tabelas de portas/janelas, cotas e resumos em resultados estruturados reutilizáveis.',
      outcome: 'Transforme geometria e texto em tabelas e dados.',
    },
    {
      id: 'edit',
      title: 'Edição de desenhos',
      body: 'Descreva mudanças em lote em linguagem natural — mover grupos, renomear camadas, isolar um quadro, inserir blocos — e aplique no desenho aberto. Em breve no CAD Flow.',
      outcome: 'Termine edições repetitivas sem um macro sob medida para cada pedido.',
    },
    {
      id: 'generate',
      title: 'Geração de desenhos',
      body: 'Restaure um DXF editável a partir de uma imagem, com pré-visualização progressiva no canvas enquanto o agente trabalha.',
      outcome: 'Da imagem ao CAD sem redesenhar cada linha.',
    },
    {
      id: 'convert',
      title: 'Conversão de desenhos',
      body: 'Exporte PDF, HTML offline autocontido ou PNG no mesmo fluxo — sem sair da sessão do navegador.',
      outcome: 'Compartilhe e arquive nos formatos que sua equipe já usa.',
    },
  ],
  differenceTitle: 'Por que a experiência é diferente',
  differenceLead:
    'A mesma pilha de CAD Agent orientada a scripts de CAD Viewer e CAD Editor — execução local, ferramentas controladas, resultados verificáveis.',
  differenceItems: [
    {
      title: '100% navegador',
      body: 'O showcase não precisa de backend. Parsing e ferramentas de IA rodam no cliente; os desenhos ficam no dispositivo.',
    },
    {
      title: 'Orientado a tarefas',
      body: 'Um arquivo por execução. Extração, edição, geração e conversão são fluxos de primeira classe em um canvas focado.',
    },
    {
      title: 'Mesma família de inteligência',
      body: 'Compartilha o runtime de scripts CAD com o Agent embutido e o servidor MCP — um cérebro, várias superfícies.',
    },
  ],
  ctaTitle: 'Abra um desenho e pergunte',
  ctaLead: 'Comece com um DWG, DXF ou imagem de desenho no navegador.',
  ctaPrimary: 'Experimentar CAD Flow',
  ctaSecondary: 'Explorar soluções de IA',
}

export const cadFlowRu: CadFlowCopy = {
  ...cadFlowEn,
  metaTitle: 'CAD Flow — Поймите каждый чертёж | MLightCAD',
  metaDescription:
    'Понимание, извлечение, правки, генерация и конвертация DWG/DXF с ИИ в браузере. Прикрепите один чертёж, попросите обычным языком, получите структурированный результат.',
  metaKeywords:
    'CAD Flow, AI CAD, извлечение DWG, извлечение BOM, штамп, правка чертежей, генерация чертежей, DXF из изображения, DWG в PDF, MLightCAD',
  title: 'Поймите каждый чертёж',
  lead: 'Понимание · извлечение · правки · генерация · конвертация DWG / DXF с ИИ — всё в браузере, по одному файлу.',
  heroImageAlt: 'CAD Flow: диалог с чертежом — извлечение, правки, генерация и конвертация',
  primaryCta: 'Попробовать CAD Flow',
  secondaryCta: 'Что умеет',
  painEyebrow: 'Реальность',
  painTitle: 'В чертежах ещё много работы, которую пора автоматизировать',
  painLead:
    'Штампы, BOM, размеры и экспорт — ежедневные задачи. Не нужно каждый раз открывать тяжёлый desktop CAD.',
  painItems: [
    {
      title: 'Данные заперты на листе',
      body: 'Поля штампа, ведомости и измеренные размеры видны людям — и непрозрачны для большинства ПО.',
    },
    {
      title: 'Конвертация утомляет',
      body: 'PDF, автономный HTML и PNG нужны постоянно, но инструменты разбросаны по приложениям.',
    },
    {
      title: 'Изображения ещё не CAD',
      body: 'Сканы и фото остаются пикселями, пока кто-то не перерисует вручную.',
    },
  ],
  capabilitiesEyebrow: 'Возможности',
  capabilitiesTitle: 'Чем помогает CAD Flow',
  capabilitiesLead:
    'ИИ-процесс для одного чертежа: прикрепите файл, выберите задачу и работайте рядом с холстом.',
  capabilities: [
    {
      id: 'extract',
      title: 'Извлечение информации',
      body: 'Достаньте штампы и рамки, BOM и ведомости дверей/окон, размеры и сводки в переиспользуемые структурированные результаты.',
      outcome: 'Превратите геометрию и текст в таблицы и данные.',
    },
    {
      id: 'edit',
      title: 'Правки чертежа',
      body: 'Опишите пакетные изменения обычным языком — сдвиг групп, переименование слоёв, изоляция рамки, вставка блоков — и примените к открытому чертежу. Скоро в CAD Flow.',
      outcome: 'Закройте повторяющиеся правки без макроса под каждый запрос.',
    },
    {
      id: 'generate',
      title: 'Генерация чертежа',
      body: 'Восстановите редактируемый DXF из изображения с живым прогрессивным превью на холсте, пока агент работает.',
      outcome: 'От картинки к CAD без перерисовки каждой линии.',
    },
    {
      id: 'convert',
      title: 'Конвертация чертежа',
      body: 'Экспортируйте PDF, автономный HTML или PNG в одном потоке — не покидая сессию браузера.',
      outcome: 'Делитесь и архивируйте в форматах, которые команда уже использует.',
    },
  ],
  differenceTitle: 'Почему ощущения другие',
  differenceLead:
    'Тот же script-first стек CAD Agent, что у CAD Viewer и CAD Editor — локальный запуск, контролируемые инструменты, проверяемые результаты.',
  differenceItems: [
    {
      title: '100% браузер',
      body: 'Для витрины не нужен backend. Разбор и ИИ-инструменты работают на клиенте; чертежи остаются на устройстве.',
    },
    {
      title: 'Ориентация на задачи',
      body: 'Один файл за запуск. Извлечение, правки, генерация и конвертация — первоклассные сценарии на сфокусированном холсте.',
    },
    {
      title: 'Одно семейство интеллекта',
      body: 'Тот же runtime CAD-скриптов, что у встроенного CAD Agent и MCP-сервера — один мозг, разные поверхности.',
    },
  ],
  ctaTitle: 'Откройте чертёж и спросите',
  ctaLead: 'Начните с одного DWG, DXF или изображения чертежа в браузере.',
  ctaPrimary: 'Попробовать CAD Flow',
  ctaSecondary: 'Смотреть AI-решения',
}

export const cadFlowCs: CadFlowCopy = {
  ...cadFlowEn,
  metaTitle: 'CAD Flow — Porozumějte každému výkresu | MLightCAD',
  metaDescription:
    'AI porozumění, extrakce, úpravy, generování a převod DWG/DXF v prohlížeči. Přiložte jeden výkres, požádejte přirozeným jazykem a získejte strukturované výsledky.',
  metaKeywords:
    'CAD Flow, AI CAD, extrakce DWG, extrakce BOM, razítko, úprava výkresů, generování výkresů, DXF z obrázku, DWG do PDF, MLightCAD',
  title: 'Porozumějte každému výkresu',
  lead: 'AI porozumění · extrakce · úpravy · generování · převod DWG / DXF — vše v prohlížeči, jeden soubor najednou.',
  heroImageAlt: 'CAD Flow: chat s výkresem pro extrakci, úpravy, generování a převod',
  primaryCta: 'Vyzkoušet CAD Flow',
  secondaryCta: 'Co umí',
  painEyebrow: 'Realita',
  painTitle: 'Ve výkresech stále zůstává práce, která by měla být automatická',
  painLead:
    'Razítka, BOM, kóty a exporty jsou každodenní úkoly. Neměly by vyžadovat pokaždé otevřít těžký desktop CAD.',
  painItems: [
    {
      title: 'Data uvězněná na listu',
      body: 'Pole razítka, rozpisky a naměřené kóty lidé vidí — pro většinu softwaru zůstávají neprůhledné.',
    },
    {
      title: 'Převod je práce navíc',
      body: 'PDF, offline HTML a PNG jsou potřeba neustále, ale nástroje jsou rozházené po aplikacích.',
    },
    {
      title: 'Obrázky ještě nejsou CAD',
      body: 'Skeny a fotky zůstávají pixely, dokud je někdo nepřekreslí ručně.',
    },
  ],
  capabilitiesEyebrow: 'Možnosti',
  capabilitiesTitle: 'S čím CAD Flow pomáhá',
  capabilitiesLead:
    'AI workflow pro jeden výkres: přiložte soubor, vyberte úkol a pracujte vedle plátna.',
  capabilities: [
    {
      id: 'extract',
      title: 'Extrakce informací',
      body: 'Vytáhněte razítka a rámečky, BOM a výpisy dveří/oken, kóty a shrnutí do znovupoužitelných strukturovaných výsledků.',
      outcome: 'Proměňte geometrii a text v tabulky a data.',
    },
    {
      id: 'edit',
      title: 'Úpravy výkresu',
      body: 'Popište dávkové změny přirozeným jazykem — přesun skupin, přejmenování hladin, izolace rámu, vložení bloků — a aplikujte je na otevřený výkres. Brzy v CAD Flow.',
      outcome: 'Dokončete opakované úpravy bez makra na každý požadavek.',
    },
    {
      id: 'generate',
      title: 'Generování výkresu',
      body: 'Obnovte editovatelný DXF z obrázku výkresu s živým postupným náhledem na plátně, zatímco agent pracuje.',
      outcome: 'Z obrázku do CADu bez překreslení každé čáry.',
    },
    {
      id: 'convert',
      title: 'Převod výkresu',
      body: 'Exportujte PDF, samostatné offline HTML nebo PNG v jednom toku — bez opuštění relace prohlížeče.',
      outcome: 'Sdílejte a archivujte ve formátech, které tým už používá.',
    },
  ],
  differenceTitle: 'Proč je to jiné',
  differenceLead:
    'Stejný script-first CAD Agent stack jako CAD Viewer a CAD Editor — lokální běh, řízené nástroje, ověřitelné výsledky.',
  differenceItems: [
    {
      title: '100% prohlížeč',
      body: 'Ukázka nepotřebuje backend. Parsování a AI nástroje běží na klientovi; výkresy zůstávají na zařízení.',
    },
    {
      title: 'Orientace na úkoly',
      body: 'Jeden soubor na běh. Extrakce, úpravy, generování a převod jsou prvotřídní workflow na soustředěném plátně.',
    },
    {
      title: 'Stejná rodina inteligence',
      body: 'Sdílí CAD script runtime s vestavěným CAD Agentem a MCP serverem — jeden mozek, více povrchů.',
    },
  ],
  ctaTitle: 'Otevřete výkres a zeptejte se',
  ctaLead: 'Začněte jedním DWG, DXF nebo obrázkem výkresu v prohlížeči.',
  ctaPrimary: 'Vyzkoušet CAD Flow',
  ctaSecondary: 'Prozkoumat AI řešení',
}
