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
        {/* <link
          rel="icon"
          href="https://res.cloudinary.com/dtiidnqcq/image/upload/v1725539125/WhatsApp_Image_2024-09-05_at_13.24.49_547a686b_hofrgj.avif"
          type="image/avif"
        /> */}

        <link
          rel="icon"
          href="https://res.cloudinary.com/dtiidnqcq/image/upload/v1726489251/logo_af6qy0.png"
          type="image"
        />

        {/* <link
          rel="shortcut icon"
          href="https://res.cloudinary.com/dtiidnqcq/image/upload/v1726489251/logo_af6qy0.png"
          type="image/png"
        /> */}

        {/* <link
          rel="shortcut icon"
          href="https://res.cloudinary.com/dtiidnqcq/image/upload/v1725539125/WhatsApp_Image_2024-09-05_at_13.24.49_547a686b_hofrgj.avif"
          type="image/avif"
        /> */}
        <meta name="description" content={t("meta.description")} />
        <meta name="keywords" content={t("meta.keywords")} />
        <link rel="canonical" href={import.meta.env.VITE_DOMAIN_NAME} />

        {/* Hreflang for Multilingual SEO */}
        <link
          rel="alternate"
          href="https://www.weargoat.store/er"
          hreflang="en"
        />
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

        {/* Open Graph / Facebook */}
        <meta property="og:title" content={t("meta.ogTitle")} />
        <meta property="og:description" content={t("meta.ogDescription")} />
        <meta property="og:url" content={import.meta.env.VITE_DOMAIN_NAME} />
        <meta property="og:type" content="website" />
        <meta
          property="og:image"
          content="https://res.cloudinary.com/dtiidnqcq/image/upload/v1725538783/WhatsApp_Image_2024-09-05_at_13.18.40_98680534_tc9aod.avif"
        />
        <meta property="fb:app_id" content={import.meta.env.VITE_FACEBOOK_ID} />

        {/* Structured Data for Clothing Store */}

        <script type="application/ld+json">
          {JSON.stringify({
            "@context": "https://schema.org",
            "@type": "ClothingStore",
            name: "WearGoat",
            url: "https://www.weargoat.store/",
            logo: "https://res.cloudinary.com/dtiidnqcq/image/upload/v1725539125/WhatsApp_Image_2024-09-05_at_13.24.49_547a686b_hofrgj.avif",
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

      <Element name="custom">
        <Custom />
      </Element>

      <LazyLoad height={300} offset={200} once>
        <OurService />
      </LazyLoad>

      <Footer />
    </>
  );
};

export default Home;
