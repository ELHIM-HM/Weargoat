import React, { useState, useEffect, useRef } from "react";
import { useTranslation } from "react-i18next";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faArrowRight, faArrowLeft } from "@fortawesome/free-solid-svg-icons";
import { LazyLoadImage } from "react-lazy-load-image-component";
import { useDispatch } from "react-redux";
import {
  setCategory,
  setCollections,
  setType,
} from "../../../Admin/api/productSlice";
import usePageNavigation from "../../../Hooks/usePageNavigation";

const HeaderHero = () => {
  const { t, i18n } = useTranslation();
  const [currentSlide, setCurrentSlide] = useState(0);
  const totalSlides = 4;
  const dispatch = useDispatch();
  const { handleScroll, handleNavigation } = usePageNavigation();
  const slideInterval = useRef(null); // Use ref to store interval

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % totalSlides);
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + totalSlides) % totalSlides);
  };

  const resetTimer = () => {
    clearInterval(slideInterval.current);
    slideInterval.current = setInterval(() => {
      nextSlide();
    }, 3000);
  };

  useEffect(() => {
    // Start the slide timer
    slideInterval.current = setInterval(() => {
      nextSlide();
    }, 3000);

    return () => clearInterval(slideInterval.current);
  }, []);

  // When user clicks next or prev, reset the timer
  const handleNextSlide = () => {
    nextSlide();
    resetTimer();
  };

  const handlePrevSlide = () => {
    prevSlide();
    resetTimer();
  };

  const slides = [
    {
      title: t("headerHero.slide1.title"),
      image:
        "https://res.cloudinary.com/dtiidnqcq/image/upload/f_auto,q_auto/v1729426177/headerImg5_h91acj.avif",
      promoText: t("headerHero.slide1.promoText"),
      buttonText: t("headerHero.slide1.buttonText"),
      buttonUrl: "Cars T-shirt", // Static URL
      slug: "porche-911-gt3-rs-cars-vrbcuDklE",
    },
    {
      title: t("headerHero.slide2.title"),
      image:
        "https://res.cloudinary.com/dtiidnqcq/image/upload/f_auto,q_auto/v1729426177/headerImg6_nkhmuz.avif",
      promoText: t("headerHero.slide2.promoText"),
      buttonText: t("headerHero.slide2.buttonText"),
      buttonUrl: "/shop/black-white",
      slug: "porsche-gt3-rs-cars",
    },
    {
      title: t("headerHero.slide3.title"),
      image:
        "https://res.cloudinary.com/dtiidnqcq/image/upload/f_auto,q_auto/v1729426177/headerImg7_xgrujw.avif",
      promoText: t("headerHero.slide3.promoText"),
      buttonText: t("headerHero.slide3.buttonText"),
      buttonUrl: "/shop/black-white",
      slug: "porsche-911-gt3-rs-cars",
    },
    {
      title: t("headerHero.slide4.title"),
      image:
        "https://res.cloudinary.com/dtiidnqcq/image/upload/f_auto,q_auto/v1729426177/headerImg8_ve50io.avif",
      promoText: t("headerHero.slide4.promoText"),
      buttonText: t("headerHero.slide4.buttonText"),
      buttonUrl: "/shop/black-white",
      slug: "mercedes-190e-cars",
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

  return (
    <section
      className="relative overflow-hidden h-[700px] sm:h-screen hoverEffect text-white"
      aria-labelledby="hero-title"
    >
      <button
        onClick={prevSlide}
        aria-label={t("headerHero.prevSlide")}
        className="buttonSlide absolute top-1/2 left-5 mt-10  px-5 text-sm md:text-xl border border-white md:border-black text-white md:text-black hover:text-[#a5a4a4] md:hover:border-transparent md:hover:bg-white rounded-full p-4 transition-all duration-[0.9s] md:hidden z-30"
      >
        <FontAwesomeIcon icon={faArrowLeft} />
      </button>
      <button
        onClick={nextSlide}
        aria-label={t("headerHero.nextSlide")}
        className="buttonSlide absolute top-1/2 right-5 mt-10 px-5 text-sm md:text-xl border  border-white md:border-black text-white md:text-black hover:text-[#a5a4a4] md:hover:border-transparent md:hover:bg-white rounded-full p-4 transition-all duration-300 md:hidden z-30"
      >
        <FontAwesomeIcon icon={faArrowRight} />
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
            <div className="w-full h-full relative">
              <LazyLoadImage
                className="w-full h-full object-cover object-left md:object-center "
                src={slide.image}
                alt={t("headerHero.altText", { title: slide.title })}
                width="auto"
                height="auto"
              />
              <div className="absolute inset-0 bg-black opacity-55 sm:opacity-0"></div>
            </div>
            <div className="absolute top-[40%] md:top-1/3 left-1/2 -translate-x-1/2 text-center w-full ">
              <div
                className={`overflow-hidden transition-all duration-500 ease-in-out ${
                  index === currentSlide
                    ? "translate-y-0 opacity-100 z-10"
                    : "translate-y-full opacity-0 z-0"
                }`}
              >
                <p className="text-base sm:text-lg md:text-xl font-medium text-[#a5a4a4]">
                  {slide.promoText}
                </p>
              </div>
              <div
                className={`overflow-hidden md:my-12 transition-all duration-500 ease-in-out delay-100 md:pb-4 ${
                  index === currentSlide
                    ? "translate-y-0 opacity-100 z-10"
                    : "translate-y-full opacity-0 z-0"
                }`}
              >
                <h2 className="text-3xl sm:text-5xl md:text-6xl text-wrap font-bold">
                  {formatTitle(slide.title)}
                </h2>
              </div>
              <div
                className={`overflow-hidden transition-all duration-500 ease-in-out delay-200 ${
                  index === currentSlide
                    ? "translate-y-0 opacity-100 z-10"
                    : "translate-y-full opacity-100 z-0"
                }`}
              >
                <button
                  onClick={() =>
                    handleNavigation(`product/${slide.slug}`, () =>
                      import("../../Product/Product")
                    )
                  }
                  className={`mt-6 px-6 py-2 border cursor-pointer border-[#a5a4a4] text-gray-300 text-base rounded hover:border-black hover:text-black transition-all duration-[0.9s] ${
                    index === currentSlide ? "z-10" : "z-0"
                  }`}
                  aria-label={t("categories.trendingTshirts.buttonText", { title: slide.title })}
                >
                  {t("categories.trendingTshirts.buttonText")}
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
