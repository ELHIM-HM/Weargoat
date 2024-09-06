import React from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faArrowRight } from "@fortawesome/free-solid-svg-icons";
import useScrollToSection from "../../../Hooks/useScrollToSection";
import { useTranslation } from "react-i18next";
import { useDispatch } from "react-redux";
import {
  clearAll,
  setCategory,
  setCollections,
  setType,
} from "../../../Admin/api/productSlice";
import { LazyLoadImage } from "react-lazy-load-image-component";
import usePageNavigation from "../../../Hooks/usePageNavigation";

const CategoryShowcase = () => {
  const { scrollToSection } = useScrollToSection();
  const { t, i18n } = useTranslation();
  const dispatch = useDispatch();
  const { handleScroll } = usePageNavigation();

  const categories = [
    {
      page: "/shop",
      element: "shop-display",
      category: "t-shirt",
      type: "trend",
      collections: null,
      title: t("categories.trendingTshirts.title"),
      subtitle: t("categories.trendingTshirts.subtitle"),
      buttonText: t("categories.trendingTshirts.buttonText"),
      image:
        "https://res.cloudinary.com/dtiidnqcq/image/upload/v1725380689/TrendT-shirt_dfcahf.avif",
      className: "col-span-2 row-span-2 md:col-span-3 md:row-span-4",
    },
    {
      page: "/",
      element: "custom",
      category: "",
      type: "",
      collections: "",
      link: "/",
      title: t("categories.customDesign.title"),
      subtitle: t("categories.customDesign.subtitle"),
      buttonText: t("categories.customDesign.buttonText"),
      image:
        "https://res.cloudinary.com/dtiidnqcq/image/upload/v1725380688/customDesign_li6lgx.avif",
      className: "col-span-2 row-span-1 md:col-span-3 md:row-span-2",
    },
    {
      page: "/shop",
      element: "shop-display",
      category: "cap",
      type: "",
      collections: "",
      title: t("categories.caps.title"),
      subtitle: t("categories.caps.subtitle"),
      buttonText: t("categories.caps.buttonText"),
      image:
        "https://res.cloudinary.com/dtiidnqcq/image/upload/v1725380688/capCategoryImg_khmfyn.avif",
      className: "col-span-1 row-span-1 md:col-span-1 md:row-span-2",
    },
    {
      page: "/shop",
      element: "shop-display",
      category: "t-shirt",
      type: "",
      collections: "anime",
      title: t("categories.animeTshirts.title"),
      subtitle: t("categories.animeTshirts.subtitle"),
      buttonText: t("categories.animeTshirts.buttonText"),
      image:
        "https://res.cloudinary.com/dtiidnqcq/image/upload/v1725380688/t-shirtCatImg_gsrnxx.avif",
      className: "col-span-1 row-span-1 md:col-span-2 md:row-span-2",
    },
  ];

  const handleButtonClick = async (
    page,
    element,
    category,
    collections,
    type
  ) => {
    dispatch(setCategory(category));
    dispatch(setCollections(collections));
    dispatch(setType(type));

    if (page === "/shop") {
      await handleScroll("/shop", "shop-display", () =>
        import("../../Shop/Shop")
      );
    }

    scrollToSection(page, element);
  };

  return (
    <section className="h-screen pb-8">
      <div className="px-4 h-full lg:px-20">
        <div className="grid grid-cols-2 md:grid-cols-6 grid-rows-4 gap-4 h-full">
          {categories.map((category, index) => (
            <div
              onClick={() =>
                handleButtonClick(
                  category.page,
                  category.element,
                  category.category,
                  category.collections,
                  category.type
                )
              }
              key={index}
              className={`group relative overflow-hidden ${category.className} transition-transform duration-[0.5s] hover:scale-[1.02]`}
              aria-label={`Category: ${category.title}`}
            >
              <LazyLoadImage
                className="w-full h-full object-cover transition-transform duration-[0.5s] group-hover:scale-110"
                src={category.image}
                alt={category.title}
                width="auto"
                height="auto"
              />
              <div className="absolute inset-0 bg-black bg-opacity-40 flex flex-col items-center justify-center p-4 transition-opacity duration-300 opacity-100 group-hover:opacity-90">
                <h2 className="xs:mb-1 text-white xs:text-sm text-xl md:text-2xl lg:text-3xl font-bold mb-2 text-center">
                  {category.title}
                </h2>
                <p className="text-gray-300 xs:text-[10px] text-xs md:text-sm lg:text-base mb-4 text-center">
                  {category.subtitle}
                </p>
                <button
                  className="border border-[#a5a4a4] xs:p-1 xs:px-1.5 xs:text-[10px] text-gray-300 py-1 px-3 md:py-2 md:px-4 rounded-full text-sm md:text-base font-semibold transition-all duration-[0.9s] hover:bg-black hover:text-white"
                  aria-label={`${category.buttonText} - ${category.title}`}
                >
                  {category.buttonText}
                  <FontAwesomeIcon
                    icon={faArrowRight}
                    className={` ${
                      i18n.language === "ar" ? "rotate-180 mr-2" : "ml-2"
                    }`}
                  />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default CategoryShowcase;
