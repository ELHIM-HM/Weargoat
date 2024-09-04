import React from "react";
import { Helmet } from "react-helmet";
import { useTranslation } from "react-i18next";
import TopNotification from "../Home/Components/Header/TopNotification";
import HeaderNav from "../Home/Components/Header/HeaderNav";
import BillShow from "./Components/BillShow";
import Footer from "../Home/Components/Footer/Footer";

const Bill = () => {
  const { t } = useTranslation("billPage");

  return (
    <>
      <Helmet>
        <title>{t("title")}</title>
        {/* <link rel="icon" href="/assets/brand.png" type="image/png" /> */}
        <meta name="description" content={t("description")} />
        <meta name="keywords" content={t("keywords")} />
        <link rel="canonical" href="https://www.weargoat.store/bill" />
        <meta name="robots" content="noindex, nofollow" />
        <meta property="og:title" content={t("ogTitle")} />
        <meta property="og:description" content={t("ogDescription")} />
        <meta property="og:url" content="https://www.weargoat.store/bill" />
        <meta property="og:type" content="page" />
        {/* <meta
          property="og:image"
          content="https://www.weargoat.store/assets/metaImage.png"
        /> */}
      </Helmet>

      <TopNotification />
      <HeaderNav />
      <BillShow />
      <Footer />
    </>
  );
};

export default Bill;
