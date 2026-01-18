import { motion } from "framer-motion";
import { useT } from "@/i18n/useT";

const cz = {
  title: "O společnosti",
  p1: "ZFP Estate je developerská společnost, která vytváří bydlení s důrazem na architekturu, funkčnost a kontext. Vyhledáváme místa s potenciálem a přistupujeme k nim promyšleně, bez tlaku na objem nebo rychlost.",
  p2: "Zajímá nás, aby to, co vznikne, dávalo smysl lidem, kteří v tom budou žít.",
  claim: "Stavíme s rozvahou."
};

export const AboutSection = () => {
  const t = useT("home-about", cz);

  return (
    <section className="section-padding pb-8 md:pb-12 bg-white">
      <div className="container-luxury">
        <div className="max-w-3xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, ease: [0.4, 0, 0.2, 1] }}
          >
            <h2 className="text-charcoal mb-10">{t("title")}</h2>

            <div className="space-y-6">
              <p className="text-lg text-muted-foreground font-body font-light leading-relaxed">
                {t("p1")}
              </p>
              <p className="text-lg text-muted-foreground font-body font-light leading-relaxed">
                {t("p2")}
              </p>
            </div>

            <motion.p
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.3, duration: 0.8 }}
              className="mt-12 text-2xl md:text-3xl font-editorial italic text-stone"
            >
              {t("claim")}
            </motion.p>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
