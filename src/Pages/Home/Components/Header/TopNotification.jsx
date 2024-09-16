import React, { useEffect } from "react";
import { useTranslation } from "react-i18next";
import { Link } from "react-router-dom";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faEnvelope } from "@fortawesome/free-solid-svg-icons";

const TopNotification = () => {
  const { t, i18n } = useTranslation(); // Hook to get translation

  const changeLanguage = (lang) => {
    i18n.changeLanguage(lang); // Change language dynamically
    document.body.setAttribute("dir", lang === "ar" ? "rtl" : "ltr");
  };

  const scrollToFooter = () => {
    const footerElement = document.getElementById("footer");
    if (footerElement) {
      footerElement.scrollIntoView({ behavior: "smooth" });
    }
  };

  // Detect if the device is iPhone
  let isIphone = /iPhone/i.test(navigator.userAgent);
  useEffect(() => {
    if (isIphone) {
      const langElement = document.getElementById("lang");
      if (langElement) {
        langElement.style.display = "none"; // Hide the element on iPhone
      }
    }
  }, [isIphone]);

  return (
    <header
      id="topNotification"
      className="mx-5 py-2 md:py-0 flex items-center justify-between px-2"
      aria-label={t("topNotification.support")}
    >
      <Link
        to="#"
        className="flex cursor-pointer flex-row items-center gap-2"
        aria-label={t("topNotification.support")}
        title={t("topNotification.support")}
        onClick={scrollToFooter}
      >
        <FontAwesomeIcon icon={faEnvelope} size="md" aria-hidden="true" />
        <p className="hidden sm:block">{t("topNotification.support")}</p>
      </Link>
      <div className="w-max" aria-label={t("topNotification.premiumQuality")}>
        {t("topNotification.premiumQuality")}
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
