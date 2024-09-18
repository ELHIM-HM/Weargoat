import React from "react";
import { Helmet } from "react-helmet";
import HeaderNav from "../Home/Components/Header/HeaderNav";
import Footer from "../Home/Components/Footer/Footer";
import TopNotification from "../Home/Components/Header/TopNotification";
import WhishInfo from "./Components/WhishInfo";
import { useTranslation } from "react-i18next";

const WishList = () => {
  const { t } = useTranslation();

  return (
    <>
      <Helmet>
        <title>{t("wishPage.title")}</title>
        <link
          rel="icon"
          href="https://res.cloudinary.com/dtiidnqcq/image/upload/v1725539125/WhatsApp_Image_2024-09-05_at_13.24.49_547a686b_hofrgj.avif"
          type="image/avif"
        />
        <meta name="description" content={t("wishPage.metaDescription")} />
        <link
          rel="canonical"
          href={`https://www.weargoat.store/wish`}
        />
        <meta name="robots" content="noindex, nofollow" />
        <meta property="og:title" content={t("wishPage.ogTitle")} />
        <meta property="og:description" content={t("wishPage.ogDescription")} />
        <meta
          property="og:image"
          content="https://res.cloudinary.com/dtiidnqcq/image/upload/v1725538783/WhatsApp_Image_2024-09-05_at_13.18.40_98680534_tc9aod.avif"
        />
        <meta
          property="og:url"
          content={`https://www.weargoat.store/wish`}
        />
        <meta property="og:type" content="website" />
      </Helmet>

      <TopNotification />
      <HeaderNav />
      <WhishInfo />
      <Footer />
    </>
  );
};

export default WishList;
