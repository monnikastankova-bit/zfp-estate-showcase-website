import { LegalPageLayout } from "@/components/LegalPageLayout";

const GDPR = () => {
  return (
    <LegalPageLayout 
      title="Zásady ochrany osobních údajů" 
      subtitle="Platnost a účinnost od: 1. 1. 2026"
      metaInfo={{
        effectiveDate: "1. 1. 2026",
        showContact: true
      }}
    >
      <section>
        <h2>Správce osobních údajů</h2>
        <p>
          <strong>ZFP ESTATE, s.r.o.</strong><br />
          náměstí T. G. Masaryka 3048/10a, 690 02 Břeclav<br />
          IČO: 03434320
        </p>
        <p>
          E-mail: <a href="mailto:info@zfpestate.cz">info@zfpestate.cz</a>
        </p>
      </section>

      <section>
        <h2>Rozsah zpracovávaných údajů</h2>
        <p>V rámci naší činnosti můžeme zpracovávat následující kategorie osobních údajů:</p>
        <ul>
          <li>Identifikační a kontaktní údaje (jméno, příjmení, e-mail, telefon)</li>
          <li>Údaje o projektu a investičních záměrech</li>
          <li>Obsah vaší komunikace s námi</li>
          <li>Technické údaje (IP adresa, cookies, informace o zařízení)</li>
        </ul>
      </section>

      <section>
        <h2>Účely zpracování</h2>
        <p>Vaše osobní údaje zpracováváme pro následující účely:</p>
        <ul>
          <li>Vyřízení poptávek a vzájemná komunikace</li>
          <li>Posouzení investičních projektů</li>
          <li>Plnění smluvních závazků</li>
          <li>Plnění zákonných povinností</li>
          <li>Ochrana našich oprávněných zájmů</li>
          <li>Marketing – pouze na základě vašeho souhlasu</li>
        </ul>
      </section>

      <section>
        <h2>Právní základy zpracování</h2>
        <p>Osobní údaje zpracováváme na základě těchto právních titulů dle čl. 6 GDPR:</p>
        <ul>
          <li>Plnění smlouvy nebo jednání o jejím uzavření</li>
          <li>Splnění právní povinnosti</li>
          <li>Oprávněný zájem správce</li>
          <li>Váš výslovný souhlas</li>
        </ul>
      </section>

      <section>
        <h2>Automatizované rozhodování</h2>
        <p>
          Neprovádíme automatizované rozhodování ani profilování ve smyslu čl. 22 GDPR, 
          které by mělo právní účinky nebo vás obdobně významně ovlivňovalo.
        </p>
      </section>

      <section>
        <h2>Doba uchování</h2>
        <p>
          Osobní údaje uchováváme pouze po dobu nezbytně nutnou k naplnění účelu zpracování. 
          Konkrétně se jedná o dobu trvání smluvního vztahu, dobu stanovenou právními předpisy 
          nebo do odvolání vašeho souhlasu.
        </p>
      </section>

      <section>
        <h2>Příjemci osobních údajů</h2>
        <p>Vaše údaje mohou být sdíleny s následujícími kategoriemi příjemců:</p>
        <ul>
          <li>Poskytovatelé IT služeb a technické podpory</li>
          <li>Účetní a daňoví poradci</li>
          <li>Právní poradci a advokáti</li>
          <li>Smluvní partneři nezbytní pro poskytování našich služeb</li>
        </ul>
      </section>

      <section>
        <h2>Zabezpečení údajů</h2>
        <p>
          Přijímáme přiměřená technická a organizační opatření k ochraně vašich osobních údajů 
          před neoprávněným přístupem, změnou, zveřejněním nebo zničením.
        </p>
      </section>

      <section>
        <h2>Vaše práva</h2>
        <p>V souvislosti se zpracováním osobních údajů máte následující práva:</p>
        <ul>
          <li>Právo na přístup k osobním údajům</li>
          <li>Právo na opravu nepřesných údajů</li>
          <li>Právo na výmaz („právo být zapomenut")</li>
          <li>Právo na omezení zpracování</li>
          <li>Právo na přenositelnost údajů</li>
          <li>Právo vznést námitku proti zpracování</li>
          <li>Právo podat stížnost u Úřadu pro ochranu osobních údajů (ÚOOÚ)</li>
        </ul>
      </section>

      <section>
        <h2>Kontakt pro uplatnění práv</h2>
        <p>
          Pro uplatnění kteréhokoliv z výše uvedených práv nás kontaktujte na adrese: {" "}
          <a href="mailto:info@zfpestate.cz">info@zfpestate.cz</a>
        </p>
      </section>
    </LegalPageLayout>
  );
};

export default GDPR;
