import React from "react";
import { Helmet } from "react-helmet";
import { useTranslation } from "react-i18next";
import TopNotification from "../Home/Components/Header/TopNotification";
import HeaderNav from "../Home/Components/Header/HeaderNav";
import CollectionsShow from "./Components/CollectionsShow";
import Footer from "../Home/Components/Footer/Footer";

const Collections = () => {
  const { t } = useTranslation();

  return (
    <>
      <Helmet>
        <title>{t("collectionsPage.title")}</title>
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

        <meta name="description" content={t("collectionsPage.description")} />
        <meta name="keywords" content={t("collectionsPage.keywords")} />
        <link rel="canonical" href="https://www.weargoat.store/collections" />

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
          content="https://www.weargoat.store/collections"
        />
        <meta property="og:type" content="website" />
      </Helmet>
      <TopNotification />
      <HeaderNav />
      <CollectionsShow />
      <Footer />
    </>
  );
};

export default Collections;
