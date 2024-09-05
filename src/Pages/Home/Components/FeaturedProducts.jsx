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

const FeaturedProducts = () => {
  const { t, i18n } = useTranslation(); // Get translation function and language
  const [selectedColor, setSelectedColor] = useState({});
  const [countdowns, setCountdowns] = useState({});
  const colors = ["black", "white"];
  const dispatch = useDispatch();
  const { homeProducts } = useSelector((state) => state.product);
  const { wishList } = useSelector((state) => state.wishList);
  const { cartList } = useSelector((state) => state.cartList);

  const selection = JSON.stringify([
    { type: "trend", count: 3 },
    { type: "sale", count: 2 },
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

  useEffect(() => {
    const timer = setInterval(() => {
      setCountdowns((prevCountdowns) => {
        const updatedCountdowns = { ...prevCountdowns };
        let hasChanges = false;

        Object.keys(updatedCountdowns).forEach((productId) => {
          const countdown = updatedCountdowns[productId];
          if (countdown.total > 0) {
            updatedCountdowns[productId] = calculateRemainingTime(
              countdown.total - 1
            );
            hasChanges = true;
          }
        });

        return hasChanges ? updatedCountdowns : prevCountdowns;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  // const initialCountdowns = {};
  // data.products.forEach((product) => {
  //   if (product.sale) {
  //     initialCountdowns[product._id] = calculateRemainingTime(40 * 60 * 60); // 40 hours in seconds
  //   }
  // });
  // setCountdowns(initialCountdowns);

  const calculateRemainingTime = (totalSeconds) => {
    const days = Math.floor(totalSeconds / (24 * 60 * 60));
    const hours = Math.floor((totalSeconds % (24 * 60 * 60)) / (60 * 60));
    const minutes = Math.floor((totalSeconds % (60 * 60)) / 60);
    const seconds = totalSeconds % 60;

    return { days, hours, minutes, seconds, total: totalSeconds };
  };

  const handleColorChange = (productId, color) => {
    setSelectedColor((prevState) => ({
      ...prevState,
      [productId]: color,
    }));
  };

  const handleAddToCart = (product) => {
    const obj = {
      product: product._id,
      black: product.images.black.front,
      white: product.images.white.front,
      title: product.title,
      price: product.price,
      color: "black",
      size: "L",
      fit: "normal",
      quantity: 1,
    };
    dispatch(addToCart(obj));
    dispatch(removeFromWish(product._id));
  };

  const addToWishList = (product) => {
    dispatch(addToWish(product));
  };

  const isInCart = (id) => {
    return cartList.some((item) => item.product === id);
  };

  return (
    <section
      className="mt-10 container mx-auto px-4 h-full lg:px-20"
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
          : homeProducts?.map((product) => (
              <div
                key={product._id}
                className="relative group overflow-hidden w-full shadow-2xl md:shadow-sm md:hover:shadow-2xl pb-6 md:pb-3 md:hover:pb-6 transition-all duration-300"
              >
                <div
                  className="relative"
                  aria-label={`View details for ${product.title}`}
                  role="group"
                >
                  {product.type === "discount" && (
                    <span className="absolute top-2 left-2 bg-red-600 text-white text-xs px-3 py-1 z-10">
                      {t("discount")}
                    </span>
                  )}
                  {product.type === "sale" && (
                    <span className="absolute top-2 left-2 bg-green-600 text-white text-xs px-3 py-1 z-10">
                      {t("sale")}
                    </span>
                  )}
                  {product.type === "new" && (
                    <span className="absolute top-2 left-2 bg-blue-600 text-white text-xs px-3 py-1 z-10">
                      {t("new")}
                    </span>
                  )}
                  {product.type === "trend" && (
                    <span className="absolute top-2 left-2 bg-orange-600 text-white text-xs px-3 py-1 z-10">
                      {t("trend")}
                    </span>
                  )}
                  <Link
                    className="block relative w-full h-[300px] aspect-square"
                    to={`/product/${product.slug}`}
                    state={{ product }}
                  >
                    <LazyLoadImage
                      src={
                        selectedColor[product._id] === "black"
                          ? product.images.black.front
                          : product.images.white.front
                      }
                      alt={`Front view of ${product.title}`}
                      className="absolute inset-0 w-full h-full object-cover transition-opacity duration-[0.9s]"
                    />
                    <LazyLoadImage
                      src={
                        selectedColor[product._id] === "black"
                          ? product.images.black.back
                          : product.images.white.back
                      }
                      alt={`Back view of ${product.title}`}
                      className="md:absolute inset-0 w-full h-full object-cover opacity-0 transition-opacity duration-[0.9s] md:hover:opacity-100"
                    />
                    {product.sale && countdowns[product._id] && (
                      <div className="absolute bottom-9 md:bottom-0 left-0 w-full bg-white flex items-center justify-center text-center md:group-hover:top-full md:group-hover:hidden duration-300 ">
                        <span>
                          <p className="font-semibold">
                            {countdowns[product._id].days}
                          </p>
                          <p className="opacity-60 font-semibold text-xs">
                            {t("days")}
                          </p>
                        </span>
                        <span className="mx-2">:</span>
                        <span>
                          <p className="font-semibold">
                            {countdowns[product._id].hours}
                          </p>
                          <p className="opacity-60 font-semibold text-xs">
                            {t("hours")}
                          </p>
                        </span>
                        <span className="mx-2">:</span>
                        <span>
                          <p className="font-semibold">
                            {countdowns[product._id].minutes}
                          </p>
                          <p className="opacity-60 font-semibold text-xs">
                            {t("minutes")}
                          </p>
                        </span>
                        <span className="mx-1">:</span>
                        <span>
                          <p className="font-semibold">
                            {countdowns[product._id].seconds}
                          </p>
                          <p className="opacity-60 font-semibold text-xs">
                            {t("seconds")}
                          </p>
                        </span>
                      </div>
                    )}
                  </Link>
                  <div className="absolute  top-2 right-3 md:right-[-30px] p-1 md:opacity-0 md:group-hover:opacity-100 md:group-hover:right-3 transition-all duration-300">
                    <button
                      className={`${
                        wishList.indexOf(product._id) === -1
                          ? "bg-white"
                          : "bg-gray-400"
                      } px-3 py-1 text-xl rounded-full z-20 `}
                      // className="bg-gray-400" in case of already in wish list
                      aria-label={t("addToWishList")}
                      onClick={() => addToWishList(product)}
                      role="button"
                    >
                      ♡
                    </button>
                  </div>
                  <div className="absolute bottom-[-1px] md:bottom-0 w-full bg-opacity-75 md:opacity-0 group-hover:opacity-100 transition-opacity">
                    <button
                      className="button bg-white md:bg-black w-full py-2 md:text-white text-center hover:bg-white hover:text-black transition-all duration-300 relative overflow-hidden"
                      aria-label={t("addToCart")}
                      onClick={() => handleAddToCart(product)}
                      role="button"
                    >
                      <FontAwesomeIcon
                        icon={faShoppingCart}
                        className="hidden md:inline fontAwesome transition-opacity duration-300"
                      />
                      <span className="text md:hidden transition-opacity duration-300">
                        {t("addToCart")}
                      </span>
                      <span className="text md:hidden transition-opacity duration-300">
                        {isInCart(product._id) ? t("inCart") : t("addToCart")}
                      </span>
                    </button>
                  </div>
                </div>
                <div className="mt-4 px-3 text-center">
                  <Link
                    to={`/product/${product.slug}`}
                    state={{ product }}
                    className="block text-lg font-semibold hover:text-green-600 transition-colors capitalize"
                    aria-label={`View details for ${product.title}`}
                  >
                    {product.title}
                  </Link>
                  <div
                    className={`flex justify-center items-center gap-2 ${
                      i18n.language == "ar" ? "flex-row-reverse" : ""
                    }`}
                  >
                    <p className="text-lg font-semibold">
                      {product.price} {t("cartPage.unit")}
                    </p>
                    {product.sale && (
                      <del className="text-gray-600 font-semibold text-xs">
                        {product.price - product.sale.value || 1}{" "}
                        {t("cartPage.unit")}
                      </del>
                    )}
                    {product.discount && (
                      <del className="text-gray-600 font-semibold text-xs">
                        {product.price - product.discount.value || 0}{" "}
                        {t("cartPage.unit")}
                      </del>
                    )}
                  </div>
                  <div className="flex gap-2 mt-2 justify-center">
                    {colors.map((color) => (
                      <button
                        key={color}
                        className={`w-6 h-6 rounded-full border-2 ${
                          selectedColor[product._id] === color
                            ? "border-black"
                            : "border-gray-300"
                        }`}
                        style={{ backgroundColor: color }}
                        aria-label={color}
                        onClick={() => handleColorChange(product._id, color)}
                        role="button"
                      />
                    ))}
                  </div>
                </div>
              </div>
            ))}
      </div>
    </section>
  );
};

export default FeaturedProducts;
