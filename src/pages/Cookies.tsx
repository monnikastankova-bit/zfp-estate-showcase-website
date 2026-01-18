import { LegalPageLayout } from "@/components/LegalPageLayout";

const Cookies = () => {
  return (
    <LegalPageLayout 
      title="Zásady používání cookies"
      metaInfo={{
        showContact: true
      }}
    >
      <section>
        <h2>Co jsou cookies</h2>
        <p>
          Cookies jsou malé textové soubory, které se ukládají do vašeho prohlížeče 
          při návštěvě webových stránek. Slouží k zajištění správné funkčnosti webu, 
          analýze návštěvnosti a personalizaci obsahu.
        </p>
        <p>
          Díky cookies si web může „pamatovat" vaše preference a poskytovat vám 
          lepší uživatelský zážitek při opakovaných návštěvách.
        </p>
      </section>

      <section>
        <h2>Typy cookies</h2>
        
        <h3>Nezbytné cookies</h3>
        <p>
          Tyto cookies jsou nutné pro základní funkce webu, jako je přihlášení, 
          navigace a zabezpečení. Bez nich by web nefungoval správně. 
          Tyto cookies nevyžadují váš souhlas.
        </p>

        <h3>Analytické cookies</h3>
        <p>
          Pomáhají nám pochopit, jak návštěvníci používají náš web. 
          Shromažďují informace anonymně a slouží ke zlepšování webu. 
          Tyto cookies používáme pouze s vaším souhlasem.
        </p>

        <h3>Marketingové cookies</h3>
        <p>
          Slouží k zobrazování relevantní reklamy a měření její účinnosti. 
          Mohou být sdíleny s reklamními partnery. 
          Tyto cookies používáme pouze s vaším souhlasem.
        </p>
      </section>

      <section>
        <h2>Souhlas s cookies</h2>
        <p>
          Analytické a marketingové cookies používáme pouze po vašem výslovném souhlasu. 
          Při první návštěvě webu budete požádáni o souhlas prostřednictvím cookie lišty.
        </p>
        <p>
          Svůj souhlas můžete kdykoliv odvolat nebo upravit v nastavení cookies.
        </p>
      </section>

      <section>
        <h2>Správa cookies</h2>
        <p>
          Cookie nastavení můžete kdykoliv změnit v cookie liště (pokud je implementována), 
          případně v nastavení vašeho prohlížeče. Většina prohlížečů umožňuje:
        </p>
        <ul>
          <li>Zobrazit uložené cookies</li>
          <li>Smazat vybrané nebo všechny cookies</li>
          <li>Blokovat cookies třetích stran</li>
          <li>Blokovat všechny cookies</li>
          <li>Nastavit upozornění před uložením cookie</li>
        </ul>
        <p>
          Upozorňujeme, že zablokování některých cookies může ovlivnit funkčnost webu 
          nebo omezit některé jeho funkce.
        </p>
      </section>

      <section>
        <h2>Kontakt</h2>
        <p>
          Máte-li dotazy ohledně používání cookies na našem webu, kontaktujte nás na: {" "}
          <a href="mailto:info@zfpestate.cz">info@zfpestate.cz</a>
        </p>
      </section>
    </LegalPageLayout>
  );
};

export default Cookies;
