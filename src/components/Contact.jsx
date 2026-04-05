import { useTranslation } from "react-i18next";
import { motion } from "framer-motion";
import { MapPin, Phone, Mail, Clock, Scissors } from "lucide-react";

export default function Contact() {
  const { t } = useTranslation();

  return (
    <section id="contact" className="py-24 px-6 bg-neutral-950">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="inline-block px-4 py-1.5 border border-gold-500/30 rounded-full text-gold-400 text-xs uppercase tracking-[0.3em] mb-4">
            {t("contact.badge")}
          </span>
          <h2 className="font-heading text-4xl md:text-5xl font-bold text-white mb-4">
            {t("contact.title")}
          </h2>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-8 mb-16">
          {/* Info */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="space-y-6"
          >
            <div className="flex items-start gap-4 p-5 bg-neutral-900/50 border border-neutral-800 rounded-xl">
              <MapPin className="w-5 h-5 text-gold-400 mt-0.5 shrink-0" />
              <div>
                <h4 className="text-white font-medium mb-1">
                  {t("contact.address")}
                </h4>
              </div>
            </div>
            <div className="flex items-start gap-4 p-5 bg-neutral-900/50 border border-neutral-800 rounded-xl">
              <Phone className="w-5 h-5 text-gold-400 mt-0.5 shrink-0" />
              <div>
                <h4 className="text-white font-medium">{t("contact.phone")}</h4>
              </div>
            </div>
            <div className="flex items-start gap-4 p-5 bg-neutral-900/50 border border-neutral-800 rounded-xl">
              <Mail className="w-5 h-5 text-gold-400 mt-0.5 shrink-0" />
              <div>
                <h4 className="text-white font-medium">{t("contact.email")}</h4>
              </div>
            </div>
            <div className="flex items-start gap-4 p-5 bg-neutral-900/50 border border-neutral-800 rounded-xl">
              <Clock className="w-5 h-5 text-gold-400 mt-0.5 shrink-0" />
              <div>
                <h4 className="text-white font-medium mb-2">
                  {t("contact.hours.title")}
                </h4>
                <p className="text-neutral-400 text-sm">
                  {t("contact.hours.weekdays")}
                </p>
                <p className="text-neutral-400 text-sm">
                  {t("contact.hours.saturday")}
                </p>
                <p className="text-neutral-400 text-sm">
                  {t("contact.hours.sunday")}
                </p>
              </div>
            </div>
          </motion.div>

          {/* Map placeholder */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="rounded-xl overflow-hidden border border-neutral-800 min-h-[400px]"
          >
            <iframe
              title="Location"
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3153.0!2d-122.4!3d37.78!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMzfCsDQ2JzQ4LjAiTiAxMjLCsDI0JzAwLjAiVw!5e0!3m2!1sen!2sus!4v1"
              width="100%"
              height="100%"
              style={{ border: 0, minHeight: 400 }}
              allowFullScreen=""
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="grayscale opacity-70 hover:grayscale-0 hover:opacity-100 transition-all duration-500"
            />
          </motion.div>
        </div>

        {/* Footer */}
        <div className="border-t border-neutral-800 pt-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <Scissors className="w-5 h-5 text-gold-400" />
            <span className="font-heading text-sm font-semibold text-white">
              THE ROYAL <span className="text-gold-400">CUT</span>
            </span>
          </div>
          <p className="text-neutral-500 text-sm">{t("contact.copyright")}</p>
        </div>
      </div>
    </section>
  );
}
