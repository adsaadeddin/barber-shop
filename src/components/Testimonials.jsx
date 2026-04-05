import { useTranslation } from "react-i18next";
import { motion } from "framer-motion";
import { Star, Quote } from "lucide-react";
import { testimonials } from "../constants/content";

export default function Testimonials() {
  const { t, i18n } = useTranslation();
  const isAr = i18n.language === "ar";

  return (
    <section id="testimonials" className="py-24 px-6 bg-neutral-900/30">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="inline-block px-4 py-1.5 border border-gold-500/30 rounded-full text-gold-400 text-xs uppercase tracking-[0.3em] mb-4">
            {t("testimonials.badge")}
          </span>
          <h2 className="font-heading text-4xl md:text-5xl font-bold text-white mb-4">
            {t("testimonials.title")}
          </h2>
          <p className="text-neutral-400 max-w-xl mx-auto">
            {t("testimonials.subtitle")}
          </p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-6">
          {testimonials.map((review, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.15 }}
              className="relative bg-neutral-900/50 border border-neutral-800 rounded-xl p-6 hover:border-gold-500/30 transition-colors"
            >
              {/* Quote icon */}
              <Quote className="w-8 h-8 text-gold-500/20 mb-4" />

              {/* Stars */}
              <div className="flex gap-1 mb-4">
                {Array.from({ length: review.rating }).map((_, j) => (
                  <Star
                    key={j}
                    className="w-4 h-4 fill-gold-400 text-gold-400"
                  />
                ))}
              </div>

              {/* Review text */}
              <p className="text-neutral-300 leading-relaxed mb-6">
                {isAr ? review.textAr : review.textEn}
              </p>

              {/* Author */}
              <div className="flex items-center gap-3 pt-4 border-t border-neutral-800">
                <div className="w-10 h-10 rounded-full bg-gold-500/20 flex items-center justify-center text-gold-400 font-semibold text-sm">
                  {(isAr ? review.nameAr : review.nameEn).charAt(0)}
                </div>
                <div>
                  <div className="text-white font-medium text-sm">
                    {isAr ? review.nameAr : review.nameEn}
                  </div>
                  <div className="text-neutral-500 text-xs">
                    {isAr ? review.roleAr : review.roleEn}
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
