import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { useT } from "@/i18n/useT";
import { useLang } from "@/i18n/LanguageContext";

const cz = {
  title: "Kontaktujte nás",
  lead: "Máte zájem o spolupráci nebo se chcete dozvědět více o našich projektech? Rádi vám odpovíme.",
  cta: "Kontakt"
};

export const ContactTeaser = () => {
  const t = useT("home-contact", cz);
  const { lang } = useLang();

  return (
    <section className="py-24 md:py-32 bg-white">
      <div className="container-luxury">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8 }}
          className="max-w-2xl mx-auto text-center"
        >
          <h2 className="text-charcoal mb-6">{t("title")}</h2>
          <p className="text-muted-foreground font-body text-lg mb-10">
            {t("lead")}
          </p>
          <Button variant="elegantOutline" size="lg" asChild>
            <Link to={`/${lang}/kontakt`}>{t("cta")}</Link>
          </Button>
        </motion.div>
      </div>
    </section>
  );
};
