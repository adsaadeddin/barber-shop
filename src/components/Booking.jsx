import { useTranslation } from "react-i18next";
import { motion } from "framer-motion";
import { ExternalLink } from "lucide-react";
import { BOOKING_URL } from "../constants/content";

export default function Booking() {
  const { t } = useTranslation();

  return (
    <section id="booking" className="py-24 px-6 bg-neutral-900/40">
      <div className="max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-10"
        >
          <span className="inline-block px-4 py-1.5 border border-gold-500/30 rounded-full text-gold-400 text-xs uppercase tracking-[0.3em] mb-4">
            {t("booking.badge")}
          </span>
          <h2 className="font-heading text-4xl md:text-5xl font-bold text-white mb-4">
            {t("booking.title")}
          </h2>
          <p className="text-neutral-400 max-w-xl mx-auto">
            {t("booking.subtitle")}
          </p>
        </motion.div>

        {/* Square booking embedded */}
        <div className="rounded-xl overflow-hidden border border-neutral-800 bg-white">
          <iframe
            src={BOOKING_URL}
            title="Book an appointment"
            loading="lazy"
            className="w-full h-[750px] md:h-[850px] block"
          />
        </div>

        <div className="text-center mt-6">
          <a
            href={BOOKING_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-sm text-neutral-400 hover:text-gold-400 transition-colors"
          >
            {t("booking.openNew")}
            <ExternalLink className="w-4 h-4" />
          </a>
        </div>
      </div>
    </section>
  );
}
