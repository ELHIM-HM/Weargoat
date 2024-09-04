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
        {/* <link rel="icon" href="/assets/brand.png" type="image/png" /> */}

        <meta name="description" content={t("cartPage.meta_description")} />
        <link rel="canonical" href="https://www.weargoat.store/cart" />
        <meta name="robots" content="noindex, nofollow" />
        <meta
          property="og:title"
          content={`${t("cartPage.title")} | WearGoat`}
        />
        <meta
          property="og:description"
          content={t("cartPage.meta_description")}
        />
        {/* <meta
          property="og:image"
          content="https://www.weargoat.store/assets/metaImage.png"
        /> */}
        <meta property="og:url" content="https://www.weargoat.store/cart" />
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
