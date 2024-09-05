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

        <link
          rel="icon"
          href="https://res.cloudinary.com/dtiidnqcq/image/upload/v1725539125/WhatsApp_Image_2024-09-05_at_13.24.49_547a686b_hofrgj.avif"
          type="image/avif"
        />

        <meta name="description" content={t("cartPage.meta_description")} />
        <link
          rel="canonical"
          href={`${import.meta.env.VITE_DOMAIN_NAME}cart`}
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
          content={`${import.meta.env.VITE_DOMAIN_NAME}cart`}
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
