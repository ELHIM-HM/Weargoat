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
import { useLocation } from "react-router-dom";

const Shop = ({ onLoaded }) => {
  const { t , i18n } = useTranslation();
  const location = useLocation()

  const handleRouteChange = () => {
    NProgress.done(); // Complete the progress bar when the page finishes loading
  };

  useEffect(() => {
    // The component has finished rendering, so call the onLoaded function
    if (onLoaded) {
      onLoaded(); // Unblock the navigation when loading is done
    }
  }, [onLoaded]);

  const currentLang = i18n.language; // Get the current language
  const baseUrl = "https://www.weargoat.store/en";
  const currentPath = location.pathname; // Get the current path
  const fullUrl = `${baseUrl}/${currentLang}/${currentPath}`;

  return (
    <>
      <Helmet>
        <title>{t("meta.shopPageTitle")}</title>
        <link
          rel="apple-touch-icon"
          sizes="180x180"
          href="/apple-touch-icon.png"
        />
        <link
          rel="icon"
          type="image/png"
          sizes="32x32"
          href="/favicon-32x32.png"
        />
        <link
          rel="icon"
          type="image/png"
          sizes="16x16"
          href="/favicon-16x16.png"
        />
        <link rel="manifest" href="/site.webmanifest" />
        <link rel="mask-icon" href="/safari-pinned-tab.svg" color="#5bbad5" />
        <meta name="robots" content="index, follow" />
        <meta name="msapplication-TileColor" content="#da532c" />
        <meta name="theme-color" content="#ffffff" />
        <meta name="description" content={t("meta.shopPageDescription")} />
        <meta name="keywords" content={t("meta.shopPageKeywords")} />
        <meta property="og:title" content={t("meta.shopOgTitle")} />
        <meta property="og:description" content={t("meta.shopOgDescription")} />
        <meta property="og:url" content={fullUrl} />
        <meta property="og:type" content="website" />
        <meta
          property="og:image"
          content="https://res.cloudinary.com/dtiidnqcq/image/upload/f_auto,q_auto/v1725538783/WhatsApp_Image_2024-09-05_at_13.18.40_98680534_tc9aod.avif"
        />
        <link rel="canonical" href={fullUrl} />

        <script>
              {`

          !function(f,b,e,v,n,t,s)
          {if(f.fbq)return;n=f.fbq=function(){n.callMethod?
          n.callMethod.apply(n,arguments):n.queue.push(arguments)};
          if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';
          n.queue=[];t=b.createElement(e);t.async=!0;
          t.src=v;s=b.getElementsByTagName(e)[0];
          s.parentNode.insertBefore(t,s)}(window, document,'script',
          'https://connect.facebook.net/en_US/fbevents.js');
          fbq('init', '1260791855071906');
          fbq('track', 'PageView');

              `}
        </script>
        <noscript>
            {`
            
                <img height="1" width="1" style="display:none"
              src="https://www.facebook.com/tr?id=1260791855071906&ev=PageView&noscript=1"
              />
            
            
            `}
        </noscript>
      </Helmet>
      <TopNotification />
      <HeaderNav />
      <Thumbnail />

      <Element name="shop-display">
        <ShopDisplay />
      </Element>

      <Element name="footer">
        <Footer />
      </Element>
    </>
  );
};

export default Shop;
