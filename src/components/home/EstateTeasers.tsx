import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { useT } from "@/i18n/useT";
import { useLang } from "@/i18n/LanguageContext";

const cz = {
  originDesc: "Exkluzivní přístup k připravovaným projektům a investičním příležitostem. Pro partnery a investory, kteří chtějí být u zrodu výjimečných projektů.",
  originCta: "Požádat o přístup",
  eliteDesc: "Prémiová úroveň spolupráce pro klíčové partnery a strategické investory. Individuální přístup a exkluzivní podmínky.",
  eliteCta: "Požádat o přístup"
};

export const EstateTeasers = () => {
  const t = useT("home-estate", cz);
  const { lang } = useLang();

  return (
    <section className="section-padding bg-white">
      <div className="container-luxury">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24">
          {/* Estate Origin */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8 }}
          >
            <h3 className="text-charcoal mb-6 text-xs lg:text-sm">Estate Origin</h3>
            <p className="text-muted-foreground font-body leading-relaxed mb-8">
              {t("originDesc")}
            </p>
            <Button variant="minimal" asChild>
              <Link to={`/${lang}/estate-origin`}>{t("originCta")}</Link>
            </Button>
          </motion.div>

          {/* Estate Elite */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, delay: 0.1 }}
          >
            <h3 className="text-charcoal mb-6 text-xs lg:text-sm">Estate Elite</h3>
            <p className="text-muted-foreground font-body leading-relaxed mb-8">
              {t("eliteDesc")}
            </p>
            <Button variant="minimal" asChild>
              <Link to={`/${lang}/estate-elite`}>{t("eliteCta")}</Link>
            </Button>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
