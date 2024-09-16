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
        <link
          rel="icon"
          href="https://res.cloudinary.com/dtiidnqcq/image/upload/v1726499999/logo_howwej.ico"
          type="image/x-icon"
        />
        <link
          rel="icon"
          href="https://res.cloudinary.com/dtiidnqcq/image/upload/v1726489251/logo_af6qy0.png"
          type="image/png"
        />
        <link
          rel="icon"
          href="https://res.cloudinary.com/dtiidnqcq/image/upload/v1725539125/WhatsApp_Image_2024-09-05_at_13.24.49_547a686b_hofrgj.avif"
          type="image/avif"
        />

        <meta name="description" content={t("aboutPage.description")} />

        <meta name="keywords" content={t("aboutPage.keywords")} />

        <link rel="canonical" href="https://www.weargoat.store/aboutUs" />

        {/* Open Graph / Meta */}
        <meta property="og:title" content={t("aboutPage.ogTitle")} />
        <meta
          property="og:description"
          content={t("aboutPage.ogDescription")}
        />
        <meta property="og:url" content="https://www.weargoat.store/aboutUs" />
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
            url: "https://www.weargoat.store/",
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
      <Footer />
    </>
  );
};

export default AboutUs;
