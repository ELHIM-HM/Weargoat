import React, { useState, useEffect } from "react";
import { useTranslation } from "react-i18next";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faArrowRight, faArrowLeft } from "@fortawesome/free-solid-svg-icons";
import { LazyLoadImage } from "react-lazy-load-image-component";

import { useDispatch } from "react-redux";
import useScrollToSection from "../../../Hooks/useScrollToSection";
import {
  setCategory,
  setCollections,
  setType,
} from "../../../Admin/api/productSlice";
import usePageNavigation from "../../../Hooks/usePageNavigation";

const HeaderHero = () => {
  const { t, i18n } = useTranslation();

  const [currentSlide, setCurrentSlide] = useState(0);
  const totalSlides = 3;
  const dispatch = useDispatch();
  const { handleScroll } = usePageNavigation();

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % totalSlides);
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + totalSlides) % totalSlides);
  };

  useEffect(() => {
    const timer = setInterval(() => {
      nextSlide();
    }, 3000);

    return () => clearInterval(timer);
  }, []);

  const { scrollToSection } = useScrollToSection();

  const slides = [
    {
      title: t("headerHero.slide1.title"),
      image:
        "https://res.cloudinary.com/dtiidnqcq/image/upload/v1725542131/headerAudi_1_clliii.avif",
      promoText: t("headerHero.slide1.promoText"),
      buttonText: t("headerHero.slide1.buttonText"),
      buttonUrl: "Cars T-shirt", // Static URL
      category: "t-shirt",
      collections: "cars",
      type: "",
    },
    {
      title: t("headerHero.slide2.title"),
      image:
        "https://res.cloudinary.com/dtiidnqcq/image/upload/v1725542132/animeHero_1_lqi9rz.avif",
      promoText: t("headerHero.slide2.promoText"),
      buttonText: t("headerHero.slide2.buttonText"),
      buttonUrl: "/shop/black-white",
      category: "t-shirt",
      collections: "anime",
      type: "",
    },
    {
      title: t("headerHero.slide3.title"),
      image:
        "https://res.cloudinary.com/dtiidnqcq/image/upload/v1725542131/rapHero_1_gkszjx.avif",
      promoText: t("headerHero.slide3.promoText"),
      buttonText: t("headerHero.slide3.buttonText"),
      buttonUrl: "/shop/green-yellow",
      category: "t-shirt",
      collections: "rap&music",
      type: "",
    },
  ];

  const formatTitle = (title) => {
    const [firstPart, ...rest] = title.split(" ");
    return (
      <>
        {firstPart}
        <br />
        {rest.join(" ")}
      </>
    );
  };

  const handleButtonClick = async (category, collections, type) => {
    dispatch(setType(type));
    dispatch(setCategory(category));
    dispatch(setCollections(collections));

    await handleScroll("/shop", "shop-display", () =>
      import("../../Shop/Shop")
    );
  };

  return (
    <section
      className="relative overflow-hidden h-[700px] sm:h-screen hoverEffect text-white"
      aria-labelledby="hero-title"
    >
      <button
        onClick={prevSlide}
        aria-label={t("headerHero.prevSlide")}
        className="buttonSlide  xs:opacity-30 absolute top-1/2 left-5 mt-10 border border-[#a5a4a4] text-[#a5a4a4] hover:text-black hover:bg-white rounded-full p-4 transition-all duration-[0.9s] md:hidden z-30"
      >
        <FontAwesomeIcon icon={faArrowLeft} size="xl" />
      </button>
      <button
        onClick={nextSlide}
        aria-label={t("headerHero.nextSlide")}
        className="buttonSlide xs:opacity-30 absolute top-1/2 right-5 mt-10 border border-[#a5a4a4] text-[#a5a4a4] hover:text-black hover:bg-white rounded-full p-4 transition-all duration-300 md:hidden z-30"
      >
        <FontAwesomeIcon icon={faArrowRight} size="xl" />
      </button>
      <div className="h-full">
        {slides.map((slide, index) => (
          <div
            key={index}
            className={`absolute top-0 left-0 w-full h-full transition-opacity duration-500 ease-in-out ${
              index === currentSlide ? "opacity-100 z-10" : "opacity-0 z-0"
            }`}
            aria-hidden={index !== currentSlide}
          >
            <LazyLoadImage
              className="w-full h-full object-cover object-left md:object-center "
              src={slide.image}
              alt={t("headerHero.altText", { title: slide.title })}
              width="auto"
              height="auto"
            />

            <div className="absolute top-1/3 left-1/2 -translate-x-1/2 text-center w-full">
              <div
                className={`overflow-hidden transition-all duration-500 ease-in-out ${
                  index === currentSlide
                    ? "translate-y-0 opacity-100 z-10"
                    : "translate-y-full opacity-0 z-0"
                }`}
              >
                <p className="text-base hidden sm:block sm:text-lg md:text-xl font-medium text-[#a5a4a4]">
                  {slide.promoText}
                </p>
              </div>
              <div
                className={`overflow-hidden my-12 transition-all duration-500 ease-in-out delay-100 pb-4 ${
                  index === currentSlide
                    ? "translate-y-0 opacity-100 z-10"
                    : "translate-y-full opacity-0 z-0"
                }`}
              >
                <h2 className="text-3xl hidden sm:block sm:text-5xl md:text-6xl text-wrap font-bold">
                  {formatTitle(slide.title)}
                </h2>
              </div>
              <div
                className={`overflow-hidden rounded  bg-white w-fit mx-auto py-2  mt-48 sm:mt-0 transition-all duration-500 ease-in-out delay-200 ${
                  index === currentSlide
                    ? "translate-y-0 opacity-100 z-10"
                    : "translate-y-full opacity-100 z-0"
                }`}
              >
                <button
                  onClick={() =>
                    handleButtonClick(
                      slide.category,
                      slide.collections,
                      slide.type
                    )
                  }
                  className={` px-6    cursor-pointer font-bold    text-black text-base rounded hover:border-black hover:text-black transition-all duration-[0.9s] ${
                    index === currentSlide ? "z-10" : "z-0"
                  }`}
                  aria-label={t("headerHero.shopNow", { title: slide.title })}
                >
                  {t("headerHero.shopNowButton")}
                  <FontAwesomeIcon
                    icon={faArrowRight}
                    className={`${
                      i18n.language === "ar" ? "rotate-180 mr-2 " : "ml-2 "
                    }`}
                  />
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default HeaderHero;
