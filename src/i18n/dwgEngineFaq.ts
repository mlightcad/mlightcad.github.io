import { dwgEngineFaqDocsZh as DOCS } from './dwgEngineFaqDocs'
import { dwgEngineFaqCs } from './dwgEngineFaqCs'
import { dwgEngineFaqEn } from './dwgEngineFaqEn'
import { dwgEngineFaqEs } from './dwgEngineFaqEs'
import { dwgEngineFaqJa } from './dwgEngineFaqJa'
import { dwgEngineFaqKo } from './dwgEngineFaqKo'
import { dwgEngineFaqPt } from './dwgEngineFaqPt'
import { dwgEngineFaqRu } from './dwgEngineFaqRu'
import type { Locale } from './types'

/** One question/answer pair on the DWG Engine FAQ page. */
export interface DwgEngineFaqItem {
  /** Question shown in the disclosure summary. */
  q: string
  /** Answer shown when expanded; may contain inline links. */
  a: string
}

/** A themed group of FAQ items. */
export interface DwgEngineFaqGroup {
  /** Anchor id used by the in-page table of contents. */
  id: string
  title: string
  items: DwgEngineFaqItem[]
}

/** Related resource link shown after the FAQ groups. */
export interface DwgEngineFaqLink {
  name: string
  desc: string
  href: string
  /** Icon asset path, mirroring the homepage Resources cards. */
  icon: string
}

/** Localized copy for the standalone DWG Engine FAQ page. */
export interface DwgEngineFaqCopy {
  metaTitle: string
  metaDescription: string
  metaKeywords: string
  eyebrow: string
  title: string
  lead: string
  buyCta: string
  buyHref: string
  contactCta: string
  contactHref: string
  tocLabel: string
  backCta: string
  backHref: string
  /** Legal-style caveat shown after the groups. */
  disclaimer: string
  groups: DwgEngineFaqGroup[]
  relatedTitle: string
  related: DwgEngineFaqLink[]
  imageAlt: string
}

/** Chinese copy, the source of truth for every translation. */
export const dwgEngineFaqZh: DwgEngineFaqCopy = {
  metaTitle: 'DWG Engine 常见问题 — 授权、价格、试用与集成 | MLightCAD',
  metaDescription:
    'DWG Engine 常见问题汇总：授权绑定实体还是产品、白标与闭源分发、永久授权与升级包、试用政策、Node.js 服务端集成、天正与三维实体支持、GPL 合规边界。',
  metaKeywords:
    'DWG Engine FAQ, DWG 解析器授权, 白标 CAD 授权, 永久授权, LibreDWG 替代, 天正 DWG, Node.js DWG 解析, GPL 合规',
  eyebrow: 'FAQ',
  title: 'DWG Engine 常见问题',
  lead: '这里汇总了客户在授权范围、价格与升级、试用政策、技术集成与 GPL 合规上最常问的问题。如果你的问题不在这里，直接邮件联系我们。',
  buyCta: '购买永久授权',
  buyHref: '/dwg-engine.html#pricing',
  contactCta: '邮件咨询',
  contactHref: 'mailto:support@mlightcad.com?subject=DWG%20Engine%20FAQ',
  tocLabel: '快速导航',
  backCta: '返回 DWG Engine 页面',
  backHref: '/dwg-engine.html',
  disclaimer:
    '说明：以下内容依据我们的授权条款与产品现状整理，不构成法律意见；最终以随包提供的 License 文件为准。涉及合规判断的重大决策，请同时咨询你的法务团队。',
  groups: [
    {
      id: 'basics',
      title: '产品与能力',
      items: [
        {
          q: 'DWG Engine 是什么？和开源的 LibreDWG 方案有什么区别？',
          a: 'DWG Engine 是面向 Web、Node.js、桌面与移动端的商用 DWG 解析与转换引擎，以预构建 npm 包 <code>@mlightcad/dwg-converter</code> 交付（已编译 / 打包，不含源代码）。它是 LibreDWG 栈的商用替代方案：内存占用更低、可处理更大的 DWG 文件、面向生产图纸的解析更准确，并让 MLightCAD 其余组件在移除 GPL 依赖后保持纯 MIT。',
        },
        {
          q: '支持哪些运行平台？',
          a: 'Web 浏览器、Node.js 服务端（不需要浏览器或 Web Worker）、Windows 桌面应用，以及 iOS / Android 等移动端（嵌入闭源 App 内使用）。授权不区分平台。',
        },
        {
          q: '解析器的输出会要求我改渲染代码或插件吗？',
          a: '不需要。它通过 <code>AcDbDatabaseConverterManager</code> 注册为 <code>AcDbDatabaseConverter</code>，与 LibreDWG 路径完全一致；输出符合 MIT 许可的 <code>@mlightcad/data-model</code>，渲染、插件与上层功能保持不变。',
        },
        {
          q: '支持哪些 DWG 版本？',
          a: '支持 AutoCAD R13（AC1012）到 R2018–2025 的 AC1032 格式，覆盖 R13 / R14、R2000、R2004、R2007、R2010、R2013、R2018。更早的 R1.40–R12 文件（AC1.40、AC2.10、AC1002–AC1009）由独立的 pre-R13 读取路径解析，可解码直线、点、圆、圆弧、文字、多段线、块参照、SOLID/TRACE、尺寸、3D 线 / 3D 面、视口等常用图元。',
        },
        {
          q: '支持三维实体吗？',
          a: '支持 3DSOLID、REGION、BODY、SURFACE（平面 / 拉伸 / 旋转 / 放样 / 扫掠）与 MESH（SubD 网格）。实体按 ACIS 数据解析出顶点、边与面：先按边绘制线框；对平面与圆锥面边界做三角化，以着色网格显示。若某个面暂不支持（如球面、环面、样条曲面等），整个实体会回退为边线框；只有 SAT 文本时也走线框；无法解析时用包围盒兜底。需要说明的是，这属于解析与显示能力，不包含实体建模、布尔运算或实体编辑。',
        },
        {
          q: '支持天正建筑图纸吗？',
          a: `支持，而且不需要先把图纸转成 T3。转换器可以直接解码天正的 TCH_* / TH_* / TDb*（AEC_* / IAEC_*）自定义图元，也能解码包在 ACAD_PROXY_ENTITY 里的天正数据流，覆盖 T5/T6/T7/T8/T20/T30 各代格式（R2000 及以上），并支持明文、XOR（0x02–0x08）、TgDataEncrypt（0xDF）与 GUID 密钥（0x0A）加密流。解码结果是语义实体而不是代理图元，包括墙体、门窗洞口、房间 / 空间、图框、轮廓、楼梯、坡屋顶、楼板、路径、尺寸与半径标注、标高、图名、坐标，以及给排水 / 暖通 / 电气的管线段与设备。若个别自定义类或损坏记录无法语义解码，会自动回退到图纸内嵌的代理图形显示。按文档把图纸转成 T3 再打开的方式也仍然可用：<a href="${DOCS.tianzheng}" target="_blank" rel="noopener">支持天正 DWG 图纸</a>。`,
        },
      ],
    },
    {
      id: 'licensing',
      title: '授权范围与商业模式',
      items: [
        {
          q: '授权绑定公司，还是绑定产品？',
          a: '绑定法律实体，不绑定产品。一个法律实体购买一份商业授权即可，可以把 DWG Engine 集成到任意数量的自有产品中，覆盖 Web、桌面、移动、SaaS、AI Agent 等任意平台，并随产品分发给自己的客户。',
        },
        {
          q: '一份授权覆盖多少用户、租户、项目或文件？',
          a: '都不限。没有版税，没有按席位或按文件收费，也没有用量上限。',
        },
        {
          q: '可以做白标 / OEM 吗？必须露出 MLightCAD 品牌吗？',
          a: '可以，而且费用不变。你可以使用自己的产品名、商标、Logo 与视觉设计，重做界面，加入自己的 CAD 命令与业务功能，制作独立安装包对外销售，不需要出现 MLightCAD 的任何 Logo。',
        },
        {
          q: '可以售卖一个完整的、自有品牌的 CAD 应用吗？',
          a: '可以。把解析器作为完整 CAD 应用的内嵌组件，并将该应用作为独立商业产品售卖，没有问题。唯一的限制是：不得把解析器本身作为独立的 DWG 解析库或 SDK 再分发或转售。',
        },
        {
          q: '必须开源我们的应用吗？',
          a: '不必。授权允许你在闭源应用中嵌入并随应用分发（桌面、移动或 Web），也允许用于 SaaS、本地部署与白标环境。你使用的开源 MLightCAD 组件仍遵循其各自许可证（核心栈为 MIT）。',
        },
        {
          q: '可以随我们自己的安装包或客户端一起分发吗？我们会持续发布多个版本，授权还有效吗？',
          a: '可以。桌面端安装包（Windows、macOS、Linux）、移动端 App、内网 / 离线部署包、Docker 镜像等任意交付形式都可以，无需单独报备或额外收费。持续发布新版本也不影响授权有效性：授权长期有效，不随应用版本发布失效。',
        },
        {
          q: '子公司、母公司或关联公司能共用一份授权吗？',
          a: '默认不能。母公司、子公司与关联公司属于独立法律实体，各自需要授权，除非另有书面约定。',
        },
        {
          q: '授权覆盖服务器端的 DWG 预处理和 ACEX 生成吗？',
          a: `覆盖。可参考 <a href="${DOCS.nextjsDemo}" target="_blank" rel="noopener">服务端渲染示例项目</a>，它同时支持免费的 libredwg-converter 与商用的 dwg-converter。`,
        },
        {
          q: '除了 DWG Engine，还有其他组件需要付费授权吗？',
          a: '没有。DWG Engine 是目前唯一需要商业授权的组件，其余 MLightCAD 组件以 MIT 开源。',
        },
      ],
    },
    {
      id: 'pricing',
      title: '价格、升级与购买',
      items: [
        {
          q: '价格是多少？',
          a: '永久授权 3,000 美元（一次性）；升级包首年包含；首年之后 1,500 美元 / 年（可选）。没有版税、没有按席位费用、没有用量上限。',
        },
        {
          q: '中间几年不买升级包，之后还能升级到最新版吗？',
          a: '可以。跳过若干年的升级包后，在任意一年仍只需支付 1,500 美元即可直接升级到当时的最新版本，不需要补缴过去年份的费用。',
        },
        {
          q: '停止支付升级费用会怎样？',
          a: '你仍可永久、离线地继续使用已经获得的版本，只是在续费之前不会再收到新的升级包。',
        },
        {
          q: '如何购买？付款后怎样拿到授权和包？',
          a: `可直接在 <a href="${DOCS.pricing}">购买页</a> 在线支付（对接 Paddle 平台）。付款成功后，你会收到包含 License Key 的邮件；随后提供你的 GitHub 账号，我们会为私有包 <code>@mlightcad/dwg-converter</code> 开通只读访问权限。`,
        },
        {
          q: 'License 需要联网校验吗？',
          a: '不需要。License 完全离线，不访问 MLightCAD 服务器，也没有周期性在线校验。这是 MLightCAD 的核心定位之一：完全离线、数据安全。',
        },
      ],
    },
    {
      id: 'trial',
      title: '试用与评估',
      items: [
        {
          q: '有试用版吗？试用期多久？',
          a: '有，试用 License 有效期一个月。不过目前我们在部分国家和地区暂时暂停了试用申请，等政策调整后会重新开放。',
        },
        {
          q: '暂时无法申请试用时，该怎么评估？',
          a: `可以先在官网在线演示中验证能力：<a href="${DOCS.viewer}" target="_blank" rel="noopener">CAD Viewer</a>、<a href="${DOCS.editor}" target="_blank" rel="noopener">CAD Editor</a> 与 <a href="${DOCS.example}" target="_blank" rel="noopener">realdwg-web-example</a> 运行的都是商用 DWG Engine。请注意：这些在线演示在首次使用一个月后会提示试用过期，建议在这段时间内完成验证；验证通过后可直接在购买页下单。`,
        },
        {
          q: '在线演示能用来验证天正图纸吗？',
          a: '可以。官网在线演示支持天正图纸；如果天正图纸显示有问题，把图纸发给我们，我们来排查。',
        },
        {
          q: '个人开发者可以申请试用吗？',
          a: '试用面向公司与组织，暂不接受个人开发者申请。可以先用上面的在线演示评估，或直接按永久授权购买。',
        },
        {
          q: '试用授权和正式授权在功能上有差别吗？',
          a: '试用与正式授权使用同一个 npm 包，差别只在有效期；试用到期后需要正式 License Key 才能继续使用。',
        },
      ],
    },
    {
      id: 'technical',
      title: '技术集成',
      items: [
        {
          q: '支持在 Node.js 服务端运行吗（不需要浏览器 / Web Worker）？',
          a: `支持。<a href="${DOCS.nextjsDemo}" target="_blank" rel="noopener">服务端渲染示例项目</a> 演示了服务端解析与预渲染能力，可以直接下载试验；已有多家客户基于这一方案集成。`,
        },
        {
          q: '移动端内存和算力吃紧，推荐什么架构？',
          a: '推荐服务端预渲染：服务端先用 <code>@mlightcad/cad-html-exporter</code> 把图纸一次性转换为 ACEX 包，移动端只加载显示几何，首屏更快、内存与 CPU 占用更低。上面的示例项目对比了「实时解析」与「预渲染」两种模式，方便你按场景取舍。该 demo 的 README 也说明了实践限制（demo 中的串行转换队列、约 200MB 的文件上限、ACEX 需以不压缩的二进制形式提供）。',
        },
        {
          q: '怎么集成？有没有文档？',
          a: `注册 <code>AcDbDatabaseConverter</code> 即可，与 LibreDWG 同一路径。安装与注册步骤见 <a href="${DOCS.install}" target="_blank" rel="noopener">安装与使用专有 DWG 转换器</a>。`,
        },
        {
          q: '字体怎么处理？',
          a: `我们不提供字体授权，需要你自行 host 字体，方法见 <a href="${DOCS.fonts}" target="_blank" rel="noopener">自托管字体与模板</a>。`,
        },
        {
          q: '可以在 iOS App Store 上分发吗？',
          a: '可以。授权允许把包嵌入闭源移动应用并通过应用商店分发，无需开源你的 App；用户、租户、文件数量不限。',
        },
        {
          q: '商用授权是否覆盖 libredwg-web 和捆绑的 GNU LibreDWG WebAssembly？',
          a: '不覆盖。商用授权覆盖的是 <code>@mlightcad/dwg-converter</code> 包本身，它的作用正是帮助无法分发 GPL-3.0 代码的闭源产品移除 GPL 依赖。若你继续使用 libredwg-web 或 GNU LibreDWG WebAssembly，仍需遵守其各自的 GPL-3.0 条款。',
        },
      ],
    },
    {
      id: 'compliance',
      title: '开源、GPL 与合规',
      items: [
        {
          q: '为什么只有 DWG Engine 需要商业授权？',
          a: '我们的定位是做基础设施：除 DWG Engine 外，我们把源代码以 MIT 许可公开，方便你自由定制与修改。DWG Engine 单独授权，是为了让闭源产品能够彻底移除 GPL-3.0 依赖。',
        },
        {
          q: '@mlightcad/libredwg-converter 的许可证是什么？',
          a: 'GPL-3.0。它要求只在 Web Worker 中使用，这是刻意的许可证设计：在运行时把 GPL 的 LibreDWG 解析器与 MIT 许可的主应用隔离开（Worker 与主线程之间是运行时边界，而不是静态链接）。',
        },
        {
          q: '如果我们不买商业解析器，只走 LibreDWG 路径呢？',
          a: '完全可行，但需要遵守 GPL-3.0 的条款。GPL 传染性的具体边界取决于你的架构，建议先咨询你的法务；我们也可以就我们的理解做说明。',
        },
      ],
    },
    {
      id: 'support',
      title: '支持与联系',
      items: [
        {
          q: '永久授权包含技术支持吗？',
          a: '包含。目前以邮件支持为主，工作日一般在 24 小时内响应，绝大多数问题在 3 天内解决；如有定制开发需求，也可以发给我们评估。',
        },
        {
          q: '购买前的商务、授权或合规问题找谁？',
          a: '发邮件到 support@mlightcad.com，注明公司 / 组织名称、使用场景与部署模式（SaaS、本地部署、桌面端、白标等），我们会尽快回复。',
        },
      ],
    },
  ],
  relatedTitle: '相关链接',
  related: [
    {
      name: 'DWG Engine 产品与购买',
      desc: '范围、授权条款、定价与在线购买。',
      href: '/dwg-engine.html',
      icon: '/assets/products/dwg-engine.svg',
    },
    {
      name: '安装与使用',
      desc: '把专有 DWG 转换器接入 MLightCAD 数据模型。',
      href: DOCS.install,
      icon: '/assets/resources/development-guide.svg',
    },
    {
      name: '服务端渲染示例',
      desc: 'Next.js 示例，对比实时解析与预渲染两种查看架构。',
      href: DOCS.nextjsDemo,
      icon: '/assets/resources/server-side.svg',
    },
  ],
  imageAlt: 'DWG Engine 常见问题与答案',
}

/** Every locale ships a translated FAQ copy. */
export const dwgEngineFaqCopies: Record<Locale, DwgEngineFaqCopy> = {
  zh: dwgEngineFaqZh,
  en: dwgEngineFaqEn,
  ja: dwgEngineFaqJa,
  ko: dwgEngineFaqKo,
  es: dwgEngineFaqEs,
  pt: dwgEngineFaqPt,
  ru: dwgEngineFaqRu,
  cs: dwgEngineFaqCs,
}
