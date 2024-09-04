import React from "react";
import { Helmet } from "react-helmet";
import { useTranslation } from "react-i18next";
import TopNotification from "./Components/Header/TopNotification";
import HeaderNav from "./Components/Header/HeaderNav";
import HeaderHero from "./Components/HeaderHero";
import BenefitsSection from "./Components/BenefitsSection";

import Custom from "./Components/CustomDesign/Custom";
import OurService from "./Components/OurService/OurService";
import CategoryShowcase from "./Components/CategoryShowcase";
import FeaturedProducts from "./Components/FeaturedProducts";
import Footer from "./Components/Footer/Footer";

import { Element } from "react-scroll";
import LazyLoad from "react-lazyload";

const Home = () => {
  const { t } = useTranslation(); // i18next hook to access translations

  return (
    <>
      <Helmet>
        <title>{t("meta.title")}</title>
        {/* <link rel="icon" href="/assets/brand.png" type="image/png" /> */}
        <meta name="description" content={t("meta.description")} />
        <meta name="keywords" content={t("meta.keywords")} />
        <link rel="canonical" href="https://www.weargoat.store/" />

        {/* Hreflang for Multilingual SEO */}
        <link
          rel="alternate"
          href="https://www.weargoat.store/ar"
          hreflang="ar"
        />
        <link
          rel="alternate"
          href="https://www.weargoat.store/fr"
          hreflang="fr"
        />
        <link
          rel="alternate"
          href="https://www.weargoat.store/en"
          hreflang="en"
        />

        {/* Open Graph / Facebook */}
        <meta property="og:title" content={t("meta.ogTitle")} />
        <meta property="og:description" content={t("meta.ogDescription")} />
        <meta property="og:url" content="https://www.weargoat.store/" />
        <meta property="og:type" content="website" />
        {/* <meta
          property="og:image"
          content="https://www.weargoat.store/assets/metaImage.png"
        /> */}
        <meta property="fb:app_id" content="YOUR_FACEBOOK_APP_ID" />

        {/* Structured Data for Clothing Store */}

        {/* "logo": "https://www.weargoat.store/assets/brand.png", */}
        <script type="application/ld+json">
          {`
          {
            "@context": "https://schema.org",
            "@type": "ClothingStore",
            "name": "WearGoat",
            "url": "https://www.weargoat.store/",
            
            "sameAs": [
              "https://www.facebook.com/weargoat",
              "https://www.instagram.com/weargoat_official",
              "https://www.tiktok.com/@weargoat"
            ],
            "description": "${t("meta.description")}",
            "address": {
              "@type": "PostalAddress",
              "addressLocality": "Casablanca",
              "addressCountry": "MA"
            },
            "telephone": [
              "+212-691122944",
              "+212-625789636"
            ],
            "priceRange": "MAD"
          }
        `}
        </script>
      </Helmet>
      <TopNotification />
      <HeaderNav />
      <HeaderHero />

      <BenefitsSection />

      <LazyLoad height={200} offset={100} once>
        <CategoryShowcase />
      </LazyLoad>
      <LazyLoad height={300} offset={200} once>
        <FeaturedProducts />
      </LazyLoad>
      <LazyLoad height={300} offset={200} once>
        <Element name="custom">
          <Custom />
        </Element>
      </LazyLoad>
      <LazyLoad height={300} offset={200} once>
        <OurService />
      </LazyLoad>
      <LazyLoad height={300} offset={200} once>
        <Footer />
      </LazyLoad>
    </>
  );
};

export default Home;
