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
import { useDispatch } from "react-redux";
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

  console.log("slug : ", slug);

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
          <meta name="robots" content="noindex, nofollow" />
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
            summary: product.summary,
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
            summary: product.summary,
          })}
        />
        <meta property="og:image" content={product.images.black.front} />
        <meta
          property="og:url"
          content={`https://www.weargoat.store/product/${product.id}`}
        />
        <meta property="og:type" content="product" />
        {/* Facebook and Instagram Meta Tags */}
        <meta property="fb:app_id" content="YOUR_FACEBOOK_APP_ID" />
        <meta property="og:site_name" content="WearGoat" />

        {/* Structured Data for a Product */}
        <script type="application/ld+json">
          {`
            {
              "@context": "https://schema.org",
              "@type": "Product",
              "name": "${product.title}",
              "description": "${product.summary}",
              "image": "${product.images.black.front}",
              "brand": {
                "@type": "Brand",
                "name": "WearGoat"
              },
              "sku": "${product.sku}",
              "offers": {
                "@type": "Offer",
                "url": "https://www.weargoat.store/product/${product.id}",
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
              "url": "https://www.weargoat.store/",
              "logo": "https://www.weargoat.store/logo.jpg",
              "sameAs": [
                "https://www.facebook.com/weargoat",
                "https://www.instagram.com/weargoat_official",
                "https://www.tiktok.com/@weargoat"
              ]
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
          description={product.summary}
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
