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
import Spinner from "../GeneralComponents/Spinner";
import LazyLoad from "react-lazyload";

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
    skip: !!product,
  });

  useEffect(() => {
    if (data) {
      setProduct(data);
    }
  }, [data]);

  if (isLoading && !!product) return <Spinner />;
  const { t } = useTranslation();

  // If no product is found, display a message
  if (!product) {
    return (
      <>
        <Helmet>
          <title>{t("productPage.productNotFound")} | WearGoat</title>
          <meta
            name="description"
            content={t("productPage.productNotFoundDesc")}
          />

          <link
            rel="icon"
            href="https://res.cloudinary.com/dtiidnqcq/image/upload/v1725539125/WhatsApp_Image_2024-09-05_at_13.24.49_547a686b_hofrgj.avif"
            type="image/avif"
          />

          <link
            rel="canonical"
            href={`${import.meta.env.VITE_DOMAIN_NAME}product/${slug}`}
          />

          <meta
            property="og:url"
            content={`${import.meta.env.VITE_DOMAIN_NAME}product/${slug}`}
          />

          <meta
            property="og:image"
            content="https://res.cloudinary.com/dtiidnqcq/image/upload/v1725538783/WhatsApp_Image_2024-09-05_at_13.18.40_98680534_tc9aod.avif"
          />
        </Helmet>

        <TopNotification />
        <HeaderNav />
        <section aria-labelledby="no-product" role="alert">
          <h1 id="no-product">{t("productPage.productNotFound")}</h1>
          <p>{t("productPage.productNotFoundDesc")}</p>
        </section>
        <Footer />
      </>
    );
  }

  return (
    <>
      <Helmet>
        <title>
          {t("productPage.productTitleTemplate", {
            title: product.title,
            category: product.category,
          })}
        </title>
        <meta
          name="description"
          content={t("productPage.productSummary", {
            summary: product.description,
          })}
        />
        <meta
          name="keywords"
          content={t("productPage.keywords", {
            title: product.title,
            category: product.category,
          })}
        />
        <meta property="og:title" content={`${product.title} | WearGoat`} />
        <meta
          property="og:description"
          content={t("productPage.productSummary", {
            summary: product.description,
          })}
        />
        <meta property="og:image" content={product.images.black.front} />
        <meta
          property="og:url"
          content={`${import.meta.env.VITE_DOMAIN_NAME}product/${slug}`}
        />
        <meta property="og:type" content="product" />

        <link
          rel="icon"
          href="https://res.cloudinary.com/dtiidnqcq/image/upload/v1725539125/WhatsApp_Image_2024-09-05_at_13.24.49_547a686b_hofrgj.avif"
          type="image/avif"
        />

        <link
          rel="canonical"
          href={`${import.meta.env.VITE_DOMAIN_NAME}product/${slug}`}
        />

        {/* Facebook and Instagram Meta Tags */}
        <meta property="fb:app_id" content={import.meta.env.VITE_FACEBOOK_ID} />
        <meta property="og:site_name" content="WearGoat" />

        {/* Structured Data for a Product */}
        <script type="application/ld+json">
          {`
            {
              "@context": "https://schema.org",
              "@type": "Product",
              "name": "${product.title}",
              "description": "${product.description}",
              "image": "${product.images.black.front}",
              "brand": {
                "@type": "Brand",
                "name": "WearGoat"
              },
              "sku": "${product.sku}",
              "offers": {
                "@type": "Offer",
                "url": ${import.meta.env.VITE_DOMAIN_NAME}product/${slug},
                "priceCurrency": "MAD",
                "price": "${product.price}",
                "itemCondition": "https://schema.org/NewCondition",
                "availability": "https://schema.org/InStock",
                "seller": {
                  "@type": "Organization",
                  "name": "WearGoat"
                }
              }
            }
          `}
        </script>
        {/* Structured Data for Organization */}
        <script type="application/ld+json">
          {`
            {
              "@context": "https://schema.org",
              "@type": "Organization",
              "name": "WearGoat",
              "url": ${import.meta.env.VITE_DOMAIN_NAME},
            
        "logo": "https://res.cloudinary.com/dtiidnqcq/image/upload/v1725539125/WhatsApp_Image_2024-09-05_at_13.24.49_547a686b_hofrgj.avif",
            "sameAs": [
              ${import.meta.env.VITE_FACEBOOK_LINK}
              ${import.meta.env.VITE_INSTAGRAM_LINK}
              ${import.meta.env.VITE_TIKTOK_LINK}
            ],
            }
          `}
        </script>
      </Helmet>
      <TopNotification />
      <HeaderNav />
      <ProductSection product={product} />
      <LazyLoad height={300} offset={200} once>
        <ProductDetail
          title={product.title}
          description={product.description}
          category={product.category}
          image={product.images.black.front}
        />
      </LazyLoad>
      <LazyLoad height={300} offset={200} once>
        <RelatedProduct collection={product.collections} id={product._id} />
      </LazyLoad>
      <LazyLoad height={300} offset={200} once>
        <RelatedCategory category={product.category} id={product._id} />
      </LazyLoad>

      <LazyLoad height={300} offset={200} once>
        <Footer />
      </LazyLoad>
    </>
  );
};

export default Product;
