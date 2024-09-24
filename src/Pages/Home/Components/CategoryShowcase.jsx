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
        "https://res.cloudinary.com/dtiidnqcq/image/upload/v1726152530/customimg_eeejaq.avif",
      className: "col-span-2 row-span-1 md:col-span-3 md:row-span-2",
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
        "https://res.cloudinary.com/dtiidnqcq/image/upload/v1726152530/t-shirtImg_bkbfys.avif",
      className: "col-span-2 row-span-2 md:col-span-3 md:row-span-4",
    },

    {
      page: "shop",
      element: "shop-display",
      category: { en: "", ar: "", fr: "" },
      type: "",
      collections: { en: "anime", ar: "أنيمي", fr: "animé" },
      title: t("categories.caps.title"),
      subtitle: t("categories.caps.subtitle"),
      buttonText: t("categories.caps.buttonText"),
      image:
        "https://res.cloudinary.com/dtiidnqcq/image/upload/v1726418648/WhatsApp_Image_2024-09-15_at_17.34.55_814477b0_lwun5b.avif",
      className: "col-span-1 row-span-1 md:col-span-1 md:row-span-2",
    },
    {
      page: "shop",
      element: "shop-display",
      category: { en: "", ar: "", fr: "" },
      type: "",
      collections: { en: "cars", ar: "سيارات", fr: "voitures" },
      title: t("categories.animeTshirts.title"),
      subtitle: t("categories.animeTshirts.subtitle"),
      buttonText: t("categories.animeTshirts.buttonText"),
      image:
        "https://res.cloudinary.com/dtiidnqcq/image/upload/v1726327691/bella-canvas-tee-mockup-featuring-a-customizable-background-m30854_zucltw.avif",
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

    scrollToSection(page, element,800,0);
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
                className="w-full h-full object-cover rounded transition-transform duration-[0.5s] group-hover:scale-110"
                src={category.image}
                alt={category.title}
              />
              <div className="absolute inset-0 bg-black bg-opacity-40 flex flex-col items-center justify-center p-4 transition-opacity duration-300 opacity-100 group-hover:opacity-90">
                <h2 className="mb-2 text-white text-lg md:text-2xl lg:text-3xl font-bold text-center">
                  {category.title}
                </h2>

                <p className="text-gray-300 text-sm md:text-sm lg:text-base mb-4 text-center">
                  {category.subtitle}
                              
                </p>
                <button
                  className="md:border md:border-[#a5a4a4] xs:text-[10px] bg-black sm:bg-transparent text-white sm:text-gray-300 py-1 px-3 md:py-2 md:px-4 rounded md:rounded-full text-sm md:text-base font-semibold transition-all duration-[0.9s] md:hover:bg-black md:hover:text-white"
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
