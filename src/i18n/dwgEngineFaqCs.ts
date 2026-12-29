import type { DwgEngineFaqCopy } from './dwgEngineFaq'
import { dwgEngineFaqDocsEn as DOCS } from './dwgEngineFaqDocs'

/** Czech copy for the standalone DWG Engine FAQ page. */
export const dwgEngineFaqCs: DwgEngineFaqCopy = {
  metaTitle: 'DWG Engine – časté dotazy: licence, ceny, zkušební verze a integrace | MLightCAD',
  metaDescription:
    'Souhrn častých dotazů k DWG Engine: zda je licence vázána na právnickou osobu, nebo na produkt, white-label a distribuce s uzavřeným kódem, věčná licence a upgrade balíčky, zásady zkušebních licencí, integrace na serveru v Node.js, podpora Tianzheng a 3D těles, hranice souladu s GPL.',
  metaKeywords:
    'DWG Engine FAQ, licence parseru DWG, white-label CAD licence, věčná licence, alternativa LibreDWG, Tianzheng DWG, parsování DWG v Node.js, soulad s GPL',
  eyebrow: 'FAQ',
  title: 'Časté dotazy k DWG Engine',
  lead: 'Souhrn otázek, které zákazníci kladou nejčastěji: rozsah licence, ceny a upgrady, zásady zkušebních licencí, technická integrace a soulad s GPL. Pokud zde odpověď nenajdete, napište nám přímo e-mail.',
  buyCta: 'Koupit věčnou licenci',
  buyHref: '/dwg-engine.html#pricing',
  contactCta: 'Napsat e-mail',
  contactHref: 'mailto:support@mlightcad.com?subject=DWG%20Engine%20FAQ',
  tocLabel: 'Rychlá navigace',
  backCta: 'Zpět na stránku DWG Engine',
  backHref: '/dwg-engine.html',
  disclaimer:
    'Poznámka: následující obsah vychází z našich licenčních podmínek a aktuálního stavu produktu a není právním poradenstvím; rozhodující je vždy soubor License dodávaný s balíčkem. U zásadních rozhodnutí, která zahrnují posouzení souladu, se prosím obraťte také na svůj právní tým.',
  groups: [
    {
      id: 'basics',
      title: 'Produkt a možnosti',
      items: [
        {
          q: 'Co je DWG Engine a jak se liší od open source řešení LibreDWG?',
          a: 'DWG Engine je komerční engine pro parsování a převod DWG pro web, Node.js, desktop a mobilní zařízení. Dodává se jako předpřipravený npm balíček <code>@mlightcad/dwg-converter</code> (zkompilovaný / svázaný, bez zdrojového kódu). Je komerční alternativou ke stacku LibreDWG: nižší spotřeba paměti, zvládne větší soubory DWG, přesněji parsuje produkční výkresy a po odstranění závislostí na GPL udržuje zbytek MLightCAD čistě pod MIT.',
        },
        {
          q: 'Které platformy jsou podporované?',
          a: 'Webové prohlížeče, serverový Node.js (bez prohlížeče nebo Web Workeru), desktopové aplikace pro Windows a mobilní platformy jako iOS / Android (vložené do aplikace s uzavřeným kódem). Licence mezi platformami nerozlišuje.',
        },
        {
          q: 'Vyžaduje výstup parseru změny ve vykreslovacím kódu nebo pluginech?',
          a: 'Ne. Registruje se přes <code>AcDbDatabaseConverterManager</code> jako <code>AcDbDatabaseConverter</code>, tedy přesně stejnou cestou jako LibreDWG. Výstup odpovídá <code>@mlightcad/data-model</code> pod licencí MIT, takže vykreslování, pluginy ani funkce vyšší úrovně se nemění.',
        },
        {
          q: 'Které verze DWG jsou podporované?',
          a: 'Podporujeme AutoCAD R13 (AC1012) až po formát AC1032 ve verzích R2018–2025, tedy R13 / R14, R2000, R2004, R2007, R2010, R2013 a R2018. Starší soubory R1.40–R12 (AC1.40, AC2.10, AC1002–AC1009) zpracovává samostatná čtečka pre-R13, která dekóduje běžné entity, jako jsou úsečky, body, kružnice, oblouky, text, lomené čáry (polyline), odkazy na bloky, SOLID/TRACE, kóty, 3D úsečky / 3D plochy a výřezy.',
        },
        {
          q: 'Jsou podporovaná 3D tělesa?',
          a: 'Ano: 3DSOLID, REGION, BODY, SURFACE (rovinné / vysunuté / rotační / loftované / tažené po trajektorii) a MESH (sítě SubD). Tělesa se z ACIS dat parsují na vrcholy, hrany a plochy: nejprve se hrany vykreslí jako drátěný model; poté se hranice rovinných a kuželových ploch triangulují a zobrazí jako stínovaná síť. Pokud určitý typ plochy zatím není podporován (kulové, anuloidové, spline plochy apod.), celé těleso se přepne na drátěný model hran; samotný text SAT také vede na drátěný model; pokud nelze nic parsovat, použije se ohraničující box. Jde pouze o parsování a zobrazení, nikoli o modelování těles, booleovské operace nebo editaci těles.',
        },
        {
          q: 'Jsou podporovány stavební výkresy Tianzheng?',
          a: `Ano, a výkres nemusíte nejprve převádět na T3. Převodník dokáže přímo dekódovat vlastní entity Tianzheng TCH_* / TH_* / TDb* (AEC_* / IAEC_*) a také datové toky Tianzheng zabalené do ACAD_PROXY_ENTITY, přičemž pokrývá formáty generací T5/T6/T7/T8/T20/T30 (R2000 a novější) včetně nešifrovaných, XOR (0x02–0x08), TgDataEncrypt (0xDF) a GUID klíčem (0x0A) šifrovaných toků. Výsledkem jsou sémantické entity, nikoli proxy entity: stěny, otvory dveří a oken, místnosti / prostory, razítka, obrysy, schodiště, šikmé střechy, stropní desky, trasy, kóty a poloměrové kóty, výškové úrovně, názvy výkresů, souřadnice a potrubní úseky a zařízení pro vodu, vytápění a elektro. Pokud některou vlastní třídu nebo poškozený záznam nelze dekódovat sémanticky, automaticky se použije proxy grafika vložená ve výkresu. Postup popsaný v dokumentaci, tedy převést výkres na T3 a pak jej otevřít, také stále funguje: <a href="${DOCS.tianzheng}" target="_blank" rel="noopener">Podpora výkresů DWG od Tianzheng</a>.`,
        },
      ],
    },
    {
      id: 'licensing',
      title: 'Rozsah licence a obchodní model',
      items: [
        {
          q: 'Je licence vázaná na firmu, nebo na produkt?',
          a: 'Na právnickou osobu, nikoli na produkt. Jedna komerční licence na právnickou osobu vám umožní integrovat DWG Engine do libovolného počtu vlastních produktů na jakékoli platformě — web, desktop, mobil, SaaS, AI Agent — a distribuovat je s produkty svým zákazníkům.',
        },
        {
          q: 'Kolik uživatelů, tenantů, projektů nebo souborů jedna licence pokrývá?',
          a: 'Žádný z nich není omezen. Žádné licenční poplatky, žádné poplatky za místo nebo za soubor, žádné limity využití.',
        },
        {
          q: 'Můžeme použít white-label / OEM? Musí být vidět značka MLightCAD?',
          a: 'Ano, a bez dodatečných nákladů. Můžete použít vlastní název produktu, ochrannou známku, logo a vizuální design, předělat rozhraní, přidat vlastní CAD příkazy a obchodní funkce a prodávat samostatný instalátor, aniž by se objevilo jakékoli logo MLightCAD.',
        },
        {
          q: 'Můžeme prodávat kompletní CAD aplikaci pod vlastní značkou?',
          a: 'Ano. Použít parser jako vloženou komponentu kompletní CAD aplikace a prodávat tuto aplikaci jako samostatný komerční produkt je v pořádku. Jediné omezení: parser samotný nesmíte dále distribuovat ani přeprodávat jako samostatnou knihovnu nebo SDK pro parsování DWG.',
        },
        {
          q: 'Musíme naši aplikaci open source?',
          a: 'Ne. Licence umožňuje vložení a distribuci v aplikaci s uzavřeným kódem (desktop, mobil nebo web), stejně jako použití v SaaS, on-premise a white-label prostředích. Open source komponenty MLightCAD, které používáte, zůstávají pod svými licencemi (MIT pro jádro stacku).',
        },
        {
          q: 'Můžeme to distribuovat s naším instalátorem nebo klientem? Vydáváme průběžně mnoho verzí — platí licence stále?',
          a: 'Ano. Funguje jakákoli forma dodání — desktopové instalátory (Windows, macOS, Linux), mobilní aplikace, interní / offline instalační balíčky i Docker image — bez samostatného hlášení nebo dodatečných poplatků. Průběžné vydávání nových verzí platnost licence také neovlivňuje: licence je věčná a nevyprší s vydáním nové verze aplikace.',
        },
        {
          q: 'Mohou dceřiná, mateřská nebo přidružená společnost sdílet jednu licenci?',
          a: 'Ve výchozím nastavení ne. Mateřské společnosti, dceřiné společnosti a přidružené společnosti jsou samostatné právnické osoby a každá potřebuje vlastní licenci, pokud se písemně nedohodneme jinak.',
        },
        {
          q: 'Pokrývá licence serverové předzpracování DWG a generování ACEX?',
          a: `Pokrývá. Viz <a href="${DOCS.nextjsDemo}" target="_blank" rel="noopener">ukázkový projekt serverového vykreslování</a>, který podporuje jak bezplatný libredwg-converter, tak komerční dwg-converter.`,
        },
        {
          q: 'Potřebuje kromě DWG Engine placenou licenci ještě jiná komponenta?',
          a: 'Ne. DWG Engine je v současnosti jediná komponenta vyžadující komerční licenci; ostatní komponenty MLightCAD jsou open source pod MIT.',
        },
      ],
    },
    {
      id: 'pricing',
      title: 'Ceny, upgrady a nákup',
      items: [
        {
          q: 'Kolik to stojí?',
          a: 'Věčná licence $3,000 (jednorázově); upgrade balíčky jsou zahrnuty první rok, poté $1,500 / rok (volitelné). Bez licenčních poplatků, bez poplatků za místo, bez limitů využití.',
        },
        {
          q: 'Když několik let nekupujeme upgrade balíčky, můžeme později upgradovat na nejnovější verzi?',
          a: 'Ano. Po vynechání upgrade balíčků za několik let můžete v kterémkoli roce zaplatit $1,500 a upgradovat přímo na tehdejší nejnovější verzi, bez doplacení za vynechané roky.',
        },
        {
          q: 'Co se stane, když přestaneme platit za upgrady?',
          a: 'Verze, které už máte, můžete dál trvale a offline používat; nové upgrade balíčky ale nedostanete, dokud neobnovíte.',
        },
        {
          q: 'Jak nakoupit? Jak po zaplacení získám licenci a balíček?',
          a: `Zaplatit můžete online na <a href="${DOCS.pricing}">stránce nákupu</a> (zpracovává Paddle). Po úspěšné platbě obdržíte e-mail s License Key; poté nám sdělíte svůj účet GitHub a my vám udělíme přístup pro čtení k privátnímu balíčku <code>@mlightcad/dwg-converter</code>.`,
        },
        {
          q: 'Vyžaduje licence online ověření?',
          a: 'Ne. Licence je plně offline, nekomunikuje se servery MLightCAD a neprobíhá žádná pravidelná online kontrola. To je jedno z hlavních zaměření MLightCAD: plně offline a bezpečná data.',
        },
      ],
    },
    {
      id: 'trial',
      title: 'Zkušební licence a vyhodnocení',
      items: [
        {
          q: 'Existuje zkušební verze? Jak dlouho trvá?',
          a: 'Ano, zkušební licence platí jeden měsíc. V některých zemích a regionech jsme však žádosti o zkušební licenci dočasně pozastavili; jakmile politiku upravíme, znovu je otevřeme.',
        },
        {
          q: 'Když nyní nemůžeme o zkušební licenci požádat, jak máme produkt vyhodnotit?',
          a: `Možnosti si nejprve ověřte v online demech na našem webu: <a href="${DOCS.viewer}" target="_blank" rel="noopener">CAD Viewer</a>, <a href="${DOCS.editor}" target="_blank" rel="noopener">CAD Editor</a> a <a href="${DOCS.example}" target="_blank" rel="noopener">realdwg-web-example</a> běží na komerčním DWG Engine. Upozorňujeme, že tato online dema měsíc po prvním použití zobrazí hlášení o vypršení zkušební doby, proto vyhodnocení dokončete v tomto období; poté můžete objednat přímo na stránce nákupu.`,
        },
        {
          q: 'Lze v online demech ověřit výkresy Tianzheng?',
          a: 'Ano. Online dema na našem webu podporují výkresy Tianzheng; pokud se výkres Tianzheng zobrazuje chybně, pošlete nám ho a my to prošetříme.',
        },
        {
          q: 'Mohou o zkušební licenci požádat individuální vývojáři?',
          a: 'Zkušební licence jsou určeny firmám a organizacím, individuální žádosti zatím nepřijímáme. Produkt můžete nejprve vyhodnotit v uvedených online demech, nebo rovnou zakoupit věčnou licenci.',
        },
        {
          q: 'Liší se zkušební a řádná licence funkcemi?',
          a: 'Zkušební a řádná licence používají stejný npm balíček, rozdíl je pouze v době platnosti; po vypršení zkušební doby potřebujete k dalšímu používání řádný License Key.',
        },
      ],
    },
    {
      id: 'technical',
      title: 'Technická integrace',
      items: [
        {
          q: 'Běží na serveru Node.js (bez prohlížeče / Web Workeru)?',
          a: `Ano. <a href="${DOCS.nextjsDemo}" target="_blank" rel="noopener">Ukázkový projekt serverového vykreslování</a> ukazuje parsování a předvykreslování na serveru a můžete si ho přímo stáhnout a vyzkoušet; několik zákazníků už integraci na tomto řešení postavilo.`,
        },
        {
          q: 'Mobilní zařízení mají málo paměti i výkonu — jakou architekturu doporučujete?',
          a: 'Doporučujeme předvykreslování na serveru: server jednorázově převede výkres pomocí <code>@mlightcad/cad-html-exporter</code> na balíček ACEX a mobilní klient pouze načte a zobrazí geometrii, takže první obrazovka je rychlejší a spotřeba paměti i CPU nižší. Zmíněný ukázkový projekt porovnává režimy „parsování v reálném čase“ a „předvykreslování“, abyste si mohli vybrat podle scénáře. README tohoto dema také popisuje praktická omezení (sériová fronta převodů v demu, limit souboru kolem 200 MB, ACEX je nutné poskytovat jako nekomprimovaný binární soubor).',
        },
        {
          q: 'Jak probíhá integrace? Existuje dokumentace?',
          a: `Stačí zaregistrovat <code>AcDbDatabaseConverter</code>, tedy stejná cesta jako u LibreDWG. Postup instalace a registrace najdete v <a href="${DOCS.install}" target="_blank" rel="noopener">Instalace a použití proprietárního převodníku DWG</a>.`,
        },
        {
          q: 'Jak jsou řešeny fonty?',
          a: `Licence k fontům neposkytujeme, fonty musíte hostovat sami. Postup najdete v <a href="${DOCS.fonts}" target="_blank" rel="noopener">Vlastní hostování fontů a šablon</a>.`,
        },
        {
          q: 'Můžeme aplikaci distribuovat přes iOS App Store?',
          a: 'Ano. Licence umožňuje vložit balíček do mobilní aplikace s uzavřeným kódem a distribuovat ji přes obchody s aplikacemi, aniž byste museli svou aplikaci open source; počet uživatelů, tenantů ani souborů není omezen.',
        },
        {
          q: 'Pokrývá komerční licence libredwg-web a přiložený GNU LibreDWG WebAssembly?',
          a: 'Nepokrývá. Komerční licence se vztahuje na balíček <code>@mlightcad/dwg-converter</code> samotný a jejím účelem je právě to, aby produkty s uzavřeným kódem, které nemohou distribuovat kód GPL-3.0, mohly závislost na GPL odstranit. Pokud libredwg-web nebo GNU LibreDWG WebAssembly používáte dál, musíte i nadále dodržovat jejich vlastní podmínky GPL-3.0.',
        },
      ],
    },
    {
      id: 'compliance',
      title: 'Open source, GPL a soulad',
      items: [
        {
          q: 'Proč potřebuje komerční licenci pouze DWG Engine?',
          a: 'Naším cílem je budovat infrastrukturu: kromě DWG Engine zveřejňujeme zdrojový kód pod licencí MIT, abyste jej mohli volně přizpůsobovat a upravovat. DWG Engine je licencován samostatně, aby produkty s uzavřeným kódem mohly závislosti na GPL-3.0 zcela odstranit.',
        },
        {
          q: 'Jakou licenci má @mlightcad/libredwg-converter?',
          a: 'GPL-3.0. Vyžaduje použití pouze ve Web Workeru, což je záměrný licenční design: za běhu izoluje GPL parser LibreDWG od hlavní aplikace pod MIT (hranice mezi Workerem a hlavním vláknem je běhová hranice, nikoli statické linkování).',
        },
        {
          q: 'Co když si komerční parser nekoupíme a zůstaneme u cesty LibreDWG?',
          a: 'Je to zcela možné, ale musíte dodržovat podmínky GPL-3.0. Konkrétní rozsah „nakažlivosti“ GPL závisí na vaší architektuře, proto doporučujeme nejprve se poradit s právním oddělením; můžeme také vysvětlit naše chápání.',
        },
      ],
    },
    {
      id: 'support',
      title: 'Podpora a kontakt',
      items: [
        {
          q: 'Zahrnuje věčná licence technickou podporu?',
          a: 'Zahrnuje. Podpora probíhá především e-mailem, v pracovních dnech obvykle odpovídáme do 24 hodin a naprostou většinu problémů vyřešíme do 3 dnů; pokud potřebujete zakázkový vývoj, pošlete nám zadání k posouzení.',
        },
        {
          q: 'Na koho se obrátit s obchodními nebo licenčními dotazy a s otázkami souladu před nákupem?',
          a: 'Napište na support@mlightcad.com a uveďte název firmy / organizace, způsob použití a model nasazení (SaaS, on-premise, desktop, white-label atd.); co nejdříve odpovíme.',
        },
      ],
    },
  ],
  relatedTitle: 'Související odkazy',
  related: [
    {
      name: 'Produkt DWG Engine a nákup',
      desc: 'Rozsah, licenční podmínky, ceny a online nákup.',
      href: '/dwg-engine.html',
      icon: '/assets/products/dwg-engine.svg',
    },
    {
      name: 'Instalace a použití',
      desc: 'Zapojení proprietárního převodníku DWG do datového modelu MLightCAD.',
      href: DOCS.install,
      icon: '/assets/resources/development-guide.svg',
    },
    {
      name: 'Ukázka serverového vykreslování',
      desc: 'Příklad pro Next.js porovnávající architektury parsování v reálném čase a předvykreslování.',
      href: DOCS.nextjsDemo,
      icon: '/assets/resources/server-side.svg',
    },
  ],
  imageAlt: 'Časté dotazy a odpovědi k DWG Engine',
}
