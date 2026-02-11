import React from "react";
import { Helmet } from "react-helmet";
import { useTranslation } from "react-i18next";
import TopNotification from "./Components/Header/TopNotification";
import HeaderNav from "./Components/Header/HeaderNav";
import HeaderHero from "./Components/HeaderHero";

import Feedbacks from "./Components/Feedbacks";


import Custom from "./Components/CustomDesign/Custom";
import CategoryShowcase from "./Components/CategoryShowcase";
import FeaturedProducts from "./Components/FeaturedProducts";
import Footer from "./Components/Footer/Footer";

import { Element } from "react-scroll";
import LazyLoad from "react-lazyload";
import { useLocation } from "react-router-dom";

const Home = () => {
  const { t, i18n } = useTranslation(); // i18next hook to access translations
  const location = useLocation();

  const baseUrl = "https://www.weargoat.store/en";
  const currentPath = location.pathname;

  const fullUrl = `${baseUrl}/${currentPath}`;

  return (
    <>
      <Helmet>
        <title>{t("meta.title")}</title>
        <link rel="canonical" href={fullUrl} />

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

        <meta name="description" content={t("meta.description")} />
        <meta name="keywords" content={t("meta.keywords")} />

        {/* Hreflang for Multilingual SEO */}
        <link rel="alternate" href={`${baseUrl}/en`} hreflang="en" />
        <link rel="alternate" href={`${baseUrl}/ar`} hreflang="ar" />
        <link rel="alternate" href={`${baseUrl}/fr`} hreflang="fr" />

        {/* Open Graph / Facebook */}
        <meta property="og:title" content={t("meta.ogTitle")} />
        <meta property="og:description" content={t("meta.ogDescription")} />
        <meta property="og:url" content={fullUrl} />
        <meta property="og:type" content="website" />
        <meta
          property="og:image"
          content="https://res.cloudinary.com/dtiidnqcq/image/upload/f_auto,q_auto/v1725538783/WhatsApp_Image_2024-09-05_at_13.18.40_98680534_tc9aod.avif"
        />
        <meta property="fb:app_id" content={import.meta.env.VITE_FACEBOOK_ID} />

        {/* Structured Data for Clothing Store */}

        <script type="application/ld+json">
          {JSON.stringify({
            "@context": "https://schema.org",
            "@type": "ClothingStore",
            name: "WearGoat",
            url: baseUrl,
            logo: "https://res.cloudinary.com/dtiidnqcq/image/upload/f_auto,q_auto/v1725539125/WhatsApp_Image_2024-09-05_at_13.24.49_547a686b_hofrgj.avif",
            sameAs: [
              import.meta.env.VITE_FACEBOOK_LINK || "", // Fallback to empty string if undefined
              import.meta.env.VITE_INSTAGRAM_LINK || "",
              import.meta.env.VITE_TIKTOK_LINK || "",
            ],
            description: t("meta.description") || "", // Assuming t is available in this scope
            address: {
              "@type": "PostalAddress",
              addressLocality: "Casablanca",
              addressCountry: "MA",
            },
            telephone: [
              import.meta.env.VITE_SUPPORT_NUMBER_1 || "", // Fallback to empty string if undefined
              import.meta.env.VITE_SUPPORT_NUMBER_2 || "",
            ],
            priceRange: "MAD",
          })}
        </script>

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
      <HeaderHero />

      

      <LazyLoad height={200} offset={100} once>
        <CategoryShowcase />
      </LazyLoad>
      
      <FeaturedProducts />

      <div className="mt-16"></div>

      <Element name="custom">
        <Custom />
      </Element>

      <LazyLoad height={200} offset={100} once>
        <Feedbacks />
      </LazyLoad>
      

      <Element name="footer">
        <Footer />
      </Element>
    </>
  );
};

export default Home;
