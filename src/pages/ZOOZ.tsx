import { LegalPageLayout } from "@/components/LegalPageLayout";

const ZOOZ = () => {
  return (
    <LegalPageLayout 
      title="Zásady ochrany osobních údajů"
      subtitle="(zpracování osobních údajů dle GDPR a souvisejících předpisů)"
      metaInfo={{
        effectiveDate: "1. 1. 2026",
        showContact: true
      }}
    >
      <section>
        <h2>Kdo zpracovává vaše údaje</h2>
        <p>
          Vaše osobní údaje zpracovává společnost <strong>ZFP ESTATE, s.r.o.</strong> 
          se sídlem na adrese náměstí T. G. Masaryka 3048/10a, 690 02 Břeclav.
        </p>
        <p>
          Dbáme na jejich ochranu a zpracováváme je v souladu s platnou legislativou, 
          zejména s Nařízením Evropského parlamentu a Rady (EU) 2016/679 (GDPR).
        </p>
      </section>

      <section>
        <h2>Jaké údaje zpracováváme</h2>
        <p>Při komunikaci s námi můžeme zpracovávat:</p>
        <ul>
          <li>Vaše jméno a příjmení</li>
          <li>E-mailovou adresu a telefonní číslo</li>
          <li>Obsah vašich zpráv a dotazů</li>
          <li>Informace o vašem zájmu o naše projekty</li>
        </ul>
        <p>
          Při návštěvě webu můžeme také zpracovávat technické údaje jako IP adresu 
          a informace o vašem zařízení a prohlížeči.
        </p>
      </section>

      <section>
        <h2>Proč údaje zpracováváme</h2>
        <p>Vaše údaje potřebujeme především pro:</p>
        <ul>
          <li>Vyřízení vašich dotazů a poptávek</li>
          <li>Poskytování informací o našich projektech</li>
          <li>Případné uzavření a plnění smlouvy</li>
          <li>Plnění našich zákonných povinností</li>
        </ul>
        <p>
          Marketingová sdělení vám zasíláme pouze s vaším výslovným souhlasem, 
          který můžete kdykoliv odvolat.
        </p>
      </section>

      <section>
        <h2>Jak dlouho údaje uchováváme</h2>
        <p>
          Údaje uchováváme pouze po nezbytně nutnou dobu. Konkrétně to znamená:
        </p>
        <ul>
          <li>Po dobu trvání našeho obchodního vztahu</li>
          <li>Po dobu vyžadovanou právními předpisy</li>
          <li>Do odvolání vašeho souhlasu (u marketingu)</li>
        </ul>
        <p>
          Po uplynutí těchto lhůt jsou údaje bezpečně vymazány.
        </p>
      </section>

      <section>
        <h2>Vaše práva</h2>
        <p>
          Máte právo na přístup ke svým údajům, jejich opravu, výmaz, 
          omezení zpracování, přenositelnost a právo vznést námitku.
        </p>
        <p>
          Pokud se domníváte, že s vašimi údaji nezacházíme správně, 
          můžete podat stížnost u Úřadu pro ochranu osobních údajů (ÚOOÚ).
        </p>
      </section>

      <section>
        <h2>Zabezpečení údajů</h2>
        <p>
          Přijímáme přiměřená technická a organizační opatření, 
          abychom vaše údaje ochránili před neoprávněným přístupem, 
          změnou či zneužitím.
        </p>
      </section>

      <section>
        <h2>Kontakt</h2>
        <p>
          <strong>ZFP ESTATE, s.r.o.</strong><br />
          náměstí T. G. Masaryka 3048/10a<br />
          690 02 Břeclav
        </p>
        <p>
          E-mail: <a href="mailto:info@zfpestate.cz">info@zfpestate.cz</a><br />
          Datová schránka: nc9qzc4
        </p>
      </section>
    </LegalPageLayout>
  );
};

export default ZOOZ;
