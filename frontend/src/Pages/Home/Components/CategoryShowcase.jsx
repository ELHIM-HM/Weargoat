import React from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faArrowRight } from "@fortawesome/free-solid-svg-icons";
import useScrollToSection from "../../../Hooks/useScrollToSection";
import { useTranslation } from "react-i18next";
import { useDispatch } from "react-redux";
import {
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
      page: "home",
      element: "custom",
      category: { en: "", ar: "", fr: "" },
      type: "",
      collections: { en: "", ar: "", fr: "" },
      link: "/",
      title: t("categories.customDesign.title"),
      subtitle: t("categories.customDesign.subtitle"),
      buttonText: t("categories.customDesign.buttonText"),
      image:
        "https://res.cloudinary.com/dtiidnqcq/image/upload/f_auto,q_auto/v1726152530/t-shirtImg_bkbfys.avif",
      className: "col-span-2 row-span-2 md:col-span-3 md:row-span-4 rounded-xl",
    },
    {
      page: "shop",
      element: "shop-display",
      category: { en: "t-shirt", ar: "أقمصة", fr: "t-shirt" },
      type: "",
      collections: { en: "", ar: "", fr: "" },
      title: t("categories.trendingTshirts.title"),
      subtitle: t("categories.trendingTshirts.subtitle"),
      buttonText: t("categories.trendingTshirts.buttonText"),
      image:
        "https://res.cloudinary.com/dtiidnqcq/image/upload/f_auto,q_auto/v1729426178/t-shirt_ohy4jy.avif",
      className: "col-span-2 row-span-1 md:col-span-3 md:row-span-2 rounded-xl",
    },
    {
      page: "shop",
      element: "shop-display",
      category: { en: "Hoodie", ar: "قبية", fr: "Capuche" },
      type: "",
      collections: { en: "", ar: "", fr: "" },
      title: t("categories.hoodie.title"),
      subtitle: t("categories.hoodie.subtitle"),
      buttonText: t("categories.hoodie.buttonText"),
      image:
        "https://res.cloudinary.com/dtiidnqcq/image/upload/f_auto,q_auto/v1729426177/hoodie_tihvvm.avif",
      className: "col-span-2 row-span-1 md:col-span-3 md:row-span-2 rounded-xl",
    },
  ];

  const handleButtonClick = async (
    page,
    element,
    category,
    collections,
    type
  ) => {
    if (type && type === "new") {
      dispatch(setType({ en: type, ar: "جديد", fr: "Nouveau" }));
    }
    if (type && type === "trend") {
      dispatch(setType({ en: type, ar: "رائج", fr: "Tendance" }));
    }
    if (type && type === "sale") {
      dispatch(setType({ en: type, ar: "عروض", fr: "Promotion" }));
    }
    if (type && type === "discount") {
      dispatch(setType({ en: type, ar: "خصم", fr: "Réduction" }));
    }

    if (category.en) {
      dispatch(
        setCategory({
          ar: category.ar,
          fr: category.fr,
          en: category.en,
        })
      );
    }
    if (collections.en) {
      dispatch(
        setCollections({
          ar: collections.ar,
          fr: collections.fr,
          en: collections.en,
        })
      );
    }

    if (page === "shop") {
      await handleScroll("shop", "shop-display", () =>
        import("../../Shop/Shop")
      );
    }

    scrollToSection(page, element, 800, 0);
  };

  return (
    <section className="h-full pb-8 mt-8">
      <div className="px-4 h-full lg:px-20">
        <div className="grid grid-cols-2 md:grid-cols-6 grid-rows-4 gap-4 h-[500px]">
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
              className={`group relative overflow-hidden ${category.className} transition-transform duration-[0.5s] m-0 p-0 hover:scale-[1.02]`}
              aria-label={`Category: ${category.title}`}
            >
              <LazyLoadImage
                className="w-full h-full object-cover transition-transform duration-[0.5s] group-hover:scale-110"
                src={category.image}
                alt={category.title}
              />
              <div className="absolute inset-0 bg-black bg-opacity-40 flex flex-col items-center justify-center p-4 transition-opacity duration-300 opacity-100 group-hover:opacity-90">
                <h2 className="xs:mb-1 text-white xs:text-sm text-xl md:text-2xl lg:text-3xl font-bold text-center">
                  {category.title}
                </h2>
                <p className="text-gray-300 xs:text-[10px] text-xs md:text-sm lg:text-base my-2 text-center">
                  {category.subtitle}
                </p>
                <button
                  className=" bg-black text-white md:bg-transparent md:border border-[#a5a4a4]  xs:p-1 xs:px-1.5 xs:text-[10px] md:text-white py-1 px-3 md:py-2 md:px-4 rounded text-sm md:text-base font-semibold transition-all duration-[0.9s] md:hover:bg-black md:hover:text-white"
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
