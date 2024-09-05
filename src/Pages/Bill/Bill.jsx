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
        <title>{t("billPage.title")}</title>
        <link
          rel="icon"
          href="https://res.cloudinary.com/dtiidnqcq/image/upload/v1725539125/WhatsApp_Image_2024-09-05_at_13.24.49_547a686b_hofrgj.avif"
          type="image/avif"
        />
        <meta name="description" content={t("billPage.description")} />
        <meta name="keywords" content={t("billPage.keywords")} />
        <link
          rel="canonical"
          href={`${import.meta.env.VITE_DOMAIN_NAME}bill`}
        />
        <meta property="og:title" content={t("billPage.ogTitle")} />
        <meta property="og:description" content={t("billPage.ogDescription")} />
        <meta
          property="og:url"
          content={`${import.meta.env.VITE_DOMAIN_NAME}bill`}
        />
        <meta property="og:type" content="page" />
        <meta
          property="og:image"
          content="https://res.cloudinary.com/dtiidnqcq/image/upload/v1725538783/WhatsApp_Image_2024-09-05_at_13.18.40_98680534_tc9aod.avif"
        />
      </Helmet>

      <TopNotification />
      <HeaderNav />
      <BillShow />
      <Footer />
    </>
  );
};

export default Bill;
