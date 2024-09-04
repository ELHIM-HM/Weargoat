import React from "react";
import { Helmet } from "react-helmet";
import { useTranslation } from "react-i18next";

import TopNotification from "../Home/Components/Header/TopNotification";
import HeaderNav from "../Home/Components/Header/HeaderNav";
import Footer from "../Home/Components/Footer/Footer";
import AboutUsPage from "./Components/AboutUsPage";

const AboutUs = () => {
  const { t } = useTranslation();

  return (
    <>
      <Helmet>
        <title>{t("aboutPage.title")}</title>
        {/* <link rel="icon" href="/assets/brand.png" type="image/png" /> */}

        <meta name="description" content={t("aboutPage.description")} />

        <meta name="keywords" content={t("aboutPage.keywords")} />

        <link rel="canonical" href="https://www.weargoat.store/aboutUs" />

        <meta name="robots" content="index, follow" />

        {/* Open Graph / Meta */}
        <meta property="og:title" content={t("aboutPage.ogTitle")} />
        <meta
          property="og:description"
          content={t("aboutPage.ogDescription")}
        />
        <meta property="og:url" content="https://www.weargoat.store/aboutUs" />
        <meta property="og:type" content="website" />
        {/* <meta
          property="og:image"
          content="https://www.weargoat.store/assets/metaImage.png"
        /> */}
        <meta
          property="fb:app_id"
          content="YOUR_FACEBOOK_APP_ID" // Replace with your actual Facebook App ID
        />

        {/* Structured Data for a Clothing Store */}
            {/* "logo": "https://www.weargoat.store/assets/brand.png", */}
        <script type="application/ld+json">
          {`
          {
            "@context": "https://schema.org",
            "@type": "ClothingStore",
            "name": "WearGoat",
            "url": "https://www.weargoat.store/aboutUs",
            "sameAs": [
              "https://www.facebook.com/weargoat",
              "https://www.instagram.com/weargoat_official",
              "https://www.tiktok.com/@weargoat"
            ],
            "description": "${t("aboutPage.description")}"
          }
        `}
        </script>
      </Helmet>
      <TopNotification />
      <HeaderNav />
      <AboutUsPage />
      <Footer />
    </>
  );
};

export default AboutUs;
