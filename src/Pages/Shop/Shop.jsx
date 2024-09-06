import React, { useEffect } from "react";
import { Helmet } from "react-helmet";
import TopNotification from "../Home/Components/Header/TopNotification";
import HeaderNav from "../Home/Components/Header/HeaderNav";
import Footer from "../Home/Components/Footer/Footer";
import Thumbnail from "./Components/Thumbnail";
import ShopDisplay from "./Components/ShopComp/ShopDisplay";
import { useTranslation } from "react-i18next";
import { Element } from "react-scroll";
import LazyLoad from "react-lazyload";


const Shop = ({onLoaded}) => {
  const { t } = useTranslation();

  const handleRouteChange = () => {
    NProgress.done(); // Complete the progress bar when the page finishes loading
  };

  useEffect(() => {
    // The component has finished rendering, so call the onLoaded function
    if (onLoaded) {
      onLoaded();  // Unblock the navigation when loading is done
    }
  }, [onLoaded]);

  return (
    <>
      <Helmet>
        <title>{t("meta.shopPageTitle")}</title>
        {/* <link rel="icon" href="/assets/brand.png" type="image/png" />
        <link rel="preload" href="/assets/brand.png" as="image" />
        <link rel="preload" href="/path/to/your/styles.css" as="style" /> */}
        <meta name="description" content={t("meta.shopPageDescription")} />
        <meta name="keywords" content={t("meta.shopPageKeywords")} />
        <meta property="og:title" content={t("meta.shopOgTitle")} />
        <meta property="og:description" content={t("meta.shopOgDescription")} />
        <meta property="og:url" content="https://www.weargoat.store/shop" />
        <meta property="og:type" content="website" />
        {/* <meta
          property="og:image"
          content="https://www.weargoat.store/assets/metaImage.png"
        /> */}
        <meta name="robots" content="index, follow" />
        <link rel="canonical" href="https://www.weargoat.store/shop" />
      </Helmet>
      <TopNotification />
      <HeaderNav />
      <Thumbnail />

      <Element name="shop-display">
        <ShopDisplay />
      </Element>

      <LazyLoad
        height={200}
        offset={100}
        once
        placeholder={<div style={{ height: 200 }}></div>}
      >
        <Footer />
      </LazyLoad>
    </>
  );
};

export default Shop;
