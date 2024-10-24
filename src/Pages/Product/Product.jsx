import React, { useEffect, useState } from "react";
import { useLocation, useParams } from "react-router-dom";
import { Helmet } from "react-helmet";
import { useTranslation } from "react-i18next";

import HeaderNav from "../Home/Components/Header/HeaderNav";
import Footer from "../Home/Components/Footer/Footer";
import TopNotification from "../Home/Components/Header/TopNotification";
import ProductSection from "./component/ProductSection";
import ProductDetail from "./component/ProductDetail";
import RelatedProduct from "./component/RelatedProduct";
import RelatedCategory from "./component/RelatedCategory";
import { useGetProductBySlugQuery } from "../../Admin/api/productsApiSlice";
import LazyLoad from "react-lazyload";
import ProductSectionSkeleton from "../GeneralComponents/skeleton/ProductSectionSkeleton";
import { Element } from "react-scroll";

const Product = () => {
  const location = useLocation();
  const { slug } = useParams();
  const [product, setProduct] = useState(null);
  useEffect(() => {
    if (location.state?.product) {
      setProduct(location.state.product);
    }
  }, [location.state]);

  const { data, isLoading } = useGetProductBySlugQuery(slug, {
    skip: location.state?.product ? true : false,
  });

  useEffect(() => {
    if (data) {
      setProduct(data);
    }
  }, [data]);

  const { t, i18n } = useTranslation();
  let desc;
  if (i18n.language == "ar") {
    desc = product?.descriptionMetaAr;
  } else if (i18n.language == "En") {
    desc = product?.descriptionMetaEn;
  } else {
    desc = product?.descriptionMetaFr;
  }

  let displayProductDescription = "";

  if (i18n.language === "ar") {
    displayProductDescription = product?.descriptionAr;
  } else if (i18n.language === "fr") {
    displayProductDescription = product?.descriptionFr;
  } else if (i18n.language === "en") {
    displayProductDescription = product?.descriptionEn;
  }

  const currentLang = i18n.language; // Get the current language
  const baseUrl = "https://www.weargoat.store/en";
  const currentPath = location.pathname; // Get the current path
  const fullUrl = `${baseUrl}/${currentLang}/${currentPath}`;


  return (
    <>
      <Helmet>
        <title>
          {t("productPage.productTitleTemplate", {
            title: product?.title,
            category: product?.category,
          })}
        </title>
        <meta name="description" content={desc} />

        {i18n.language == "ar" && (
          <meta name="keywords" content={product?.keywordsMetaAr} />
        )}
        {i18n.language == "en" && (
          <meta name="keywords" content={product?.keywordsMetaEn} />
        )}
        {i18n.language == "fr" && (
          <meta name="keywords" content={product?.keywordsMetaFr} />
        )}

        <meta property="og:title" content={`${product?.title} | WearGoat`} />
        <meta property="og:description" content={desc} />
        <meta property="og:image" content={product?.images.black.front} />
        <meta
          property="og:url"
          content={fullUrl}
        />
        <meta property="og:type" content="product" />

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
        <meta name="msapplication-TileColor" content="#da532c" />
        <meta name="theme-color" content="#ffffff" />

        <link
          rel="canonical"
          href={fullUrl}
        />

        <meta name="robots" content="index, follow" />
        {/* Facebook and Instagram Meta Tags */}
        <meta property="fb:app_id" content={import.meta.env.VITE_FACEBOOK_ID} />
        <meta property="og:site_name" content="WearGoat" />

        {/* Structured Data for a Product */}
        <script type="application/ld+json">
          {JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Product",
            name: product?.title || "", // Fallback to an empty string if undefined
            description: desc || "", // Fallback to an empty string if undefined
            image: product?.images?.black?.front || "", // Safely access nested properties with fallback
            brand: {
              "@type": "Brand",
              name: "WearGoat",
            },
            sku: product?.sku || "", // Fallback to an empty string if undefined
            offers: {
              "@type": "Offer",
              url: fullUrl, // Use template literal for concatenation
              priceCurrency: "MAD",
              price: product?.price || "", // Fallback to an empty string if undefined
              itemCondition: "https://schema.org/NewCondition",
              availability: "https://schema.org/InStock",
              seller: {
                "@type": "Organization",
                name: "WearGoat",
              },
            },
          })}
        </script>
        {/* Structured Data for Organization */}
        <script type="application/ld+json">
          {JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Organization",
            name: "WearGoat",
            url: baseUrl,
            logo: "https://res.cloudinary.com/dtiidnqcq/image/upload/f_auto,q_auto/v1725539125/WhatsApp_Image_2024-09-05_at_13.24.49_547a686b_hofrgj.avif",
            sameAs: [
              import.meta.env.VITE_FACEBOOK_LINK || "", // Fallback to an empty string if undefined
              import.meta.env.VITE_INSTAGRAM_LINK || "",
              import.meta.env.VITE_TIKTOK_LINK || "",
            ],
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
      {product ? (
        <ProductSection
          product={product}
          displayProductDescription={displayProductDescription}
        />
      ) : (
        ''
      )}
      <LazyLoad height={300} offset={200} once>
        <ProductDetail
          title={product?.title}
          description={displayProductDescription}
          category={product?.category}
          image="https://res.cloudinary.com/dtiidnqcq/image/upload/f_auto,q_auto/v1726403661/WhatsApp_Image_2024-09-12_at_13.15.52_b64479e8-transformed_1_lukkpp.avif"
        />
      </LazyLoad>
      <LazyLoad height={300} offset={200} once>
        <RelatedProduct collection={product?.collections} id={product?._id} />
      </LazyLoad>
      <LazyLoad height={300} offset={200} once>
        <RelatedCategory category={product?.category} id={product?._id} />
      </LazyLoad>

      <Element name="footer">
        <Footer />
      </Element>
    </>
  );
};

export default Product;
