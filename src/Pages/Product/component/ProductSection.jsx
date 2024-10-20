import React, { useState } from "react";
import { useTranslation } from "react-i18next";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faShoppingCart, faHeart } from "@fortawesome/free-solid-svg-icons";
import ImageGallery from "./ImageGallery";
import { useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { addToWish, removeFromWish } from "../../../Admin/api/wishs/wishSlice";
import { addToCart } from "../../../Admin/api/cart/cartSlice";
import usePageNavigation from "../../../Hooks/usePageNavigation";

const ProductSection = ({ product, displayProductDescription }) => {
  const { t, i18n } = useTranslation();
  const [selectedColor, setSelectedColor] = useState("Black");
  const [fit, setFit] = useState("normal");
  const [selectedSize, setSelectedSize] = useState("M");
  const { wishList } = useSelector((state) => state.wishList);
  const { cartList } = useSelector((state) => state.cartList);
  const { handleNavigation } = usePageNavigation();

  const [quantity, setQuantity] = useState(1);
  const dispatch = useDispatch();

  const isExistInWishList = (id) => {
    return wishList.indexOf(id) !== -1;
  };

  const handelCircleClick = (color) => {
    setSelectedColor(color);
  };

  const handelFitClick = (type) => {
    setFit(type);
  };

  const handelSizeClick = (size) => {
    setSelectedSize(size);
  };

  const increaseQuantity = () => setQuantity(quantity + 1);
  const decreaseQuantity = () => {
    if (quantity > 1) {
      setQuantity(quantity - 1);
    }
  };

  const handleBuyNowClick = async (product) => {
    handleAddToCart(product);
    await handleNavigation("cart", () => import("../../Cart/Cart"));
  };

  const handleAddToCart = (product) => {
    let productPrice = product.price;

    if (product?.sale?.value) {
      productPrice = product.price - product?.sale?.value;
    }

    if (product?.discount?.value) {
      productPrice = product.price - product?.discount?.value;
    }
    const obj = {
      product: product._id,
      black: product.images.black.front,
      white: product.images.white.front,
      title: product.title,
      price: productPrice,
      color: selectedColor.toLowerCase(),
      category: product.category,
      size: selectedSize,
      fit: fit.toLowerCase(),
      quantity: quantity,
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
    <>
      <section className=" xs:sm:mt-10 container mx-auto px-4 py-8 max-w-sm xs:max-w-sm  sm:max-w-lg md:max-w-2xl  lg:max-w-[56rem]  xl:max-w-[80%]  ">
        <div className="text-center mb-14"></div>
        <div className=" flex xs:flex-col xs:gap-4  flex-row w-full lg:grid lg:grid-cols-7 ">
          <ImageGallery
            images={[
              product.images.white.front,
              product.images.white.back,
              product.images.black.front,
              product.images.black.back,
            ]}
          />

          <div className=" h-fit  w-1/3  flex flex-col    xs:w-full xs:gap-2 lg:col-span-3 lg:px-4 xl:pl-12  md:gap-1">
            <h1
              id="product-title"
              className="font-medium text-[32px] xs:text-2xl capitalize"
            >
              {product.title} {product.category}
            </h1>
            <div className="flex flex-row items-center gap-2">
              <span
                className={`border ${
                  product.inStock
                    ? "border-green-500 text-green-500"
                    : "border-red-400 text-red-400"
                } text-[12px] flex items-center  px-1`}
                aria-label={
                  product.inStock
                    ? t("productPage.inStock")
                    : t("productPage.outStock")
                }
                role="status"
              >
                {product.inStock
                  ? t("productPage.inStock")
                  : t("productPage.outStock")}
              </span>
              <span>
                {product.type === "discount" && (
                  <span className=" bg-red-500  text-white text-[12px] px-3 py-[2px]  z-10">
                    {t("discount")}
                  </span>
                )}
                {product.type === "sale" && (
                  <span className=" bg-green-500 text-white text-[12px] px-3 py-[2px]  z-10">
                    {t("sale")}
                  </span>
                )}
                {product.type === "new" && (
                  <span className=" bg-blue-500 text-white text-[12px] px-3 py-[2px]  z-10">
                    {t("new")}
                  </span>
                )}
                {product.type === "trend" && (
                  <span className=" bg-orange-500 text-white text-[12px] px-3 py-[2px]  z-10">
                    {t("trend")}
                  </span>
                )}
              </span>
            </div>

            {/* ============= Price ============ */}
            <div
              className="flex flex-row gap-1 items-center font-semibold"
              aria-labelledby="product-price"
            >
              <span id="product-price" className="text-[28px]">
                {product?.sale?.value
                  ? product.price - product.sale?.value
                  : product?.discount?.value
                  ? product.price - product.discount?.value
                  : product.price}
              </span>
              <span className="text-[18px] pt-2">{t("cartPage.unit")}</span>
              {product.sale ||
                (product.discount && (
                  <del className="text-gray-600 font-semibold text-xl mt-2 ml-2">
                    {product.price || 1} {t("cartPage.unit")}
                  </del>
                ))}
              {/* <span className="text-[21px] text-[#808080]">200$ old</span> */}
            </div>

            {/* ============= Description ============ */}
            <div className="mb-2">
              <p
                className="text-gray-600"
                aria-describedby="product-description "
              >
                {displayProductDescription}
              </p>
            </div>

            {/* ============= Color ============ */}
            <fieldset
              className="flex flex-col gap-2"
              aria-labelledby="color-selection"
            >
              <legend
                id="color-selection"
                className="text-[18px] font-semibold"
              >
                {t("productPage.color")}:{" "}
                <span className="font-normal text-[16px] capitalize">
                  {selectedColor === "black"
                    ? t("cartPage.black")
                    : t("cartPage.white")}
                </span>
              </legend>
              <div className="flex space-x-2 items-center h-8">
                <button
                  onClick={() => handelCircleClick("black")}
                  className={`w-6 h-6 rounded-full border-2 ${
                    i18n.language == "ar" ? "ml-1" : ""
                  } cursor-pointer transition-all duration-300 ease-in-out`}
                  style={{ backgroundColor: "black" }}
                  aria-label={t("productPage.color") + " black"}
                />
                <button
                  onClick={() => handelCircleClick("white")}
                  className={`w-6 h-6 rounded-full cursor-pointer border-2 transition-all duration-300 ease-in-out `}
                  style={{ backgroundColor: "white" }}
                  aria-label={t("productPage.color") + " white"}
                />
              </div>
            </fieldset>

            {/* ============= Fit ============ */}
            <div
              className={`flex flex-row gap-2 items-center ${
                product.category === "Hoodie" ? "hidden" : ""
              }`}
              aria-labelledby="fit-selection"
            >
              <span id="fit-selection" className="text-[18px] font-semibold">
                {t("productPage.fit")}:
              </span>
              <span className="text-[18px] capitalize">
                {fit === "normal"
                  ? t("productPage.normalFit")
                  : t("productPage.oversizeFit")}
              </span>
            </div>
            <div
              className={`flex flex-row ${
                product.category === "Hoodie" ? "hidden" : ""
              }`}
              role="group"
              aria-labelledby="fit-options"
            >
              <legend id="fit-options" className="sr-only">
                Fit options
              </legend>
              <button
                onClick={() => handelFitClick("normal")}
                className={`text-gray-900 bg-white border-2 hover:border-gray-500 font-medium rounded-lg text-sm p-2 me-2 mb-2 cursor-pointer ${
                  fit === "normal" ? "border-black" : "border-gray-300"
                } transition-all duration-300 ease-in-out`}
                aria-pressed={fit === "normal"}
                aria-label="Select normal fit"
              >
                {t("productPage.normalFit")}
              </button>
              <button
                onClick={() => handelFitClick("oversize")}
                className={`text-gray-900 bg-white border-2 hover:border-black font-medium rounded-lg text-sm p-2 me-2 mb-2 cursor-pointer ${
                  fit === "oversize" ? "border-black" : "border-gray-300"
                } transition-all duration-300 ease-in-out`}
                aria-pressed={fit === "oversize"}
                aria-label="Select oversize fit"
              >
                {t("productPage.oversizeFit")}
              </button>
            </div>

            {/* ============= Size ============ */}
            <div
              className="flex flex-col gap-2"
              aria-labelledby="size-selection"
            >
              <span id="size-selection" className="text-[18px] font-semibold">
                {t("productPage.size")}:{" "}
                <span className="font-normal text-[16px]">{selectedSize}</span>
              </span>
              <div
                className="flex space-x-2 items-center xs:grid xs:grid-cols-5"
                role="group"
                aria-labelledby="size-options"
              >
                <legend id="size-options" className="sr-only">
                  {t("productPage.size")}:{" "}
                </legend>
                <button
                  onClick={() => handelSizeClick("S")}
                  className={`text-gray-900 bg-white border-2 hover:border-black font-medium rounded-lg text-sm py-2 px-3 mb-2 cursor-pointer ${
                    selectedSize === "S" ? "border-black" : "border-gray-300"
                  } transition-all duration-300 ease-in-out`}
                  aria-pressed={selectedSize === "S"}
                  aria-label="Select size S"
                >
                  S
                </button>
                <button
                  onClick={() => handelSizeClick("M")}
                  className={`text-gray-900 bg-white border-2 hover:border-black font-medium rounded-lg text-sm p-2 px-4 mb-2 cursor-pointer ${
                    selectedSize === "M" ? "border-black" : "border-gray-300"
                  } transition-all duration-300 ease-in-out`}
                  aria-pressed={selectedSize === "M"}
                  aria-label="Select size M"
                >
                  M
                </button>
                <button
                  onClick={() => handelSizeClick("L")}
                  className={`text-gray-900 bg-white border-2 hover:border-black font-medium rounded-lg text-sm p-2 px-4 mb-2 cursor-pointer ${
                    selectedSize === "L" ? "border-black" : "border-gray-300"
                  } transition-all duration-300 ease-in-out`}
                  aria-pressed={selectedSize === "L"}
                  aria-label="Select size L"
                >
                  L
                </button>
                <button
                  onClick={() => handelSizeClick("XL")}
                  className={`text-gray-900 bg-white border-2 hover:border-black font-medium rounded-lg text-sm p-2 px-4 mb-2 cursor-pointer ${
                    selectedSize === "XL" ? "border-black" : "border-gray-300"
                  } transition-all duration-300 ease-in-out`}
                  aria-pressed={selectedSize === "XL"}
                  aria-label="Select size XL"
                >
                  XL
                </button>
                <button
                  onClick={() => handelSizeClick("2XL")}
                  className={`text-gray-900 bg-white border-2 hover:border-black font-medium rounded-lg text-sm p-2 px-4 mb-2 cursor-pointer ${
                    selectedSize === "2XL" ? "border-black" : "border-gray-300"
                  } transition-all duration-300 ease-in-out`}
                  aria-pressed={selectedSize === "2XL"}
                  aria-label="Select size 2XL"
                >
                  2XL
                </button>
                <button
                  onClick={() => handelSizeClick("3XL")}
                  className={`text-gray-900 ${
                    product.category === "Hoodie" ? "hidden" : ""
                  } bg-white border-2 hover:border-black font-medium rounded-lg text-sm py-2 px-3 mb-2 cursor-pointer ${
                    selectedSize === "3XL" ? "border-black" : "border-gray-300"
                  } transition-all duration-300 ease-in-out`}
                  aria-pressed={selectedSize === "3XL"}
                  aria-label="Select size 3XL"
                >
                  3XL
                </button>
                <button
                  onClick={() => handelSizeClick("4XL")}
                  className={`text-gray-900 ${
                    product.category === "Hoodie" ? "hidden" : ""
                  } bg-white border-2 hover:border-black font-medium rounded-lg text-sm py-2 px-3 mb-2 cursor-pointer ${
                    selectedSize === "4XL" ? "border-black" : "border-gray-300"
                  } transition-all duration-300 ease-in-out`}
                  aria-pressed={selectedSize === "4XL"}
                  aria-label="Select size 4XL"
                >
                  4XL
                </button>
                <button
                  onClick={() => handelSizeClick("5XL")}
                  className={`text-gray-900 ${
                    product.category === "Hoodie" ? "hidden" : ""
                  } bg-white border-2 hover:border-black font-medium rounded-lg text-sm py-2 px-3 mb-2 cursor-pointer ${
                    selectedSize === "5XL" ? "border-black" : "border-gray-300"
                  } transition-all duration-300 ease-in-out`}
                  aria-pressed={selectedSize === "5XL"}
                  aria-label="Select size 5XL"
                >
                  5XL
                </button>
              </div>
            </div>

            {/* ============= Quantity + Buy It Now ============ */}
            <div className="flex flex-col gap-2">
              <label
                htmlFor="quantity-input"
                className="block text-[18px] font-semibold"
              >
                {t("productPage.quantity")} :
              </label>

              <div
                className="flex flex-row items-center gap-4"
                role="group"
                aria-labelledby="quantity-controls"
              >
                <legend id="quantity-controls" className="sr-only">
                  Quantity controls
                </legend>
                <div className="flex items-center max-w-[7rem] rounded-full">
                  <button
                    type="button"
                    id="decrement-button"
                    onClick={decreaseQuantity}
                    aria-label="Decrease quantity"
                    className={`${
                      i18n.language === "ar"
                        ? "border-l-0 rounded-r-lg"
                        : "border-r-0 rounded-l-lg"
                    }  bg-white border  border-gray-300 p-3 h-11 md:hover:bg-gray-100 md:focus:ring-2 md:focus:ring-gray-100 md:focus:outline-none `}
                  >
                    <svg
                      className="w-3 h-3 text-gray-900 dark:text-black"
                      aria-hidden="true"
                      xmlns="http://www.w3.org/2000/svg"
                      fill="none"
                      viewBox="0 0 18 2"
                    >
                      <path
                        stroke="currentColor"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth="2"
                        d="M1 1h16"
                      />
                    </svg>
                  </button>
                  <input
                    type="text"
                    id="quantity-input"
                    value={quantity}
                    readOnly
                    aria-label="Quantity"
                    className="bg-white border-y border-gray-300 h-11 text-center text-gray-900 text-sm block w-full py-2.5"
                  />
                  <button
                    type="button"
                    id="increment-button"
                    onClick={increaseQuantity}
                    aria-label="Increase quantity"
                    className={`${
                      i18n.language === "ar"
                        ? "border-r-0 rounded-l-lg"
                        : "border-l-0 rounded-r-lg"
                    }  bg-white border  border-gray-300 p-3 h-11 md:hover:bg-gray-100 md:focus:ring-2 md:focus:ring-gray-100 md:focus:outline-none `}
                  >
                    <svg
                      className="w-3 h-3 text-gray-900"
                      aria-hidden="true"
                      xmlns="http://www.w3.org/2000/svg"
                      fill="none"
                      viewBox="0 0 18 18"
                    >
                      <path
                        stroke="currentColor"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth="2"
                        d="M9 1v16M1 9h16"
                      />
                    </svg>
                  </button>
                </div>

                <button
                  onClick={() => handleAddToCart(product)}
                  aria-label={t("productPage.addToCart")}
                  className={`flex-1  border border-gray-300 rounded-lg py-3 px-1 flex items-center justify-center  hover:bg-black  hover:font-semibold hover:text-white transition-all duration-300 ease-in-out ${
                    isInCart(product._id)
                      ? "bg-black font-semibold text-white"
                      : "bg-white"
                  }`}
                >
                  <FontAwesomeIcon
                    icon={faShoppingCart}
                    className={`${i18n.language == "ar" ? "ml-1" : "mr-1"}`}
                  />
                  <span className="hidden sm:block">
                    {isInCart(product._id)
                      ? t("productPage.inCart")
                      : t("productPage.addToCart")}
                  </span>
                </button>
                <button
                  onClick={() => addToWishList(product)}
                  aria-label={
                    isExistInWishList(product._id)
                      ? t("productPage.removeFromWishlist")
                      : t("productPage.addToWishlist")
                  }
                  className={`border border-gray-300 rounded-lg p-[0.64rem] flex items-center justify-center hover:border-black ${
                    isExistInWishList(product._id) ? "bg-black text-white" : ""
                  }`}
                >
                  <FontAwesomeIcon className="text-xl" icon={faHeart} />
                </button>
              </div>
              <button
                onClick={() => handleBuyNowClick(product)}
                aria-label={t("productPage.buyItNow")}
                className="w-full bg-black text-white rounded-full py-2.5 mt-2 font-semibold tracking-wide"
              >
                {t("productPage.buyItNow")}
              </button>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default ProductSection;
