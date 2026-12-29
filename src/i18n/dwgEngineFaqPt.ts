import type { DwgEngineFaqCopy } from './dwgEngineFaq'
import { dwgEngineFaqDocsEn as DOCS } from './dwgEngineFaqDocs'

/** Portuguese copy for the standalone DWG Engine FAQ page. */
export const dwgEngineFaqPt: DwgEngineFaqCopy = {
  metaTitle:
    'DWG Engine — Perguntas frequentes: licença, preços, avaliação e integração | MLightCAD',
  metaDescription:
    'Respostas para as perguntas mais comuns sobre o DWG Engine: se a licença é vinculada a uma entidade legal ou a um produto, white-label e distribuição de código fechado, licença perpétua e pacotes de upgrade, política de avaliação, integração Node.js no servidor, suporte a Tianzheng e a sólidos 3D, e limites de conformidade com a GPL.',
  metaKeywords:
    'DWG Engine FAQ, licença de parser DWG, licença CAD white-label, licença perpétua, alternativa ao LibreDWG, Tianzheng DWG, análise DWG em Node.js, conformidade GPL',
  eyebrow: 'FAQ',
  title: 'Perguntas frequentes do DWG Engine',
  lead: 'As perguntas que os clientes mais fazem sobre escopo da licença, preços e upgrades, política de avaliação, integração técnica e conformidade com a GPL. Se a sua dúvida não estiver aqui, escreva para nós por e-mail.',
  buyCta: 'Comprar licença perpétua',
  buyHref: '/dwg-engine.html#pricing',
  contactCta: 'Falar por e-mail',
  contactHref: 'mailto:support@mlightcad.com?subject=DWG%20Engine%20FAQ',
  tocLabel: 'Navegação rápida',
  backCta: 'Voltar para a página do DWG Engine',
  backHref: '/dwg-engine.html',
  disclaimer:
    'Observação: o conteúdo abaixo resume nossos termos de licença e o estado atual do produto e não constitui aconselhamento jurídico; em qualquer caso, prevalece o arquivo License fornecido com o pacote. Para decisões relevantes que envolvam julgamento de conformidade, consulte também sua equipe jurídica.',
  groups: [
    {
      id: 'basics',
      title: 'Produto e capacidades',
      items: [
        {
          q: 'O que é o DWG Engine e como ele difere da solução open source LibreDWG?',
          a: 'O DWG Engine é um motor comercial de análise e conversão de DWG para web, Node.js, desktop e mobile, entregue como o pacote npm pré-compilado <code>@mlightcad/dwg-converter</code> (compilado / empacotado, sem código-fonte). É uma alternativa comercial ao stack LibreDWG: menor uso de memória, suporte a arquivos DWG maiores, análise mais precisa de desenhos de produção, e mantém o restante do MLightCAD em MIT puro depois da remoção das dependências GPL.',
        },
        {
          q: 'Quais plataformas são suportadas?',
          a: 'Navegadores web, Node.js no servidor (sem necessidade de navegador ou Web Worker), aplicações desktop Windows e plataformas móveis como iOS / Android (embutidas em um app de código fechado). A licença não faz distinção entre plataformas.',
        },
        {
          q: 'A saída do parser vai me obrigar a mudar o código de renderização ou os plugins?',
          a: 'Não. Ele se registra como <code>AcDbDatabaseConverter</code> por meio do <code>AcDbDatabaseConverterManager</code>, exatamente o mesmo caminho do LibreDWG. A saída segue o <code>@mlightcad/data-model</code>, licenciado sob MIT, então renderização, plugins e recursos de nível superior permanecem inalterados.',
        },
        {
          q: 'Quais versões de DWG são suportadas?',
          a: 'Do AutoCAD R13 (AC1012) até R2018–2025 no formato AC1032, cobrindo R13 / R14, R2000, R2004, R2007, R2010, R2013 e R2018. Arquivos mais antigos, de R1.40 a R12 (AC1.40, AC2.10, AC1002–AC1009), são tratados por um leitor pré-R13 separado, que decodifica entidades comuns como linhas, pontos, círculos, arcos, textos, polilinhas, referências de bloco, SOLID/TRACE, cotas, linhas 3D / faces 3D e viewports.',
        },
        {
          q: 'Sólidos 3D são suportados?',
          a: 'Sim: 3DSOLID, REGION, BODY, SURFACE (plana / extrudada / revolucionada / lofted / varrida) e MESH (malhas SubD). Os sólidos são analisados a partir dos dados ACIS em vértices, arestas e faces: primeiro as arestas são desenhadas como wireframe; em seguida, os contornos de faces planas e cônicas são triangulados e exibidos como malha sombreada. Se algum tipo de face ainda não for suportado (esferas, toros, superfícies spline etc.), o sólido inteiro recorre ao wireframe de arestas; quando existe apenas texto SAT, também recorre ao wireframe; e quando nada pode ser analisado, usa-se uma caixa delimitadora. Vale notar que isso é análise e exibição apenas; não inclui modelagem sólida, operações booleanas nem edição de sólidos.',
        },
        {
          q: 'Desenhos arquitetônicos Tianzheng são suportados?',
          a: `Sim, e você não precisa converter o desenho para T3 antes. O conversor decodifica diretamente as entidades customizadas TCH_* / TH_* / TDb* (AEC_* / IAEC_*) do Tianzheng e também decodifica streams de dados Tianzheng empacotados em ACAD_PROXY_ENTITY, cobrindo as gerações de formato T5/T6/T7/T8/T20/T30 (R2000 e posteriores), com streams criptografados em texto claro, XOR (0x02–0x08), TgDataEncrypt (0xDF) e chave GUID (0x0A). O resultado são entidades semânticas, e não entidades proxy: paredes, aberturas de portas e janelas, ambientes / espaços, blocos de título, contornos, escadas, telhados inclinados, lajes, caminhos, cotas e cotas radiais, níveis, nomes de desenho, coordenadas, além de segmentos e equipamentos de tubulação hidráulica / HVAC / elétrica. Se alguma classe customizada ou registro corrompido não puder ser decodificado semanticamente, há fallback automático para os gráficos proxy embutidos no desenho. O fluxo documentado de converter o desenho para T3 e depois abri-lo também continua funcionando: <a href="${DOCS.tianzheng}" target="_blank" rel="noopener">Suporte a desenhos DWG do Tianzheng</a>.`,
        },
      ],
    },
    {
      id: 'licensing',
      title: 'Escopo da licença e modelo de negócio',
      items: [
        {
          q: 'A licença é vinculada a uma empresa ou a um produto?',
          a: 'A uma entidade legal, não a um produto. Uma licença comercial por entidade legal permite integrar o DWG Engine a qualquer número de produtos próprios, em qualquer plataforma — web, desktop, mobile, SaaS, AI Agent etc. — e distribuí-lo aos seus clientes junto com esses produtos.',
        },
        {
          q: 'Uma licença cobre quantos usuários, tenants, projetos ou arquivos?',
          a: 'Nenhum desses é limitado. Sem royalties, sem taxas por assento ou por arquivo e sem limite de uso.',
        },
        {
          q: 'Podemos fazer white-label / OEM? A marca MLightCAD precisa aparecer?',
          a: 'Sim, e sem custo adicional. Você pode usar seu próprio nome de produto, marca, logo e design visual, refazer a interface, adicionar seus próprios comandos CAD e recursos de negócio e distribuir um instalador independente para venda, sem que nenhum logo da MLightCAD apareça.',
        },
        {
          q: 'Podemos vender uma aplicação CAD completa com a nossa própria marca?',
          a: 'Sim. Usar o parser como componente embutido de uma aplicação CAD completa e vender essa aplicação como produto comercial independente não tem problema. A única restrição é esta: você não pode redistribuir nem revender o parser em si como biblioteca ou SDK de análise DWG independente.',
        },
        {
          q: 'Somos obrigados a abrir o código da nossa aplicação?',
          a: 'Não. A licença permite embutir e redistribuir dentro de uma aplicação de código fechado (desktop, mobile ou web), além de uso em SaaS, on-premise e ambientes white-label. Os componentes open source do MLightCAD que você usa continuam sob suas próprias licenças (MIT para o stack principal).',
        },
        {
          q: 'Podemos distribuir junto com nosso próprio instalador ou cliente? Lançamos muitas versões continuamente — a licença continua válida?',
          a: 'Sim. Qualquer formato de entrega funciona, incluindo instaladores desktop (Windows, macOS, Linux), apps mobile, pacotes de implantação interna / offline e imagens Docker, sem aviso prévio separado nem taxa extra. O lançamento contínuo de versões também não afeta a validade da licença: ela é perpétua e não expira com as versões da aplicação.',
        },
        {
          q: 'Subsidiárias, matriz ou empresas afiliadas podem compartilhar uma única licença?',
          a: 'Por padrão, não. Matriz, subsidiárias e afiliadas são entidades legais distintas e cada uma precisa da sua própria licença, salvo acordo em contrário por escrito.',
        },
        {
          q: 'A licença cobre o pré-processamento de DWG no servidor e a geração de ACEX?',
          a: `Cobre. Veja o <a href="${DOCS.nextjsDemo}" target="_blank" rel="noopener">projeto demo de renderização no servidor</a>, que suporta tanto o libredwg-converter gratuito quanto o dwg-converter comercial.`,
        },
        {
          q: 'Além do DWG Engine, algum outro componente exige licença paga?',
          a: 'Não. O DWG Engine é atualmente o único componente que exige licença comercial; os demais componentes do MLightCAD são open source sob MIT.',
        },
      ],
    },
    {
      id: 'pricing',
      title: 'Preços, upgrades e compra',
      items: [
        {
          q: 'Quanto custa?',
          a: '$3,000 por uma licença perpétua (pagamento único); os pacotes de upgrade estão incluídos no primeiro ano e, depois disso, $1,500 / ano (opcional). Sem royalties, sem taxas por assento e sem limite de uso.',
        },
        {
          q: 'Se pularmos os pacotes de upgrade por alguns anos, ainda podemos atualizar para a versão mais recente depois?',
          a: 'Sim. Depois de pular os pacotes de upgrade por vários anos, você ainda pode pagar $1,500 em qualquer ano para atualizar direto para a versão mais recente daquele momento, sem precisar pagar retroativamente pelos anos pulados.',
        },
        {
          q: 'O que acontece se pararmos de pagar pelos upgrades?',
          a: 'Você continua podendo usar de forma perpétua e offline as versões que já obteve; simplesmente não receberá novos pacotes de upgrade até renovar.',
        },
        {
          q: 'Como comprar? Como recebemos a licença e o pacote após o pagamento?',
          a: `Pague online na <a href="${DOCS.pricing}">página de compra</a> (processada pelo Paddle). Após o pagamento bem-sucedido, você receberá um e-mail com a License Key; em seguida, informe sua conta do GitHub e concederemos acesso somente leitura ao pacote privado <code>@mlightcad/dwg-converter</code>.`,
        },
        {
          q: 'A licença exige validação online?',
          a: 'Não. A licença é totalmente offline: não acessa servidores da MLightCAD e não há verificação online periódica. Esse é um dos posicionamentos centrais da MLightCAD: totalmente offline e com dados seguros.',
        },
      ],
    },
    {
      id: 'trial',
      title: 'Teste e avaliação',
      items: [
        {
          q: 'Existe versão de avaliação? Por quanto tempo?',
          a: 'Sim. A licença de avaliação é válida por um mês. No entanto, no momento suspendemos temporariamente as solicitações de avaliação em alguns países e regiões; vamos reabrir quando a política for ajustada.',
        },
        {
          q: 'Se não pudermos solicitar uma avaliação agora, como avaliar?',
          a: `Você pode verificar os recursos nas demos online do site: <a href="${DOCS.viewer}" target="_blank" rel="noopener">CAD Viewer</a>, <a href="${DOCS.editor}" target="_blank" rel="noopener">CAD Editor</a> e <a href="${DOCS.example}" target="_blank" rel="noopener">realdwg-web-example</a> rodam o DWG Engine comercial. Atenção: essas demos online exibem um aviso de avaliação expirada um mês após o primeiro uso, então conclua a validação nesse período; aprovada a validação, você pode fazer o pedido direto na página de compra.`,
        },
        {
          q: 'As demos online servem para validar desenhos Tianzheng?',
          a: 'Sim. As demos online do site suportam desenhos Tianzheng; se um desenho Tianzheng não for exibido corretamente, envie-o para nós e vamos investigar.',
        },
        {
          q: 'Desenvolvedores individuais podem solicitar avaliação?',
          a: 'As avaliações são destinadas a empresas e organizações; no momento não aceitamos solicitações individuais. Você pode avaliar primeiro com as demos online acima ou comprar diretamente a licença perpétua.',
        },
        {
          q: 'Há diferença de recursos entre a licença de avaliação e a licença comercial?',
          a: 'A avaliação e a licença comercial usam o mesmo pacote npm; a única diferença é o período de validade. Quando a avaliação expira, é preciso uma License Key comercial para continuar usando.',
        },
      ],
    },
    {
      id: 'technical',
      title: 'Integração técnica',
      items: [
        {
          q: 'Funciona em servidor Node.js (sem navegador / Web Worker)?',
          a: `Sim. O <a href="${DOCS.nextjsDemo}" target="_blank" rel="noopener">projeto demo de renderização no servidor</a> demonstra a análise e a pré-renderização no servidor e pode ser baixado e testado diretamente; vários clientes já integram com essa abordagem.`,
        },
        {
          q: 'Dispositivos móveis têm pouca memória e capacidade de processamento. Qual arquitetura vocês recomendam?',
          a: 'Recomendamos a pré-renderização no servidor: o servidor converte o desenho uma única vez em um pacote ACEX com <code>@mlightcad/cad-html-exporter</code>, e o cliente móvel apenas carrega e exibe a geometria, o que deixa a primeira tela mais rápida e reduz o uso de memória e CPU. O projeto demo acima compara os modos "análise em tempo real" e "pré-renderizado", para você escolher conforme o cenário. O README da demo também documenta os limites práticos (fila de conversão serial na demo, limite de cerca de 200MB por arquivo e ACEX servido como binário não comprimido).',
        },
        {
          q: 'Como integrar? Há documentação?',
          a: `Basta registrar um <code>AcDbDatabaseConverter</code>, o mesmo caminho do LibreDWG. Os passos de instalação e registro estão em <a href="${DOCS.install}" target="_blank" rel="noopener">Instalar e usar o conversor DWG proprietário</a>.`,
        },
        {
          q: 'E as fontes, como são tratadas?',
          a: `Não fornecemos licenciamento de fontes; você precisa hospedar as fontes por conta própria. Veja <a href="${DOCS.fonts}" target="_blank" rel="noopener">Fontes e templates auto-hospedados</a>.`,
        },
        {
          q: 'É possível distribuir pela iOS App Store?',
          a: 'Sim. A licença permite embutir o pacote em um app mobile de código fechado e distribuí-lo pelas lojas de aplicativos, sem abrir o código do seu app; usuários, tenants e número de arquivos são ilimitados.',
        },
        {
          q: 'A licença comercial cobre o libredwg-web e o GNU LibreDWG WebAssembly incluído?',
          a: 'Não. A licença comercial cobre o próprio pacote <code>@mlightcad/dwg-converter</code>, cujo propósito é justamente permitir que produtos de código fechado que não podem distribuir código GPL-3.0 removam a dependência GPL. Se você continuar usando o libredwg-web ou o GNU LibreDWG WebAssembly, ainda será necessário cumprir os respectivos termos da GPL-3.0.',
        },
      ],
    },
    {
      id: 'compliance',
      title: 'Open source, GPL e conformidade',
      items: [
        {
          q: 'Por que apenas o DWG Engine exige licença comercial?',
          a: 'Nosso posicionamento é construir infraestrutura: exceto o DWG Engine, publicamos o código-fonte sob a licença MIT, para que você possa personalizar e modificar livremente. O DWG Engine é licenciado separadamente justamente para que produtos de código fechado possam remover por completo as dependências GPL-3.0.',
        },
        {
          q: 'Qual é a licença do @mlightcad/libredwg-converter?',
          a: 'GPL-3.0. Ele exige uso apenas dentro de um Web Worker, o que é uma decisão deliberada de licenciamento: em tempo de execução, isola o parser LibreDWG, sob GPL, da aplicação principal licenciada sob MIT (a fronteira entre o Worker e a thread principal é uma fronteira de execução, não uma linkedição estática).',
        },
        {
          q: 'E se não comprarmos o parser comercial e ficarmos no caminho LibreDWG?',
          a: 'Totalmente viável, mas é preciso cumprir os termos da GPL-3.0. Até onde chega o efeito viral da GPL depende da sua arquitetura, por isso recomendamos consultar seu jurídico primeiro; também podemos explicar o nosso entendimento.',
        },
      ],
    },
    {
      id: 'support',
      title: 'Suporte e contato',
      items: [
        {
          q: 'A licença perpétua inclui suporte técnico?',
          a: 'Inclui. O suporte é principalmente por e-mail: em dias úteis, normalmente respondemos em até 24 horas, e a grande maioria dos problemas é resolvida em até 3 dias. Se você precisar de desenvolvimento customizado, envie a demanda para avaliarmos.',
        },
        {
          q: 'Com quem falar sobre questões comerciais, de licenciamento ou de conformidade antes da compra?',
          a: 'Envie um e-mail para support@mlightcad.com informando o nome da empresa / organização, o cenário de uso e o modelo de implantação (SaaS, on-premise, desktop, white-label etc.) e responderemos o quanto antes.',
        },
      ],
    },
  ],
  relatedTitle: 'Links relacionados',
  related: [
    {
      name: 'Produto e compra do DWG Engine',
      desc: 'Escopo, termos de licença, preços e compra online.',
      href: '/dwg-engine.html',
      icon: '/assets/products/dwg-engine.svg',
    },
    {
      name: 'Instalação e uso',
      desc: 'Conecte o conversor DWG proprietário ao data-model do MLightCAD.',
      href: DOCS.install,
      icon: '/assets/resources/development-guide.svg',
    },
    {
      name: 'Demo de renderização no servidor',
      desc: 'Exemplo Next.js que compara as arquiteturas de análise em tempo real e de visualização pré-renderizada.',
      href: DOCS.nextjsDemo,
      icon: '/assets/resources/server-side.svg',
    },
  ],
  imageAlt: 'Perguntas frequentes e respostas sobre o DWG Engine',
}
