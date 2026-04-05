import { useTranslation } from "react-i18next";
import { motion } from "framer-motion";
import {
  Scissors,
  TrendingUp,
  Brush,
  Palette,
  Sparkles,
  MessageCircle,
} from "lucide-react";
import { stats } from "../constants/content";

const skillIcons = [Scissors, TrendingUp, Brush, Palette, Sparkles, MessageCircle];
const skillKeys = ["classic", "modern", "beard", "color", "skincare", "consulting"];

export default function About() {
  const { t } = useTranslation();

  return (
    <section id="about" className="py-24 px-6 bg-neutral-900/30">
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
            {t("about.badge")}
          </span>
          <h2 className="font-heading text-4xl md:text-5xl font-bold text-white mb-4">
            {t("about.title")}
          </h2>
          <p className="text-neutral-400 max-w-xl mx-auto">
            {t("about.subtitle")}
          </p>
        </motion.div>

        {/* Stats */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-16"
        >
          {stats.map((s, i) => (
            <div
              key={i}
              className="text-center p-6 bg-neutral-900/50 border border-neutral-800 rounded-xl"
            >
              <div className="font-heading text-4xl font-bold text-gold-400 mb-1">
                {s.value}
              </div>
              <div className="text-neutral-400 text-sm uppercase tracking-wider">
                {t(`about.${s.keyEn}`)}
              </div>
            </div>
          ))}
        </motion.div>

        {/* Content */}
        <div className="grid md:grid-cols-2 gap-12 items-start">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <p className="text-neutral-300 leading-relaxed mb-6">
              {t("about.description1")}
            </p>
            <p className="text-neutral-400 leading-relaxed">
              {t("about.description2")}
            </p>
          </motion.div>

          {/* Skills */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h3 className="font-heading text-xl font-semibold text-white mb-6">
              {t("about.skills.title")}
            </h3>
            <div className="grid grid-cols-2 gap-4">
              {skillKeys.map((key, i) => {
                const Icon = skillIcons[i];
                return (
                  <div
                    key={key}
                    className="flex items-center gap-3 p-3 bg-neutral-900/50 border border-neutral-800 rounded-lg hover:border-gold-500/30 transition-colors"
                  >
                    <Icon className="w-5 h-5 text-gold-400 shrink-0" />
                    <span className="text-neutral-300 text-sm">
                      {t(`about.skills.${key}`)}
                    </span>
                  </div>
                );
              })}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
