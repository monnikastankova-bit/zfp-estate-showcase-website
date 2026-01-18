import { LegalPageLayout } from "@/components/LegalPageLayout";

const Podminky = () => {
  return (
    <LegalPageLayout 
      title="Podmínky používání webových stránek"
      metaInfo={{
        showContact: true
      }}
    >
      <section>
        <h2>Informativní charakter</h2>
        <p>
          Veškerý obsah na těchto webových stránkách má pouze informativní charakter 
          a nepředstavuje závaznou nabídku k uzavření smlouvy.
        </p>
        <p>
          Zobrazené ceny, parametry projektů a další údaje jsou orientační a mohou se lišit 
          od aktuálního stavu. Pro závazné informace o projektech a službách nás prosím 
          kontaktujte prostřednictvím kontaktního formuláře nebo e-mailu.
        </p>
      </section>

      <section>
        <h2>Odpovědnost</h2>
        <p>
          ZFP ESTATE, s.r.o. nenese odpovědnost za případné škody způsobené 
          použitím informací z těchto stránek.
        </p>
        <p>
          Společnost rovněž nenese odpovědnost za obsah externích stránek, 
          na které mohou vést odkazy z našeho webu. Usilujeme o aktuálnost 
          a správnost všech informací, nicméně nemůžeme zaručit jejich úplnost a bezchybnost.
        </p>
      </section>

      <section>
        <h2>Autorská práva</h2>
        <p>
          Veškerý obsah těchto stránek je chráněn autorským právem a dalšími právy 
          duševního vlastnictví. To zahrnuje zejména:
        </p>
        <ul>
          <li>Texty a popisy projektů</li>
          <li>Fotografie a vizualizace</li>
          <li>Grafické prvky a loga</li>
          <li>Designové řešení webu</li>
        </ul>
        <p>
          Jakékoliv kopírování, šíření, úpravy nebo jiné použití obsahu bez 
          předchozího písemného souhlasu ZFP ESTATE, s.r.o. je zakázáno.
        </p>
      </section>

      <section>
        <h2>Dostupnost webu</h2>
        <p>
          Vyhrazujeme si právo kdykoliv změnit nebo aktualizovat obsah těchto stránek 
          bez předchozího upozornění. Stejně tak si vyhrazujeme právo omezit 
          nebo přerušit provoz webu z technických či jiných důvodů.
        </p>
        <p>
          ZFP ESTATE, s.r.o. nenese odpovědnost za případnou nedostupnost webu 
          nebo ztrátu dat způsobenou technickými problémy.
        </p>
      </section>

      <section>
        <h2>Závěrečná ustanovení</h2>
        <p>
          Tyto podmínky se řídí právním řádem České republiky. 
          Případné spory budou řešeny příslušnými soudy České republiky.
        </p>
        <p>
          V případě dotazů nás kontaktujte na: {" "}
          <a href="mailto:info@zfpestate.cz">info@zfpestate.cz</a>
        </p>
      </section>

      <section>
        <h2>Kontaktní údaje</h2>
        <p>
          <strong>ZFP ESTATE, s.r.o.</strong><br />
          náměstí T. G. Masaryka 3048/10a, 690 02 Břeclav<br />
          IČO: 03434320
        </p>
      </section>
    </LegalPageLayout>
  );
};

export default Podminky;
