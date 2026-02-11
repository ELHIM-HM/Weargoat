import React, { useState, useEffect } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faXmark } from "@fortawesome/free-solid-svg-icons";
import { useGetAllCategorysNamesQuery } from "../../../../Admin/api/categorysApiSlice";
import { useGetAllCollectionsNamesQuery } from "../../../../Admin/api/collectionsApiSlice";
import { useDispatch, useSelector } from "react-redux";
import {
  setCategory,
  setCollections,
} from "../../../../Admin/api/productSlice";
import { useTranslation } from "react-i18next";
import Skeleton from "../../../GeneralComponents/skeleton/Skeleton";
import { useNavigate, useParams, useSearchParams } from "react-router-dom";
const Sidebar = ({ sideBar, handleCloseSidebar }) => {
  const { t, i18n } = useTranslation(); // Initialize translation function
  const { data: categories, isLoading: isLoadingCat } =
    useGetAllCategorysNamesQuery();
  const { data: collection, isLoading: isLoadingCol } =
    useGetAllCollectionsNamesQuery();

  const dispatch = useDispatch();
  const {
    category: cat,
    collections,
    type,
  } = useSelector((state) => state.product);
  const navigate = useNavigate();

  const { lng } = useParams();
  const [searchParams, setSearchParams] = useSearchParams();

  const handleClickCategory = (category) => {
   if(category.categoryEn !== cat.en){
    dispatch(
      setCategory({
        ar: category.categoryAr,
        fr: category.categoryFr,
        en: category.categoryEn,
      })
    );
   }
    let catt = "";
    if (i18n.language === "ar") {
      catt = category.categoryAr;
    }
    if (i18n.language === "fr") {
      catt = category.categoryFr;
    }
    if (i18n.language === "en") {
      catt = category.categoryEn;
    }

    // let searchObj = {
    //   category: catt,
    // };

    // if (collections.ar) {
    //   searchObj.collection = collections[i18n.language];
    // }

    // setSearchParams(searchObj);
    handleCloseSidebar();
  };

  const handleClickCollection = (collection) => {
    if (collection.collectionEn !== collections.en) {
      dispatch(
        setCollections({
          ar: collection.collectionAr,
          fr: collection.collectionFr,
          en: collection.collectionEn,
        })
      );
    }
    let col = "";
    if (i18n.language === "ar") {
      col = collection.collectionAr;
    }
    if (i18n.language === "fr") {
      col = collection.collectionFr;
    }
    if (i18n.language === "en") {
      col = collection.collectionEn;
    }

    // let searchObj = {
    //   collection: col,
    // };

    // if (cat.ar) {
    //   searchObj.category = cat[i18n.language];
    // }

    // setSearchParams(searchObj);

    handleCloseSidebar();
  };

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

  return (
    <>
      {sideBar && (
        <div
          role="presentation"
          className="fixed inset-0 bg-black opacity-80 w-full h-full z-40"
          onClick={handleCloseSidebar}
          aria-label={t("shopPage.closeSidebar")}
        ></div>
      )}
      <aside
        role="complementary"
        aria-label={t("shopPage.filterSidebar")}
        className={`md:block md:relative md:w-1/4 md:p-4 md:mt-5 md:h-auto  ${
          i18n.language == "ar" ? "right-0" : "left-0"
        } ${
          sideBar
            ? "fixed top-0 z-40 w-3/4 h-full overflow-y-auto bg-white shadow-2xl px-6"
            : "hidden"
        }`}
      >
        <div>
          <div className="flex items-center justify-between my-4 px-0 py-3">
            <h2
              className="text-lg font-bold mx-0 px-0"
              id="collections-heading"
            >
              {t("shopPage.collections")}
            </h2>
            <button
              aria-label={t("shopPage.closeSidebar")}
              className="md:hidden cursor-pointer"
              onClick={handleCloseSidebar}
            >
              <FontAwesomeIcon icon={faXmark} size="xl" />
            </button>
          </div>
          <ul aria-labelledby="collections-heading">
            {isLoadingCol ? (
              <>
                <Skeleton width="80%" height="20px" />
                <Skeleton width="80%" height="20px" />
                <Skeleton width="80%" height="20px" />
                <Skeleton width="80%" height="20px" />
                <Skeleton width="80%" height="20px" />
                <Skeleton width="80%" height="20px" />
              </>
            ) : (
              collection?.names?.map((collection, index) => (
                <li
                  key={index}
                  className={`opacity-80 text-md my-1 capitalize transition-all duration-300 ${
                    collections.en === collection.collectionEn
                      ? "font-bold opacity-100"
                      : "hover:font-bold"
                  }`}
                >
                  <button
                    onClick={() => handleClickCollection(collection)}
                    aria-pressed={collections === collection}
                    className="capitalize"
                  >
                    {getItemLangue(collection, "collection")}
                  </button>
                </li>
              ))
            )}
          </ul>
          <hr className="my-5" />
          <h2 className="text-lg font-bold mb-4" id="categories-heading">
            {t("shopPage.categories")}
          </h2>
          <ul aria-labelledby="categories-heading">
            {isLoadingCat ? (
              <>
                <Skeleton width="80%" height="20px" />
                <Skeleton width="80%" height="20px" />
                <Skeleton width="80%" height="20px" />
                <Skeleton width="80%" height="20px" />
                <Skeleton width="80%" height="20px" />
                <Skeleton width="80%" height="20px" />
              </>
            ) : (
              categories?.names?.map((category, index) => (
                <li
                  key={index}
                  className={`opacity-80 text-md my-1 transition-all duration-300 ${
                    cat.en === category.categoryEn
                      ? "font-bold opacity-100"
                      : "hover:font-bold"
                  }`}
                >
                  <button
                    onClick={() => handleClickCategory(category)}
                    aria-pressed={cat === category}
                    className="capitalize"
                  >
                    {getItemLangue(category, "category")}
                  </button>
                </li>
              ))
            )}
          </ul>
        </div>
      </aside>
    </>
  );
};

export default Sidebar;
