import React, { useState, useEffect } from "react";
import { useTranslation } from "react-i18next";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faEnvelope } from "@fortawesome/free-solid-svg-icons";
import useScrollToSection from "../../../../Hooks/useScrollToSection";

const TopNotification = () => {
  const { t, i18n } = useTranslation();
  const [showPromo, setShowPromo] = useState(false);
  const [isIphone, setIsIphone] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();
  const { scrollToSection } = useScrollToSection();

  useEffect(() => {
    // Check if the device is an iPhone
    const isIphoneDevice =
      /iPhone|iPod/.test(navigator.userAgent) && !window.MSStream;
    setIsIphone(isIphoneDevice);

    const promoInterval = setInterval(() => {
      setShowPromo(true); // Show promo text
    }, 3000); // Show normal text for 2 seconds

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

    // Extract the current path without the language part
    const pathWithoutLanguage = location.pathname.split("/").slice(2).join("/");

    // Update the URL with the selected language
    navigate(`/${lang}/${pathWithoutLanguage || "home"}`);
  };

  const pathWithoutLanguage = location.pathname.split("/").slice(2).join("/");

  const duration = pathWithoutLanguage === "home" ? 0 : 800;

  return (
    <header
      id="topNotification"
      className=" text-white  bg-black"
      aria-label={t("topNotification.support")}
    >
      <div className="mx-1 sm:mx-5 py-2 md:py-0 flex items-center justify-between px-2">
        <button
          className="flex cursor-pointer flex-row items-center gap-2"
          aria-label={t("topNotification.support")}
          title={t("topNotification.support")}
          onClick={() =>
            scrollToSection(pathWithoutLanguage, "footer", duration, 0)
          }
        >
          <FontAwesomeIcon icon={faEnvelope} size="lg" aria-hidden="true" />
          <p className="hidden sm:block">{t("topNotification.support")}</p>
        </button>

        {/* Animating Text Section */}
        <div
          className={`w-fit transition-all text-white duration-300`}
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
          {!isIphone && (
            <span id="lang" className="sm:hidden">
              {t("topNotification.language")}
            </span>
          )}
          <select
            name="languages"
            id="language-selector"
            onChange={(e) => changeLanguage(e.target.value)}
            value={i18n.language ? i18n.language : "en"}
            className="w-[20px] sm:w-auto py-1 pr-0 bg-transparent cursor-pointer border-none outline-none"
            aria-label={t("topNotification.selectLanguage")}
          >
            <option value="ar" className="text-black">
              العربية
            </option>
            <option value="en" className="text-black">
              English
            </option>
            <option value="fr" className="text-black">
              French
            </option>
          </select>
        </div>
      </div>
    </header>
  );
};

export default TopNotification;
