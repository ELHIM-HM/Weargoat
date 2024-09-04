import React, { useState } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import Cart from "../../Cart";

import { Pagination, Navigation, Autoplay } from "swiper/modules";

import "swiper/css";
import "swiper/css/pagination";
import ProductItem from "../../../Shop/Components/ShopComp/ProductItem";

const CartSwiper = ({ products, reverse = false }) => {
  const [selectedColor, setSelectedColor] = useState({});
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
    <Swiper {...sliderSettings}>
      {products.map((product, ind) => (
        <SwiperSlide key={ind}>
          <ProductItem
            product={product}
            selectedColor={selectedColor}
            handleColorChange={handleColorChange}
          />
        </SwiperSlide>
      ))}
    </Swiper>
  );
};

export default CartSwiper;
