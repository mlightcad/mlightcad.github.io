import type { DwgEngineFaqCopy } from './dwgEngineFaq'
import { dwgEngineFaqDocsEn as DOCS } from './dwgEngineFaqDocs'

/** Korean copy for the standalone DWG Engine FAQ page. */
export const dwgEngineFaqKo: DwgEngineFaqCopy = {
  metaTitle: 'DWG Engine FAQ — 라이선스, 가격, 체험, 통합 | MLightCAD',
  metaDescription:
    'DWG Engine FAQ 모음: 라이선스가 법인에 귀속되는지 제품에 귀속되는지, 화이트라벨과 클로즈드소스 배포, 영구 라이선스와 업그레이드 패키지, 체험 정책, Node.js 서버 통합, Tianzheng 및 3D 엔티티 지원, GPL 준수 범위.',
  metaKeywords:
    'DWG Engine FAQ, DWG 파서 라이선스, 화이트라벨 CAD 라이선스, 영구 라이선스, LibreDWG 대안, Tianzheng DWG, Node.js DWG 파싱, GPL 준수',
  eyebrow: 'FAQ',
  title: 'DWG Engine FAQ',
  lead: '라이선스 범위, 가격과 업그레이드, 체험 정책, 기술 통합, GPL 준수에 대해 고객이 가장 많이 묻는 질문을 모았습니다. 찾는 답이 없으면 이메일로 문의해 주세요.',
  buyCta: '영구 라이선스 구매',
  buyHref: '/dwg-engine.html#pricing',
  contactCta: '이메일 문의',
  contactHref: 'mailto:support@mlightcad.com?subject=DWG%20Engine%20FAQ',
  tocLabel: '빠른 이동',
  backCta: 'DWG Engine 페이지로 돌아가기',
  backHref: '/dwg-engine.html',
  disclaimer:
    '참고: 아래 내용은 당사 라이선스 약관과 현재 제품 상태를 기준으로 정리한 것이며 법적 조언이 아닙니다. 최종 기준은 패키지에 포함된 License 파일입니다. 준수 판단이 필요한 중대한 결정을 내릴 때는 법무팀과도 상의해 주세요.',
  groups: [
    {
      id: 'basics',
      title: '제품과 기능',
      items: [
        {
          q: 'DWG Engine은 무엇이며, 오픈소스 LibreDWG 방식과 무엇이 다른가요?',
          a: 'DWG Engine은 웹, Node.js, 데스크톱, 모바일을 위한 상용 DWG 파싱·변환 엔진으로, 사전 빌드된 npm 패키지 <code>@mlightcad/dwg-converter</code>로 제공됩니다(컴파일·번들 완료, 소스 코드 미포함). LibreDWG 스택의 상용 대안이며, 메모리 사용량이 더 낮고 더 큰 DWG 파일을 처리할 수 있으며, 실제 도면을 더 정확하게 파싱하고, GPL 의존성을 제거한 뒤에도 나머지 MLightCAD 구성 요소를 순수 MIT로 유지합니다.',
        },
        {
          q: '어떤 실행 환경을 지원하나요?',
          a: '웹 브라우저, Node.js 서버(브라우저나 Web Worker 불필요), Windows 데스크톱 앱, 그리고 iOS / Android 등 모바일(클로즈드소스 앱에 임베드하여 사용)을 지원합니다. 라이선스는 플랫폼을 구분하지 않습니다.',
        },
        {
          q: '파서 출력 때문에 렌더링 코드나 플러그인을 수정해야 하나요?',
          a: '아니요. <code>AcDbDatabaseConverterManager</code>를 통해 <code>AcDbDatabaseConverter</code>로 등록되며 LibreDWG 경로와 완전히 동일합니다. 출력은 MIT 라이선스의 <code>@mlightcad/data-model</code>을 따르므로 렌더링, 플러그인, 상위 기능은 그대로 유지됩니다.',
        },
        {
          q: '어떤 DWG 버전을 지원하나요?',
          a: 'AutoCAD R13(AC1012)부터 R2018–2025의 AC1032 형식까지 지원하며, R13 / R14, R2000, R2004, R2007, R2010, R2013, R2018을 포함합니다. 더 이전의 R1.40–R12 파일(AC1.40, AC2.10, AC1002–AC1009)은 별도의 pre-R13 리더 경로로 파싱하며, 선, 점, 원, 호, 문자, 폴리라인, 블록 참조, SOLID/TRACE, 치수, 3D 선 / 3D 면, 뷰포트 등 자주 쓰는 엔티티를 디코딩할 수 있습니다.',
        },
        {
          q: '3D 엔티티를 지원하나요?',
          a: '3DSOLID, REGION, BODY, SURFACE(평면 / 압출 / 회전 / 로프트 / 스윕)와 MESH(SubD 메시)를 지원합니다. 엔티티는 ACIS 데이터에서 정점, 에지, 면을 파싱합니다. 먼저 에지 기준 와이어프레임을 그리고, 평면과 원뿔면 경계를 삼각화하여 셰이딩 메시로 표시합니다. 일부 면(구면, 토러스, 스플라인 서피스 등)이 아직 지원되지 않으면 해당 엔티티 전체가 에지 와이어프레임으로 폴백되고, SAT 텍스트만 있는 경우에도 와이어프레임으로 처리되며, 파싱할 수 없을 때는 바운딩 박스로 대체합니다. 이는 파싱과 표시 기능이며, 솔리드 모델링, 불리언 연산, 솔리드 편집은 포함하지 않습니다.',
        },
        {
          q: 'Tianzheng 건축 도면을 지원하나요?',
          a: `지원하며, 도면을 먼저 T3로 변환할 필요도 없습니다. 컨버터는 Tianzheng의 TCH_* / TH_* / TDb*(AEC_* / IAEC_*) 사용자 정의 엔티티를 직접 디코딩하고, ACAD_PROXY_ENTITY에 포함된 Tianzheng 데이터 스트림도 디코딩합니다. T5/T6/T7/T8/T20/T30 세대 형식(R2000 이상)을 모두 지원하며, 평문, XOR(0x02–0x08), TgDataEncrypt(0xDF), GUID 키(0x0A) 암호화 스트림도 처리합니다. 디코딩 결과는 프록시 엔티티가 아닌 의미 기반 엔티티로, 벽체, 문·창 개구부, 실 / 공간, 도면 틀, 윤곽, 계단, 경사지붕, 슬래브, 경로, 치수와 반지름 치수, 레벨 표시, 도면명, 좌표, 그리고 급배수 / 공조 / 전기 배관 세그먼트와 설비를 포함합니다. 일부 사용자 정의 클래스나 손상된 레코드를 의미 단위로 디코딩할 수 없으면 도면에 내장된 프록시 그래픽 표시로 자동 폴백합니다. 문서에 따라 도면을 T3로 변환한 뒤 여는 방식도 여전히 사용할 수 있습니다: <a href="${DOCS.tianzheng}" target="_blank" rel="noopener">Tianzheng DWG 도면 지원</a>.`,
        },
      ],
    },
    {
      id: 'licensing',
      title: '라이선스 범위와 비즈니스 모델',
      items: [
        {
          q: '라이선스는 회사에 귀속되나요, 제품에 귀속되나요?',
          a: '법인에 귀속되며 제품에 귀속되지 않습니다. 법인 하나가 상용 라이선스 한 개를 구매하면 DWG Engine을 자사 제품 수 제한 없이 통합할 수 있고, 웹, 데스크톱, 모바일, SaaS, AI Agent 등 어떤 플랫폼이든 커버하며 자사 고객에게 제품과 함께 배포할 수 있습니다.',
        },
        {
          q: '라이선스 한 개로 사용자, 테넌트, 프로젝트, 파일을 얼마나 커버하나요?',
          a: '모두 무제한입니다. 로열티도, 좌석당·파일당 과금도, 사용량 한도도 없습니다.',
        },
        {
          q: '화이트라벨 / OEM이 가능한가요? MLightCAD 브랜드를 노출해야 하나요?',
          a: '가능하며 비용도 동일합니다. 자체 제품명, 상표, 로고, 비주얼 디자인을 사용하고 UI를 다시 만들고 자체 CAD 명령과 업무 기능을 추가하고 독립 설치 패키지를 만들어 판매할 수 있으며, MLightCAD 로고를 노출할 필요가 없습니다.',
        },
        {
          q: '완성된 자체 브랜드 CAD 애플리케이션을 판매할 수 있나요?',
          a: '가능합니다. 파서를 완성된 CAD 애플리케이션의 내장 구성 요소로 사용하고 그 애플리케이션을 독립 상용 제품으로 판매해도 문제가 없습니다. 유일한 제한은 파서 자체를 독립적인 DWG 파싱 라이브러리나 SDK로 재배포하거나 재판매할 수 없다는 점입니다.',
        },
        {
          q: '애플리케이션을 오픈소스로 공개해야 하나요?',
          a: '그럴 필요 없습니다. 라이선스는 클로즈드소스 애플리케이션에 임베드하여 애플리케이션과 함께 배포(데스크톱, 모바일, 웹)하는 것을 허용하며, SaaS, 온프레미스 배포, 화이트라벨 환경에도 사용할 수 있습니다. 사용하는 오픈소스 MLightCAD 구성 요소는 각자의 라이선스(코어 스택은 MIT)를 계속 따릅니다.',
        },
        {
          q: '자사 설치 패키지나 클라이언트와 함께 배포할 수 있나요? 여러 버전을 계속 릴리스하는데 라이선스가 유효한가요?',
          a: '가능합니다. 데스크톱 설치 패키지(Windows, macOS, Linux), 모바일 앱, 내부망 / 오프라인 배포 패키지, Docker 이미지 등 어떤 형태로든 제공할 수 있고 별도 신고나 추가 비용이 필요 없습니다. 새 버전을 계속 릴리스해도 라이선스 효력은 유지됩니다. 라이선스는 장기간 유효하며 애플리케이션 버전 릴리스로 만료되지 않습니다.',
        },
        {
          q: '자회사, 모회사, 계열사가 라이선스 한 개를 함께 쓸 수 있나요?',
          a: '기본적으로 불가능합니다. 모회사, 자회사, 계열사는 독립 법인에 해당하므로 별도 서면 합의가 없는 한 각자 라이선스가 필요합니다.',
        },
        {
          q: '라이선스가 서버 측 DWG 전처리와 ACEX 생성도 커버하나요?',
          a: `커버합니다. <a href="${DOCS.nextjsDemo}" target="_blank" rel="noopener">서버 사이드 렌더링 예제 프로젝트</a>를 참고하세요. 무료 libredwg-converter와 상용 dwg-converter를 모두 지원합니다.`,
        },
        {
          q: 'DWG Engine 외에 유료 라이선스가 필요한 구성 요소가 있나요?',
          a: '없습니다. DWG Engine이 현재 유일하게 상용 라이선스가 필요한 구성 요소이며, 나머지 MLightCAD 구성 요소는 MIT로 오픈소스입니다.',
        },
      ],
    },
    {
      id: 'pricing',
      title: '가격, 업그레이드, 구매',
      items: [
        {
          q: '가격은 얼마인가요?',
          a: '영구 라이선스 $3,000(일회성)이며 첫해에는 업그레이드 패키지가 포함됩니다. 첫해 이후에는 연 $1,500(선택)입니다. 로열티, 좌석 요금, 사용량 한도가 없습니다.',
        },
        {
          q: '중간 몇 년간 업그레이드 패키지를 구매하지 않아도 나중에 최신 버전으로 업그레이드할 수 있나요?',
          a: '가능합니다. 몇 년간 업그레이드 패키지를 건너뛰어도 이후 어느 해에든 $1,500만 지불하면 그 시점의 최신 버전으로 바로 업그레이드할 수 있으며, 지나간 연도의 비용을 소급 납부할 필요가 없습니다.',
        },
        {
          q: '업그레이드 비용 납부를 중단하면 어떻게 되나요?',
          a: '이미 확보한 버전은 영구적으로, 오프라인에서도 계속 사용할 수 있습니다. 다만 갱신 전까지는 새 업그레이드 패키지를 받지 못합니다.',
        },
        {
          q: '어떻게 구매하나요? 결제 후 라이선스와 패키지는 어떻게 받나요?',
          a: `바로 <a href="${DOCS.pricing}">구매 페이지</a>에서 온라인 결제할 수 있습니다(Paddle 연동). 결제가 완료되면 License Key가 포함된 이메일을 받게 되며, 이후 GitHub 계정을 알려 주시면 비공개 패키지 <code>@mlightcad/dwg-converter</code>에 읽기 전용 접근 권한을 부여합니다.`,
        },
        {
          q: 'License는 온라인 인증이 필요한가요?',
          a: '필요 없습니다. License는 완전히 오프라인으로 동작하며 MLightCAD 서버에 접속하지 않고 주기적인 온라인 검증도 없습니다. 이는 MLightCAD의 핵심 지향점 중 하나입니다: 완전한 오프라인, 데이터 안전.',
        },
      ],
    },
    {
      id: 'trial',
      title: '체험과 평가',
      items: [
        {
          q: '체험판이 있나요? 체험 기간은 얼마인가요?',
          a: '있습니다. 체험 License는 1개월간 유효합니다. 다만 현재 일부 국가와 지역에서는 체험 신청을 일시 중단했으며, 정책이 정리되면 다시 개방할 예정입니다.',
        },
        {
          q: '체험을 신청할 수 없을 때는 어떻게 평가해야 하나요?',
          a: `먼저 공식 사이트의 온라인 데모에서 기능을 검증할 수 있습니다: <a href="${DOCS.viewer}" target="_blank" rel="noopener">CAD Viewer</a>, <a href="${DOCS.editor}" target="_blank" rel="noopener">CAD Editor</a>, <a href="${DOCS.example}" target="_blank" rel="noopener">realdwg-web-example</a> 모두 상용 DWG Engine으로 동작합니다. 참고로 이 온라인 데모는 최초 사용 후 1개월이 지나면 체험 만료가 안내되므로 그 기간 안에 검증을 마치는 것을 권장합니다. 검증이 끝나면 구매 페이지에서 바로 주문할 수 있습니다.`,
        },
        {
          q: '온라인 데모로 Tianzheng 도면도 검증할 수 있나요?',
          a: '가능합니다. 공식 사이트의 온라인 데모는 Tianzheng 도면을 지원하며, 표시에 문제가 있으면 도면을 보내 주시면 저희가 확인하겠습니다.',
        },
        {
          q: '개인 개발자도 체험을 신청할 수 있나요?',
          a: '체험은 기업과 조직을 대상으로 하며 개인 개발자 신청은 현재 받지 않습니다. 위의 온라인 데모로 먼저 평가하거나 영구 라이선스로 바로 구매하시면 됩니다.',
        },
        {
          q: '체험 라이선스와 정식 라이선스는 기능 차이가 있나요?',
          a: '체험과 정식 라이선스는 동일한 npm 패키지를 사용하며 차이는 유효 기간뿐입니다. 체험 만료 후 계속 사용하려면 정식 License Key가 필요합니다.',
        },
      ],
    },
    {
      id: 'technical',
      title: '기술 통합',
      items: [
        {
          q: 'Node.js 서버에서 실행할 수 있나요(브라우저 / Web Worker 불필요)?',
          a: `지원합니다. <a href="${DOCS.nextjsDemo}" target="_blank" rel="noopener">서버 사이드 렌더링 예제 프로젝트</a>에서 서버 측 파싱과 사전 렌더링을 시연하며, 바로 내려받아 시험해 볼 수 있습니다. 이미 여러 고객이 이 방식으로 통합했습니다.`,
        },
        {
          q: '모바일은 메모리와 연산 자원이 부족한데 어떤 아키텍처를 권장하나요?',
          a: '서버 측 사전 렌더링을 권장합니다. 서버에서 <code>@mlightcad/cad-html-exporter</code>로 도면을 ACEX 패키지로 한 번에 변환하고, 모바일에서는 표시용 지오메트리만 로드하므로 첫 화면이 더 빠르고 메모리·CPU 사용량이 낮습니다. 위 예제 프로젝트는 「실시간 파싱」과 「사전 렌더링」 두 모드를 비교하므로 상황에 맞게 선택할 수 있습니다. 이 데모의 README에는 실무 제약도 설명되어 있습니다(데모의 직렬 변환 큐, 약 200MB 파일 상한, ACEX는 비압축 바이너리 형태로 제공해야 함).',
        },
        {
          q: '어떻게 통합하나요? 문서가 있나요?',
          a: `<code>AcDbDatabaseConverter</code>를 등록하면 되며 LibreDWG와 동일한 경로입니다. 설치와 등록 절차는 <a href="${DOCS.install}" target="_blank" rel="noopener">전용 DWG 컨버터 설치 및 사용</a>을 참고하세요.`,
        },
        {
          q: '폰트는 어떻게 처리하나요?',
          a: `폰트 라이선스는 제공하지 않으므로 직접 호스팅해야 합니다. 방법은 <a href="${DOCS.fonts}" target="_blank" rel="noopener">셀프 호스팅 폰트와 템플릿</a>을 참고하세요.`,
        },
        {
          q: 'iOS App Store에서 배포할 수 있나요?',
          a: '가능합니다. 라이선스는 패키지를 클로즈드소스 모바일 앱에 임베드하여 앱 스토어로 배포하는 것을 허용하며, 앱을 오픈소스로 공개할 필요가 없습니다. 사용자, 테넌트, 파일 수는 무제한입니다.',
        },
        {
          q: '상용 라이선스가 libredwg-web과 번들된 GNU LibreDWG WebAssembly도 커버하나요?',
          a: '커버하지 않습니다. 상용 라이선스가 커버하는 것은 <code>@mlightcad/dwg-converter</code> 패키지 자체이며, 그 목적이 바로 GPL-3.0 코드를 배포할 수 없는 클로즈드소스 제품에서 GPL 의존성을 제거하는 것입니다. libredwg-web이나 GNU LibreDWG WebAssembly를 계속 사용한다면 각각의 GPL-3.0 조항을 준수해야 합니다.',
        },
      ],
    },
    {
      id: 'compliance',
      title: '오픈소스, GPL, 준수',
      items: [
        {
          q: '왜 DWG Engine만 상용 라이선스가 필요한가요?',
          a: '저희는 인프라를 지향합니다. DWG Engine을 제외한 소스 코드는 MIT 라이선스로 공개해 자유롭게 커스터마이징하고 수정할 수 있습니다. DWG Engine을 별도로 라이선스하는 이유는 클로즈드소스 제품이 GPL-3.0 의존성을 완전히 제거할 수 있게 하기 위해서입니다.',
        },
        {
          q: '@mlightcad/libredwg-converter의 라이선스는 무엇인가요?',
          a: 'GPL-3.0입니다. Web Worker에서만 사용하도록 요구하며, 이는 의도된 라이선스 설계입니다. 런타임에서 GPL인 LibreDWG 파서를 MIT 라이선스의 메인 애플리케이션과 격리합니다(Worker와 메인 스레드 사이는 정적 링크가 아닌 런타임 경계입니다).',
        },
        {
          q: '상용 파서를 구매하지 않고 LibreDWG 경로만 사용하면 어떻게 되나요?',
          a: '충분히 가능하지만 GPL-3.0 조항을 준수해야 합니다. GPL의 전파 범위는 아키텍처에 따라 달라지므로 먼저 법무팀과 상의하시길 권장하며, 저희도 저희 이해를 설명해 드릴 수 있습니다.',
        },
      ],
    },
    {
      id: 'support',
      title: '지원과 문의',
      items: [
        {
          q: '영구 라이선스에 기술 지원이 포함되나요?',
          a: '포함됩니다. 현재는 이메일 지원이 중심이며 영업일 기준 보통 24시간 이내에 응답하고, 대부분의 문제는 3일 이내에 해결됩니다. 맞춤 개발이 필요하면 보내 주시면 검토해 드립니다.',
        },
        {
          q: '구매 전 비즈니스, 라이선스, 준수 관련 문의는 어디로 해야 하나요?',
          a: 'support@mlightcad.com으로 이메일을 보내 주시고 회사 / 조직명, 사용 시나리오, 배포 모델(SaaS, 온프레미스, 데스크톱, 화이트라벨 등)을 적어 주세요. 최대한 빠르게 회신하겠습니다.',
        },
      ],
    },
  ],
  relatedTitle: '관련 링크',
  related: [
    {
      name: 'DWG Engine 제품 및 구매',
      desc: '범위, 라이선스 약관, 가격과 온라인 구매.',
      href: '/dwg-engine.html',
      icon: '/assets/products/dwg-engine.svg',
    },
    {
      name: '설치 및 사용',
      desc: '전용 DWG 컨버터를 MLightCAD 데이터 모델에 연결.',
      href: DOCS.install,
      icon: '/assets/resources/development-guide.svg',
    },
    {
      name: '서버 사이드 렌더링 예제',
      desc: '실시간 파싱과 사전 렌더링 두 가지 조회 아키텍처를 비교하는 Next.js 예제.',
      href: DOCS.nextjsDemo,
      icon: '/assets/resources/server-side.svg',
    },
  ],
  imageAlt: 'DWG Engine 자주 묻는 질문과 답변',
}
