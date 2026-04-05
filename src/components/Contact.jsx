import { useTranslation } from "react-i18next";
import { motion } from "framer-motion";
import { MapPin, Phone, Mail, Clock } from "lucide-react";
import { LOGO_URL, SOCIAL } from "../constants/content";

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

          {/* Map — 1286 Jalna Blvd #7, London, ON */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="rounded-xl overflow-hidden border border-neutral-800 min-h-[400px]"
          >
            <iframe
              title="Location"
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2919.4!2d-81.2137!3d42.9487!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x882ef21a1c78ccc5%3A0x5e0f38f0a1b2c3d4!2s1286+Jalna+Blvd%2C+London%2C+ON+N6E+2R6!5e0!3m2!1sen!2sca!4v1"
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
          <div className="flex items-center gap-3">
            <img src={LOGO_URL} alt="Nour Cuts" className="h-8 w-auto" />
          </div>

          {/* Social icons */}
          <div className="flex items-center gap-4">
            <a
              href={SOCIAL.instagram}
              target="_blank"
              rel="noopener noreferrer"
              className="text-neutral-400 hover:text-gold-400 transition-colors"
              aria-label="Instagram"
            >
              <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z"/></svg>
            </a>
            <a
              href={SOCIAL.facebook}
              target="_blank"
              rel="noopener noreferrer"
              className="text-neutral-400 hover:text-gold-400 transition-colors"
              aria-label="Facebook"
            >
              <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/></svg>
            </a>
          </div>

          <p className="text-neutral-500 text-sm">{t("contact.copyright")}</p>
        </div>
      </div>
    </section>
  );
}
