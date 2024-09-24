import React from "react";
import { Helmet } from "react-helmet";
import { useTranslation } from "react-i18next";

import TopNotification from "../Home/Components/Header/TopNotification";
import HeaderNav from "../Home/Components/Header/HeaderNav";
import Footer from "../Home/Components/Footer/Footer";
import AboutUsPage from "./Components/AboutUsPage";
import {  useLocation } from "react-router-dom";
import { Element } from "react-scroll";

const AboutUs = () => {
  const { t ,i18n } = useTranslation();
  const location = useLocation()

  const currentLang = i18n.language; // Get the current language
  const baseUrl = "https://www.weargoat.store";
  const currentPath = location.pathname; // Get the current path
  const fullUrl = `${baseUrl}/${currentLang}${currentPath}`;

  return (
    <>
      <Helmet>
        <title>{t("aboutPage.title")}</title>
        <link
          rel="apple-touch-icon"
          sizes="180x180"
          href="/apple-touch-icon.png"
        />
        <link
          rel="icon"
          type="image/png"
          sizes="32x32"
          href="/favicon-32x32.png"
        />
        <link
          rel="icon"
          type="image/png"
          sizes="16x16"
          href="/favicon-16x16.png"
        />
        <link rel="manifest" href="/site.webmanifest" />
        <link rel="mask-icon" href="/safari-pinned-tab.svg" color="#5bbad5" />

        {/* meta tags */}
        <meta name="robots" content="index, follow" />
        <meta name="msapplication-TileColor" content="#da532c" />
        <meta name="theme-color" content="#ffffff" />

        <meta name="description" content={t("aboutPage.description")} />

        <meta name="keywords" content={t("aboutPage.keywords")} />

        <link rel="canonical" href={fullUrl} />

        {/* Open Graph / Meta */}
        <meta property="og:title" content={t("aboutPage.ogTitle")} />
        <meta
          property="og:description"
          content={t("aboutPage.ogDescription")}
        />
        <meta property="og:url" content={fullUrl} />
        <meta property="og:type" content="website" />
        <meta
          property="og:image"
          content="https://res.cloudinary.com/dtiidnqcq/image/upload/v1725538783/WhatsApp_Image_2024-09-05_at_13.18.40_98680534_tc9aod.avif"
        />

        <meta property="fb:app_id" content={import.meta.env.VITE_FACEBOOK_ID} />

        {/* Structured Data for a Clothing Store */}

        <script type="application/ld+json">
          {JSON.stringify({
            "@context": "https://schema.org",
            "@type": "ClothingStore",
            name: "WearGoat",
            url: baseUrl,
            logo: "https://res.cloudinary.com/dtiidnqcq/image/upload/v1725539125/WhatsApp_Image_2024-09-05_at_13.24.49_547a686b_hofrgj.avif",
            sameAs: [
              import.meta.env.VITE_FACEBOOK_LINK || "", // Fallback to an empty string if undefined
              import.meta.env.VITE_INSTAGRAM_LINK || "",
              import.meta.env.VITE_TIKTOK_LINK || "",
            ],
            description: t("aboutPage.description") || "", // Fallback to an empty string if undefined
          })}
        </script>
      </Helmet>
      <TopNotification />
      <HeaderNav />
      <AboutUsPage />
      <Element name="footer">
        <Footer />
      </Element>
    </>
  );
};

export default AboutUs;
