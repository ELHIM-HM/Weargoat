import React, { useState, useEffect } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import Cart from "../../Cart";

import { Pagination, Navigation, Autoplay } from "swiper/modules";

import "swiper/css";
import "swiper/css/pagination";
import ProductItem from "../../../Shop/Components/ShopComp/ProductItem";
import { useTranslation } from "react-i18next";

const CartSwiper = ({ products, reverse = false }) => {
  const [selectedColor, setSelectedColor] = useState({});
  const { i18n } = useTranslation();
  const [swiperKey, setSwiperKey] = useState(0);

  useEffect(() => {
    // Force reinitialization of Swiper when the language changes
    setSwiperKey((prevKey) => prevKey + 1);
  }, [i18n.language]);

  const handleColorChange = (productId, color) => {
    setSelectedColor((prevState) => ({
      ...prevState,
      [productId]: color,
    }));
  };
  const sliderSettings = {
    loop: true,
    spaceBetween: 30,
    slidesPerView: 1,
    breakpoints: {
      600: {
        slidesPerView: 2,
      },
      750: {
        slidesPerView: 3,
      },
      1100: {
        slidesPerView: 4,
      },
    },

    autoplay: {
      delay: 2000,
      disableOnInteraction: true,
      // pauseOnMouseEnter: true,
      reverseDirection: reverse,
    },

    modules: [Pagination, Navigation, Autoplay],
  };
  return (
    <div
      style={{
        direction: i18n.language === "ar" ? "rtl" : "ltr", // Set direction explicitly via inline CSS
      }}
    >
      <Swiper key={swiperKey} {...sliderSettings}>
        {products?.map((product, index) => (
          <SwiperSlide key={index}>
            <ProductItem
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
          </SwiperSlide>
        ))}
      </Swiper>
    </div>
  );
};

export default CartSwiper;
