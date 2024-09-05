import React from "react";
import { useTranslation } from "react-i18next";
import SectionTitle from "../../GeneralComponents/SectionTitle";
import CartSwiper from "../../GeneralComponents/swipers/cartSwiper/CartSwiper";

import { useGetAllProductsQuery } from "../../../Admin/api/productsApiSlice";
import ProductSkeleton from "../../GeneralComponents/skeleton/ProductSkeleton";

const RelatedProduct = ({ collection, id }) => {
  const { i18n, t } = useTranslation();
  const { data, isLoading } = useGetAllProductsQuery({
    limit: 9,
    collections: collection,
  });

  const products = data?.products?.filter((product) => product._id !== id);

  return (
    <section className="xs:px-2 sm:px-2 container mx-auto px-4 py-8 max-w-sm xs:max-w-sm sm:max-w-lg md:max-w-2xl lg:max-w-[56rem] xl:max-w-[80%] ">
      <SectionTitle
        title={t("productPage.relatedProduct")}
        subTitle={t("productPage.youMayAlsoLike")}
      />
      {isLoading ? (
        <ProductSkeleton index={1} />
      ) : (
        <CartSwiper
          products={products}
          reverse={i18n.language === "ar" ? true : false}
        />
      )}
    </section>
  );
};

export default RelatedProduct;
