import React, { useState, useEffect } from "react";
import { useTranslation } from "react-i18next";
import SectionTitle from "../../GeneralComponents/SectionTitle";
import CartSwiper from "../../GeneralComponents/swipers/cartSwiper/CartSwiper";
import Spinner from "../../GeneralComponents/Spinner";
import { useGetAllProductsQuery } from "../../../Admin/api/productsApiSlice";
import ProductSkeleton from "../../GeneralComponents/skeleton/ProductSkeleton";

const RelatedCategory = ({ category, id }) => {
  const { t } = useTranslation();
  const { data, isLoading } = useGetAllProductsQuery({
    limit: 9,
    category: category,
  });

  const products = data?.products?.filter(
    (product) => product._id !== id 
  );

  return (
    <section className="xs:px-2 sm:px-2 container mx-auto px-4 py-8 max-w-sm xs:max-w-sm sm:max-w-lg md:max-w-2xl lg:max-w-[56rem] xl:max-w-[80%] ">
      <SectionTitle
        title={t("productPage.relatedCategory")}
        subTitle={t("productPage.someDesignInDifferentCategories")}
      />
      {isLoading ? <ProductSkeleton index={1} /> : <CartSwiper products={products} />}
    </section>
  );
};

export default RelatedCategory;
