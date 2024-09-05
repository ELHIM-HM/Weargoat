import React, { useState, useEffect } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faArrowLeft, faXmark } from "@fortawesome/free-solid-svg-icons";
import { Link } from "react-router-dom";
import ProductItem from "../../Shop/Components/ShopComp/ProductItem";

import { useDispatch, useSelector } from "react-redux";
import { useGetWishListQuery } from "../../../Admin/api/usersApiSlice";
import { removeFromWish, setWish } from "../../../Admin/api/wishs/wishSlice";
import { useTranslation } from "react-i18next";

const whishInfo = () => {
  const { t, i18n } = useTranslation();

  const [selectedColor, setSelectedColor] = useState({});
  const handleColorChange = (productId, color) => {
    setSelectedColor((prevState) => ({
      ...prevState,
      [productId]: color,
    }));
  };
  const { wishLength, longWishList } = useSelector((state) => state.wishList);
  const { userId } = useSelector((state) => state.cartList);
  const dispatch = useDispatch();

  const { data, isLoading } = useGetWishListQuery(userId, {
    skip: longWishList.length === wishLength,
  });

  useEffect(() => {
    if (data) {
      dispatch(setWish(data));
    }
  }, [data]);

  console.log("user fetched wishList : ", data);
  console.log("wishlist length : ", wishLength);

  const handleRomoveFromWishs = (id) => {
    dispatch(removeFromWish(id));
  };

  return (
    <main className="xs:sm:mt-10 container mx-auto px-2 py-8 max-w-sm xs:max-w-sm sm:max-w-lg md:max-w-2xl  lg:max-w-[56rem]">
      {wishLength === 0 && (
        <section
          aria-live="polite"
          className="flex justify-center items-center flex-col h-[70vh]"
        >
          <p className="text-2xl opacity-[0.8] text-center">
            {t("wishPage.whishInfo.emptyStateMessage")}
          </p>
          <Link
            to="/shop"
            className="mt-4"
            aria-label={t("wishPage.whishInfo.backToShopButton")}
          >
            <button className="flex-1 bg-black mx-auto px-12 text-white font font-semibold border border-gray-300 rounded-lg py-[0.56rem] flex items-center justify-center space-x-2 hover:bg-white hover:text-black hover:font-semibold transition-all duration-300 ease-in-out">
              <FontAwesomeIcon
                icon={faArrowLeft}
                className={`${
                  i18n.language == "ar" ? "rotate-180 ml-4" : "mr-4"
                } `}
              />
              <span>{t("wishPage.whishInfo.backToShopButton")}</span>
            </button>
          </Link>
        </section>
      )}

      <section className="grid grid-cols-2 mt-14  md:grid-cols-3 xl:grid-cols-4 gap-4 md:gap-y-14">
        {longWishList?.map((product, index) => (
          <div key={index} className="relative">
            <ProductItem
              product={product}
              index={index}
              handleColorChange={handleColorChange}
              selectedColor={selectedColor}
              handleRomoveFromWishs={handleRomoveFromWishs}
            />

            <FontAwesomeIcon
              onClick={() => handleRomoveFromWishs(product._id, index)}
              icon={faXmark}
              size="sm"
              className="absolute groupe top-1 translate-x-2 -translate-y-2.5  right-1 cursor-pointer p-1.5 bg-white rounded-full"
            />
          </div>
        ))}
      </section>
    </main>
  );
};

export default whishInfo;
