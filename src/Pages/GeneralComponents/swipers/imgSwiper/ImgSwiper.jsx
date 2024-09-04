import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import {
  EffectCoverflow,
  Pagination,
  Navigation,
  Autoplay,
} from "swiper/modules";
import "swiper/css";
import "swiper/css/effect-coverflow";
import "swiper/css/pagination";
import "./custom.module.css";


import ProductImg from "./ProductImg";

 const sliderSettings = {
  effect: "coverflow",
  grabCursor: true,
  centeredSlides: true,
  loop: true,
  slidesPerView: "auto",
  coverflowEffect: {
    rotate: 0,
    stretch: 0,
    depth: 100,
    modifier: 2.5,
  },
  autoplay: {
    delay: 2000,
    disableOnInteraction: true,
    // pauseOnMouseEnter: true,
  },
  pagination: { el: ".swiper-pagination", clickable: true },
  navigation: {
    nextEl: ".swiper-button-next",
    prevEl: ".swiper-button-prev",
  },
  modules: [EffectCoverflow, Pagination, Navigation, Autoplay],
};


const ImgSwiper = ({products}) => {
  return (
    <Swiper {...sliderSettings} className="swiper_container">
      {products.map((product, ind) => (
        <SwiperSlide key={ind} className="swiper-slide">
          <ProductImg product={product} />
        </SwiperSlide>
      ))}
    </Swiper>
  );
};

export default ImgSwiper;

