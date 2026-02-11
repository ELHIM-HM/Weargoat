import React, { useEffect, useState } from "react";

import { useTranslation } from "react-i18next";

import Spinner from "../../GeneralComponents/Spinner";
import useScrollToSection from "../../../Hooks/useScrollToSection";
import { useDispatch } from "react-redux";
import { setCategory, setCollections } from "../../../Admin/api/productSlice";
import { LazyLoadImage } from "react-lazy-load-image-component";
import usePageNavigation from "../../../Hooks/usePageNavigation";
import { useGetAllCategorysQuery } from "../../../Admin/api/categorysApiSlice";
import { useGetAllCollectionsQuery } from "../../../Admin/api/collectionsApiSlice";
import { useParams } from "react-router-dom";
import addCloudinaryTransformation from "../../../utils/transformImageUrl";

const CollectionCard = ({ collection, type, dispatch }) => {
  const { t, i18n } = useTranslation();
  const { handleScroll } = usePageNavigation();
  const getItemLangue = (item, view) => {
    if (!item) return ""; // handle case when item is undefined
    if (i18n.language === "ar") {
      return view === "category" ? item.categoryAr : item.collectionAr;
    }
    if (i18n.language === "fr") {
      return view === "category" ? item.categoryFr : item.collectionFr;
    }
    if (i18n.language === "en") {
      return view === "category" ? item.categoryEn : item.collectionEn;
    }
    return ""; // Default empty return if no match
  };
  const { lng } = useParams();

  return (
    collection.status && (
      <li>
        <article className="block relative rounded group overflow-hidden transition-all duration-[0.9s] hover:shadow-lg">
          <LazyLoadImage
            src={addCloudinaryTransformation(collection.image, "q_auto,f_auto")}
            alt={`Collection cover for ${collection.name}`}
            className="w-full h-[400px] sm:h-[600px] object-cover object-center rounded transition-all duration-[0.9s] capitalize  md:blur-none md:group-hover:blur-md"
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
            placeholderSrc={addCloudinaryTransformation(
              collection.image,
              "q_1,w_20,e_blur:200"
            )}
            effect="opacity"
          />

          <div className="absolute  top-3/4 md:top-full left-1/2 translate-x-[-50%] md:group-hover:top-3/4 transition-all duration-[0.9s]">
            <h2 className="text-3xl font-extrabold w-full capitalize">
              {type === "category"
                ? getItemLangue(collection, "category")
                : getItemLangue(collection, "collection")}
            </h2>
            <button
              onClick={async () => {
                const categoryName =
                  type === "category" ? collection.name : null;
                const collectionName =
                  type === "collection" ? collection : null;
                if (categoryName) {
                  dispatch(setCategory(categoryName));
                }

                if (collectionName) {
                  dispatch(
                    setCollections({
                      ar: collectionName.collectionAr,
                      fr: collectionName.collectionFr,
                      en: collectionName.collectionEn,
                    })
                  );
                }

                await handleScroll(`shop`, "shop-display", () =>
                  import("../../Shop/Shop")
                );
              }}
              className="font-bold border-[1px] border-solid border-white px-6 py-2 w-[200px] rounded-sm mt-2 transition-all duration-[0.9s] md:hover:bg-slate-500"
              aria-label={`View ${collection.name} collection`}
            >
              {t("collectionsPage.productCount", {
                count: collection.totalProducts,
              })}
            </button>
          </div>
        </article>
      </li>
    )
  );
};

const CollectionsShow = () => {
  const { t } = useTranslation();
  const dispatch = useDispatch();
  const { scrollToSection } = useScrollToSection();

  const { data: collections, isLoading: isLoadingCol } =
    useGetAllCategorysQuery({ page: 1, limit: 20 });
  const { data: categorys, isLoading: isLoadingCat } =
    useGetAllCollectionsQuery({ page: 1, limit: 20 });

  return (
    <>
      <main className="text-center mt-[50px] py-6  sm:container w-[95%] mx-auto ">
        <section className="my-6 mb-12">
          <h1 className="text-3xl font-bold">{t("collectionsPage.head")}</h1>
        </section>
        <ul
          className="grid  grid-cols-1 md:grid-cols-2 gap-y-16 lg:grid-cols-3 gap-6 text-white"
          role="list"
        >
          {isLoadingCat ? (
            <Spinner aria-label="Loading categories" />
          ) : (
            categorys?.collections?.map((category, key) =>
              category.status ? (
                <CollectionCard
                  key={key}
                  collection={category}
                  type="collection"
                  scroll={scrollToSection}
                  dispatch={dispatch}
                />
              ) : null
            )
          )}
        </ul>
      </main>
    </>
  );
};

export default CollectionsShow;
