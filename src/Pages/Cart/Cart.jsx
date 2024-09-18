import React from "react";
import { Helmet } from "react-helmet";
import { useTranslation } from "react-i18next"; // Import the i18n hook
import TopNotification from "../Home/Components/Header/TopNotification";
import HeaderNav from "../Home/Components/Header/HeaderNav";
import CartShow from "./Components/CartShow";
import Footer from "../Home/Components/Footer/Footer";

const Cart = () => {
  const { t, i18n } = useTranslation(); // Destructure i18n and translation functions

  return (
    <>
      <Helmet>
        <title>{t("cartPage.title")} | WearGoat</title>

        <link rel="apple-touch-icon" sizes="180x180" href="/apple-touch-icon.png" />
    <link rel="icon" type="image/png" sizes="32x32" href="/favicon-32x32.png" />
    <link rel="icon" type="image/png" sizes="16x16" href="/favicon-16x16.png" />
    <link rel="manifest" href="/site.webmanifest" />
    <link rel="mask-icon" href="/safari-pinned-tab.svg" color="#5bbad5" />
    <meta name="msapplication-TileColor" content="#da532c" />
    <meta name="theme-color" content="#ffffff" />
    <meta name="robots" content="noindex, nofollow" />
        <meta name="description" content={t("cartPage.meta_description")} />
        <link
          rel="canonical"
          href="https://www.weargoat.store/cart"
        />
        <meta
          property="og:title"
          content={`${t("cartPage.title")} | WearGoat`}
        />
        <meta
          property="og:description"
          content={t("cartPage.meta_description")}
        />
        <meta
          property="og:image"
          content="https://res.cloudinary.com/dtiidnqcq/image/upload/v1725538783/WhatsApp_Image_2024-09-05_at_13.18.40_98680534_tc9aod.avif"
        />
        <meta
          property="og:url"
          content="https://www.weargoat.store/cart"
        />
        <meta property="og:type" content="website" />
      </Helmet>
      <TopNotification />
      <HeaderNav />
      <CartShow />
      <Footer />
    </>
  );
};

export default Cart;
