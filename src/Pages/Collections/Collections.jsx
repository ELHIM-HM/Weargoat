import React from "react";
import { Helmet } from "react-helmet";
import { useTranslation } from "react-i18next";
import TopNotification from "../Home/Components/Header/TopNotification";
import HeaderNav from "../Home/Components/Header/HeaderNav";
import CollectionsShow from "./Components/CollectionsShow";
import Footer from "../Home/Components/Footer/Footer";
import { useLocation } from "react-router-dom";
import { Element } from "react-scroll";

const Collections = () => {
  const { t , i18n } = useTranslation();
  const location = useLocation()

  const currentLang = i18n.language; // Get the current language
  const baseUrl = "https://www.weargoat.store";
  const currentPath = location?.pathname; // Get the current path
  const fullUrl = `${baseUrl}/${currentLang}${currentPath}`;

  console.log('location : ',location?.pathname)

  return (
    <>
      <Helmet>
        <title>{t("collectionsPage.title")}</title>
        <link rel="apple-touch-icon" sizes="180x180" href="/apple-touch-icon.png" />
    <link rel="icon" type="image/png" sizes="32x32" href="/favicon-32x32.png" />
    <link rel="icon" type="image/png" sizes="16x16" href="/favicon-16x16.png" />
    <link rel="manifest" href="/site.webmanifest" />
    <link rel="mask-icon" href="/safari-pinned-tab.svg" color="#5bbad5" />
    <meta name="robots" content="index, follow" />
    <meta name="msapplication-TileColor" content="#da532c" />
    <meta name="theme-color" content="#ffffff" />

        <meta name="description" content={t("collectionsPage.description")} />
        <meta name="keywords" content={t("collectionsPage.keywords")} />
        <link rel="canonical" href={fullUrl} />

        <meta property="og:title" content={t("collectionsPage.ogTitle")} />
        <meta
          property="og:description"
          content={t("collectionsPage.ogDescription")}
        />
        <meta
          property="og:image"
          content="https://res.cloudinary.com/dtiidnqcq/image/upload/v1725538783/WhatsApp_Image_2024-09-05_at_13.18.40_98680534_tc9aod.avif"
        />

        <meta
          property="og:url"
          content={fullUrl}
        />
        <meta property="og:type" content="website" />
      </Helmet>
      <TopNotification />
      <HeaderNav />
      <CollectionsShow />
      <Element name="footer">
        <Footer />
      </Element>
    </>
  );
};

export default Collections;
