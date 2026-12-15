import { useTranslation } from "react-i18next";
import { motion } from "framer-motion";
import { services, BOOKING_URL } from "../constants/content";

const cardVariants = {
  hidden: { opacity: 0, y: 40 },
  visible: (i) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, delay: i * 0.1 },
  }),
};

export default function Services() {
  const { t, i18n } = useTranslation();
  const isAr = i18n.language === "ar";

  return (
    <section id="services" className="py-24 px-6 bg-neutral-950">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="inline-block px-4 py-1.5 border border-gold-500/30 rounded-full text-gold-400 text-xs uppercase tracking-[0.3em] mb-4">
            {t("services.badge")}
          </span>
          <h2 className="font-heading text-4xl md:text-5xl font-bold text-white mb-4">
            {t("services.title")}
          </h2>
          <p className="text-neutral-400 max-w-xl mx-auto">
            {t("services.subtitle")}
          </p>
        </motion.div>

        {/* Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((s, i) => {
            const Icon = s.icon;
            return (
              <motion.div
                key={i}
                custom={i}
                variants={cardVariants}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                className="group relative bg-neutral-900/50 border border-neutral-800 rounded-xl p-6 hover:border-gold-500/40 transition-all duration-300 hover:bg-neutral-900"
              >
                {/* Icon */}
                <div className="w-12 h-12 rounded-lg bg-gold-500/10 flex items-center justify-center mb-4 group-hover:bg-gold-500/20 transition-colors">
                  <Icon className="w-6 h-6 text-gold-400" />
                </div>

                {/* Content */}
                <h3 className="text-white font-semibold text-lg mb-1">
                  {isAr ? s.nameAr : s.nameEn}
                </h3>
                <p className="text-neutral-400 text-sm mb-4">
                  {isAr ? s.descAr : s.descEn}
                </p>

                {/* Price */}
                <div className="pt-4 border-t border-neutral-800 flex items-center justify-between gap-3">
                  <span className="text-gold-400 font-heading text-2xl font-bold">
                    {isAr ? s.priceAr : s.price}
                  </span>
                  <a
                    href={BOOKING_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-4 py-2 border border-gold-500/60 text-gold-400 hover:bg-gold-500 hover:text-neutral-950 text-xs font-semibold uppercase tracking-widest rounded-md transition-colors"
                  >
                    {t("services.bookThis")}
                  </a>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
