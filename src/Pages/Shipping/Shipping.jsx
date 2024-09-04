import React from "react";
import { Helmet } from "react-helmet";
import { useTranslation } from "react-i18next";
import TopNotification from "../Home/Components/Header/TopNotification";
import HeaderNav from "../Home/Components/Header/HeaderNav";
import Shipping from "./Components/Shipping";
import Footer from "../Home/Components/Footer/Footer";

const Cart = () => {
  const { t } = useTranslation();
  return (
    <>
      <Helmet>
        <title>{t("shippingPage.shippingTitle")}</title>
        {/* <link rel="icon" href="/assets/brand.png" type="image/png" /> */}

        <meta
          name="description"
          content={t("shippingPage.shippingDescription")}
        />
        <link rel="canonical" href="https://www.weargoat.store/shipping" />
        <meta name="robots" content="noindex, nofollow" />

        <meta property="og:title" content={t("shippingPage.ogTitle")} />
        <meta
          property="og:description"
          content={t("shippingPage.ogDescription")}
        />
        <meta
          property="og:image"
          content="https://www.weargoat.store/assets/metaImage.png"
        />
        <meta property="og:url" content="https://www.weargoat.store/shipping" />
        <meta property="og:type" content="website" />
      </Helmet>

      <TopNotification />
      <HeaderNav />
      <Shipping />
      <Footer />
    </>
  );
};
export default Cart;
