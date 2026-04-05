import { useState, useEffect } from "react";
import { useTranslation } from "react-i18next";
import { Menu, X, Scissors } from "lucide-react";
import { PopupButton } from "react-calendly";
import { CALENDLY_URL } from "../constants/content";

const navLinks = ["services", "about", "portfolio", "testimonials", "contact"];

export default function Navbar() {
  const { t, i18n } = useTranslation();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const isAr = i18n.language === "ar";

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const toggleLang = () => {
    const next = isAr ? "en" : "ar";
    i18n.changeLanguage(next);
    document.documentElement.lang = next;
    document.documentElement.dir = next === "ar" ? "rtl" : "ltr";
  };

  return (
    <nav
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-neutral-950/90 backdrop-blur-md shadow-lg shadow-black/20"
          : "bg-transparent"
      }`}
    >
      <div className="max-w-7xl mx-auto flex items-center justify-between px-6 py-4">
        {/* Logo */}
        <a href="#" className="flex items-center gap-2 group">
          <Scissors className="w-7 h-7 text-gold-400 group-hover:rotate-45 transition-transform duration-300" />
          <span className="font-heading text-xl font-bold tracking-wide text-white">
            THE ROYAL <span className="text-gold-400">CUT</span>
          </span>
        </a>

        {/* Desktop Links */}
        <div className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <a
              key={link}
              href={`#${link}`}
              className="text-sm font-medium text-neutral-300 hover:text-gold-400 transition-colors uppercase tracking-widest"
            >
              {t(`nav.${link}`)}
            </a>
          ))}
        </div>

        {/* Right side */}
        <div className="hidden md:flex items-center gap-4">
          <button
            onClick={toggleLang}
            className="px-3 py-1.5 border border-neutral-700 rounded-md text-sm text-neutral-300 hover:border-gold-500 hover:text-gold-400 transition-colors"
          >
            {isAr ? "EN" : "عربي"}
          </button>
          <PopupButton
            url={CALENDLY_URL}
            rootElement={document.getElementById("root")}
            text={t("nav.book")}
            className="px-5 py-2.5 bg-gold-500 hover:bg-gold-600 text-neutral-950 font-semibold text-sm rounded-md transition-colors cursor-pointer"
          />
        </div>

        {/* Mobile toggle */}
        <button
          onClick={() => setOpen(!open)}
          className="md:hidden text-neutral-300 hover:text-gold-400 transition-colors"
        >
          {open ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Mobile menu */}
      {open && (
        <div className="md:hidden bg-neutral-950/95 backdrop-blur-md border-t border-neutral-800 px-6 pb-6 pt-2">
          {navLinks.map((link) => (
            <a
              key={link}
              href={`#${link}`}
              onClick={() => setOpen(false)}
              className="block py-3 text-sm font-medium text-neutral-300 hover:text-gold-400 uppercase tracking-widest border-b border-neutral-800/50"
            >
              {t(`nav.${link}`)}
            </a>
          ))}
          <div className="flex items-center gap-3 mt-4">
            <button
              onClick={toggleLang}
              className="px-3 py-2 border border-neutral-700 rounded-md text-sm text-neutral-300 hover:border-gold-500 hover:text-gold-400 transition-colors"
            >
              {isAr ? "EN" : "عربي"}
            </button>
            <PopupButton
              url={CALENDLY_URL}
              rootElement={document.getElementById("root")}
              text={t("nav.book")}
              className="flex-1 px-5 py-2.5 bg-gold-500 hover:bg-gold-600 text-neutral-950 font-semibold text-sm rounded-md transition-colors text-center cursor-pointer"
            />
          </div>
        </div>
      )}
    </nav>
  );
}
