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
        <link
          rel="icon"
          href="https://res.cloudinary.com/dtiidnqcq/image/upload/v1725539125/WhatsApp_Image_2024-09-05_at_13.24.49_547a686b_hofrgj.avif"
          type="image/avif"
        />

        <meta
          name="description"
          content={t("shippingPage.shippingDescription")}
        />
        <link rel="canonical" href={`${import.meta.env.VITE_DOMAIN_NAME}shipping`}/>


        <meta property="og:title" content={t("shippingPage.ogTitle")} />
        <meta
          property="og:description"
          content={t("shippingPage.ogDescription")}
        />
       <meta
          property="og:image"
          content="https://res.cloudinary.com/dtiidnqcq/image/upload/v1725538783/WhatsApp_Image_2024-09-05_at_13.18.40_98680534_tc9aod.avif"
        />
        <meta property="og:url" content={`${import.meta.env.VITE_DOMAIN_NAME}shipping`}/>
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
