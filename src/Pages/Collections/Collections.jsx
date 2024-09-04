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
        <link rel="icon" href="/assets/brand.png" type="image/png" />

        <meta name="description" content={t("collectionsPage.description")} />
        <link rel="canonical" href="https://www.weargoat.store/collections" />

        <meta name="robots" content="index, follow" />

        <meta property="og:title" content={t("collectionsPage.ogTitle")} />
        <meta
          property="og:description"
          content={t("collectionsPage.ogDescription")}
        />
        <meta
          property="og:image"
          content="https://www.weargoat.store/assets/metaImage.png"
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
