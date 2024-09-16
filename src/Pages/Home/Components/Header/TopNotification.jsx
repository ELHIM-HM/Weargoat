import React, { useState, useEffect } from "react";
import { useTranslation } from "react-i18next";
import { Link } from "react-router-dom";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faEnvelope } from "@fortawesome/free-solid-svg-icons";

const TopNotification = () => {
  const { t, i18n } = useTranslation();
  const [showPromo, setShowPromo] = useState(false);

  useEffect(() => {
    const promoInterval = setInterval(() => {
      setShowPromo(true); // Show promo text
    }, 2000); // Show normal text for 2 seconds

    const normalInterval = setInterval(() => {
      setShowPromo(false); // Show normal text
    }, 6000); // Total interval is 8 seconds (6 seconds promo + 2 seconds normal)

    return () => {
      clearInterval(promoInterval);
      clearInterval(normalInterval);
    };
  }, []);

  const changeLanguage = (lang) => {
    i18n.changeLanguage(lang);
    document.body.setAttribute("dir", lang === "ar" ? "rtl" : "ltr");
  };

  return (
    <header
      id="topNotification"
      className="mx-1 sm:mx-5 py-2 md:py-0 flex items-center justify-between px-2"
      aria-label={t("topNotification.support")}
    >
      <Link
        to="#"
        className="flex cursor-pointer flex-row items-center gap-2"
        aria-label={t("topNotification.support")}
        title={t("topNotification.support")}
        onClick={() => {
          document
            .getElementById("footer")
            .scrollIntoView({ behavior: "smooth" });
        }}
      >
        <FontAwesomeIcon icon={faEnvelope} size="md" aria-hidden="true" />
        <p className="hidden sm:block">{t("topNotification.support")}</p>
      </Link>

      {/* Animating Text Section */}
      <div
        className={`w-max transition-all duration-300  ${
          showPromo ? `text-red-500 font-semibold animate-zoomInOut ${i18n.language === 'fr' ? 'text-[11px] sm:text-base' : 'text-[12px] sm:text-base'}` : "text-black"
        }`}
        aria-label={
          showPromo
            ? t("topNotification.saleText")
            : t("topNotification.premiumQuality")
        }
      >
        {showPromo
          ? t("topNotification.saleText")
          : t("topNotification.premiumQuality")}
      </div>

      <div>
        <label htmlFor="language-selector" className="sr-only">
          {t("topNotification.selectLanguage")}
        </label>
        <span id="lang" className="sm:hidden">
          {t("topNotification.language")}
        </span>
        <select
          name="languages"
          id="language-selector"
          onChange={(e) => changeLanguage(e.target.value)}
          value={i18n.language ? i18n.language : "ar"}
          className="w-[20px] sm:w-auto py-1 pr-0 bg-transparent cursor-pointer"
          aria-label={t("topNotification.selectLanguage")}
        >
          <option value="ar">العربية</option>
          <option value="en">English</option>
          <option value="fr">French</option>
        </select>
      </div>
    </header>
  );
};

export default TopNotification;
