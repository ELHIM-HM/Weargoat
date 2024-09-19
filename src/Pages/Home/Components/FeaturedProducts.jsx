import React, { useState, useEffect } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faShoppingCart } from "@fortawesome/free-solid-svg-icons";
import Spinner from "../../GeneralComponents/Spinner";
import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { useDispatch, useSelector } from "react-redux";
import { useGetAllProductsQuery } from "../../../Admin/api/productsApiSlice";
import { setHomeProduct } from "../../../Admin/api/productSlice";
import { addToCart } from "../../../Admin/api/cart/cartSlice";
import { addToWish, removeFromWish } from "../../../Admin/api/wishs/wishSlice";
import ProductSkeleton from "../../GeneralComponents/skeleton/ProductSkeleton";
import { LazyLoadImage } from "react-lazy-load-image-component";
import ProductItem from "../../Shop/Components/ShopComp/ProductItem";

const FeaturedProducts = () => {
  const { t, i18n } = useTranslation(); // Get translation function and language
  const [selectedColor, setSelectedColor] = useState({});

  const dispatch = useDispatch();
  const { homeProducts } = useSelector((state) => state.product);

  const selection = JSON.stringify([
    { type: "trend", count: 3 },
    { type: "sale", count: 4 },
    { type: "discount", count: 2 },
    { type: "new", count: 3 },
  ]);

  const { data, isLoading } = useGetAllProductsQuery(
    { page: 1, limit: 8, selection: selection },
    { skip: homeProducts.length !== 0 }
  );

  useEffect(() => {
    if (data && data.products?.length > 0) {
      dispatch(setHomeProduct(data.products));
    }
  }, [data]);

  const handleColorChange = (productId, color) => {
    setSelectedColor((prevState) => ({
      ...prevState,
      [productId]: color,
    }));
  };

  return (
    <section
      className="mt-10 sm:container sm:mx-auto px-4 h-full lg:px-20"
      aria-labelledby="Featured Products"
    >
      <div className="text-center mb-14">
        <h2 className="text-3xl font-bold">{t("featuredProducts")}</h2>
        <p className="text-sm text-gray-500">{t("latestProducts")}</p>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-y-16 md:grid-cols-3 lg:grid-cols-4 gap-6">
        {isLoading
          ? Array.from({ length: 8 }).map((_, index) => (
              <ProductSkeleton key={index} />
            ))
          : homeProducts?.map((product, index) => (
              <ProductItem
                key={index}
                product={product}
                selectedColor={
                    selectedColor[product._id]
                      ? selectedColor
                      : {
                          [product._id]: index % 2 === 0 ? "white" : "black",
                        }
                  }
                handleColorChange={handleColorChange}
              />
            ))}
      </div>
    </section>
  );
};

export default FeaturedProducts;
