import React, { useState, useEffect } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faShoppingCart } from "@fortawesome/free-solid-svg-icons";
import { Link, useParams } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { useDispatch, useSelector } from "react-redux";
import { addToCart } from "../../../../Admin/api/cart/cartSlice";
import {
  addToWish,
  removeFromWish,
} from "../../../../Admin/api/wishs/wishSlice";
import { LazyLoadImage } from "react-lazy-load-image-component";
import addCloudinaryTransformation from "../../../../utils/transformImageUrl";

const ProductItem = ({ product, selectedColor, handleColorChange }) => {
  const { t, i18n } = useTranslation();
  const [countdown, setCountdown] = useState(null);
  const dispatch = useDispatch();
  const { wishList } = useSelector((state) => state.wishList);
  const { cartList } = useSelector((state) => state.cartList);
  const { lng } = useParams();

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
      category: product.category,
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

  useEffect(() => {
    if (product.sale) {
      const calculateRemainingTime = (totalSeconds) => {
        const days = Math.floor(totalSeconds / (24 * 60 * 60));
        const hours = Math.floor((totalSeconds % (24 * 60 * 60)) / (60 * 60));
        const minutes = Math.floor((totalSeconds % (60 * 60)) / 60);
        const seconds = Math.floor(totalSeconds % 60);
        return { days, hours, minutes, seconds, total: totalSeconds };
      };

      const updateCountdown = () => {
        setCountdown((prevCountdown) => {
          if (prevCountdown && prevCountdown.total > 0) {
            const newTotal = prevCountdown.total - 1;
            return calculateRemainingTime(newTotal);
          }
          return prevCountdown;
        });
      };

      const updatedDateObj = new Date(product.updatedAt);
      const now = new Date();

      // Total offer period in seconds (75 hours)
      const totalOfferSeconds = product.sale?.day
        ? product.sale?.day * 60 * 60
        : 91 * 60 * 60;

      // Calculate the time elapsed in milliseconds
      const elapsedMs = now - updatedDateObj;

      // Convert elapsed time to seconds
      const elapsedSeconds = Math.floor(elapsedMs / 1000);

      // Calculate the remaining time in seconds
      const remainingSeconds = Math.max(0, totalOfferSeconds - elapsedSeconds); // Ensuring it doesn't go negative

      setCountdown(calculateRemainingTime(remainingSeconds)); // 40 hours in seconds

      // Update countdown every second
      const timer = setInterval(updateCountdown, 1000);

      // Cleanup on component unmount
      return () => clearInterval(timer);
    }
  }, [product.sale]);

  const isInCart = (id) => {
    return cartList.some((item) => item.product === id);
  };

  return (
    <div
      key={product._id}
      className="relative group overflow-hidden rounded-xl shadow-lg md:hover:shadow-lg  pb-6 md:pb-2 md:hover:pb-4 md:hover:px-2 transition-all duration-[0.9s]"
    >
      <div
        className="relative"
        aria-label={`View details for ${product.title}`}
      >
        {product.type === "discount" && (
          <span className="absolute top-2 left-2 bg-red-500 text-white text-xs px-3 py-1 z-10">
            {t("discount")}
          </span>
        )}
        {product.type === "sale" && (
          <span className="absolute top-2 left-2 bg-green-500 text-white text-xs px-3 py-1 z-10">
            {t("sale")}
          </span>
        )}
        {product.type === "new" && (
          <span className="absolute top-2 left-2 bg-blue-500 text-white text-xs px-3 py-1 z-10">
            {t("new")}
          </span>
        )}
        {product.type === "trend" && (
          <span className="absolute top-2 left-2 bg-orange-500 text-white text-xs px-3 py-1 z-10">
            {t("trend")}
          </span>
        )}
        <Link
          className="block relative w-full  aspect-square h-[400px]"
          onClick={() => {
            window.scrollTo(0, 0);
          }}
          to={`/${lng}/product/${product.slug}`}
          state={{ product }}
        >
          <LazyLoadImage
            src={
              selectedColor[product._id] === "black"
                ? addCloudinaryTransformation(
                    product.images.black.back,
                    "q_auto,f_auto"
                  )
                : addCloudinaryTransformation(
                    product.images.white.back,
                    "q_auto,f_auto"
                  )
            }
            alt={`Front view of ${product.title}`}
            className="absolute inset-0 w-full rounded-xl h-full object-cover transition-opacity duration-[0.9s] "
            style={{
              filter: "blur(50px)",
              backgroundColor: "#B3B3B3", // Add a light background color or a close match to avoid white
              transition: "filter 0.5s ease-out, opacity 0.5s ease-in",
            }}
            onLoad={(e) => {
              e.target.style.filter = "none"; // Remove blur when image is fully loaded
              e.target.style.opacity = 1; // Ensure smooth opacity transition
            }}
            width="auto"
            height="auto"
            placeholderSrc={
              selectedColor[product._id] === "black"
                ? addCloudinaryTransformation(
                    product.images.black.back,
                    "q_1,w_20,e_blur:200"
                  )
                : addCloudinaryTransformation(
                    product.images.white.back,
                    "q_1,w_20,e_blur:200"
                  )
            }
            effect="opacity"
          />
          <LazyLoadImage
            src={
              selectedColor[product._id] === "black"
                ? addCloudinaryTransformation(
                    product.images.black.front,
                    "q_auto,f_auto"
                  )
                : addCloudinaryTransformation(
                    product.images.white.front,
                    "q_auto,f_auto"
                  )
            }
            alt={`Back view of ${product.title}`}
            className="md:absolute inset-0 w-full rounded-xl h-full object-cover opacity-0 transition-opacity duration-[0.9s] md:hover:opacity-100"
            width="auto"
            height="auto"
          />

          {product.sale && countdown && (
            <div className="absolute bottom-9 mb-1 md:mb-0 md:bottom-0 left-0 w-full  bg-white flex items-center justify-center text-center md:group-hover:top-full md:group-hover:hidden duration-300">
              <span>
                <p className="font-semibold">{countdown.days}</p>
                <p className="opacity-60 font-semibold text-xs">{t("days")}</p>
              </span>
              <span className="mx-2">:</span>
              <span>
                <p className="font-semibold">{countdown.hours}</p>
                <p className="opacity-60 font-semibold text-xs">{t("hours")}</p>
              </span>
              <span className="mx-2">:</span>
              <span>
                <p className="font-semibold">{countdown.minutes}</p>
                <p className="opacity-60 font-semibold text-xs">
                  {t("minutes")}
                </p>
              </span>
              <span className="mx-1">:</span>
              <span>
                <p className="font-semibold">{countdown.seconds}</p>
                <p className="opacity-60 font-semibold text-xs">
                  {t("seconds")}
                </p>
              </span>
            </div>
          )}
        </Link>
        <div className="absolute top-2 right-3 md:right-[-30px] p-1 md:opacity-0 md:group-hover:opacity-100 md:group-hover:right-3 transition-all duration-300">
          <button
            className={` ${
              wishList.indexOf(product._id) === -1 ? "bg-white" : "bg-gray-400"
            } px-3 py-1 text-xl rounded-full z-20`}
            // className="bg-gray-400" in case of already in whish list
            aria-label={t("addToWishList")}
            onClick={() => addToWishList(product)}
            role="button"
          >
            ♡
          </button>
        </div>
        <div className="absolute bottom-[-1px]   md:bottom-0 w-full bg-opacity-75 md:opacity-0 group-hover:opacity-100 transition-opacity">
          <button
            className="button bg-black text-white rounded-b-xl  border-t-0 border font-semibold  md:bg-black w-full py-2 md:text-white text-center hover:bg-white hover:text-black transition-all duration-300 relative overflow-hidden"
            aria-label={t("addToCart")}
            onClick={() => {
              handleAddToCart(product);
            }}
          >
            <span className="text md:hidden transition-opacity duration-300">
              {isInCart(product._id) ? t("inCart") : t("addToCart")}
            </span>

            <FontAwesomeIcon
              icon={faShoppingCart}
              className="hidden md:inline fontAwesome transition-opacity duration-300"
            />
          </button>
        </div>
      </div>
      <div className="mt-2 text-center">
        <Link
          onClick={() => {
            window.scrollTo(0, 0);
          }}
          to={`/${lng}/product/${product.slug}`}
          className="block"
          state={{ product }}
        >
          <h3 className="text-lg font-semibold capitalize">{product.title}</h3>
        </Link>
        <div
          className={`flex justify-center items-center gap-2 ${
            i18n.language == "ar" ? "flex-row-reverse" : ""
          }`}
        >
          <p className="text-gray-700 font-semibold">
            {product?.sale?.value
              ? product.price - product?.sale?.value
              : product.discount?.value
              ? product.price - product?.discount?.value
              : product.price}
            {t("cartPage.unit")}
          </p>
          {product.sale && (
            <del className="text-gray-600 font-semibold text-xs">
              {product.price || 1} {t("cartPage.unit")}
            </del>
          )}
          {product.discount && (
            <del className="text-gray-600 font-semibold text-xs">
              {product.price || 1} {t("cartPage.unit")}
            </del>
          )}
        </div>
        <div className="flex justify-center mt-2">
          <div
            className={`h-6 w-6 rounded-full bg-white mx-1 border-2 border-solid transition-all duration-300 hover:scale-105 hover:shadow-md cursor-pointer`}
            aria-label={`Color option: white`}
            onClick={() => handleColorChange(product._id, "white")}
          ></div>
          <div
            className={`h-6 w-6 rounded-full bg-black mx-1 border-2 border-solid transition-all duration-300 hover:scale-105 hover:shadow-md cursor-pointer`}
            aria-label={`Color option: black`}
            onClick={() => handleColorChange(product._id, "black")}
          ></div>
        </div>
      </div>
    </div>
  );
};

export default ProductItem;
