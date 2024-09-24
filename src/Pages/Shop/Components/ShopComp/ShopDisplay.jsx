import React, { useState, useEffect, useRef } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faFilter, faRemove } from "@fortawesome/free-solid-svg-icons";

import Sidebar from "./Sidebar";
import LayoutButtons from "./LayoutButtons";
import ProductItem from "./ProductItem";
import { useTranslation } from "react-i18next";

import InfiniteScroll from "react-infinite-scroll-component";

import { useDispatch, useSelector } from "react-redux";
import {
  addProducts,
  clearAll,
  incrementPage,
  setCategory,
  setCollections,
  setTotalProducts,
  setType,
} from "../../../../Admin/api/productSlice";
import { useGetAllProductsQuery } from "../../../../Admin/api/productsApiSlice";
import ProductSkeleton from "../../../GeneralComponents/skeleton/ProductSkeleton";
import { useSearchParams } from "react-router-dom";

export default function ShopDisplay() {
  const { t, i18n } = useTranslation();
  const [selectedColor, setSelectedColor] = useState({});
  const [layout, setLayout] = useState(3);
  const [sideBar, setSideBar] = useState(false);
  const [hasMore, setHasMore] = useState(true);
  const shopDisplayRef = useRef(null);
  const [searchParams, setSearchParams] = useSearchParams();

  const { category, collections, type, page, products, totalProducts } =
    useSelector((state) => state.product);

  const paramType = searchParams.get("type");
  const paramCategory = searchParams.get("category");
  const paramCollection = searchParams.get("collection");

  const dispatch = useDispatch();

  const { data, isLoading } = useGetAllProductsQuery(
    {
      page: page,
      type: type.en,
      category: category.en,
      collections: collections.en,
    },
    {
      skip:
        (totalProducts <= (products?.length ? products?.length : 10) &&
          totalProducts !== 0) ||
        products?.length / 10 === page,
    }
  );

  useEffect(() => {
    if (data && data.products?.length > 0) {
      dispatch(addProducts(data.products));
    }
  }, [data, dispatch]);

  useEffect(() => {
    if (totalProducts <= products.length && totalProducts !== 0) {
      setHasMore(false);
    }

    if (totalProducts === 0 && data && data?.totalProducts) {
      dispatch(setTotalProducts(data.totalProducts));
    }
  }, [data]);

  useEffect(() => {

    if(paramType){
      dispatch(setType({ar : paramType , fr: paramType , en : paramType}))
    }

    if(paramCategory){
      dispatch(setCategory({ar : paramCategory , fr: paramCategory , en : paramCategory}))
    }


    if(paramCollection){
      dispatch(setCollections({ar : paramCollection , fr: paramCollection , en : paramCollection}))
    }

    setSearchParams({})

  }, [paramType, paramCategory, paramCollection]);

  const handleColorChange = (productId, color) => {
    setSelectedColor((prevState) => ({
      ...prevState,
      [productId]: color,
    }));
  };

  const handleOpenSideBar = () => {
    setSideBar(true);
    document.body.style.overflow = "hidden";
    document.getElementById("sidebar-close-button").focus(); // Adjust as necessary
  };

  const handleCloseSidebar = () => {
    setSideBar(false);
    document.body.style.overflow = "auto";
  };

  const handleLayoutChange = (columns) => {
    setLayout(columns);
  };

  const handleTypeChange = (event) => {
    const selectedType = event.target.value;

    if (selectedType === "new") {
      dispatch(setType({ en: selectedType, ar: "جديد", fr: "Nouveau" }));
    }
    if (selectedType === "trend") {
      dispatch(setType({ en: selectedType, ar: "رائج", fr: "Tendance" }));
    }
    if (selectedType === "sale") {
      dispatch(setType({ en: selectedType, ar: "عروض", fr: "Promotion" }));
    }
    if (selectedType === "discount") {
      dispatch(setType({ en: selectedType, ar: "خصم", fr: "Réduction" }));
    }
  };

  return (
    <section
      ref={shopDisplayRef}
      id="shopDisplay"
      className="flex relative sm:container sm:mx-auto w-full sm:w-lg mt-8"
      aria-labelledby="Products-heading"
    >
      <h1 id="Products-heading" className="sr-only">
        {t("shopPage.shopDisplay")}
      </h1>
      <Sidebar sideBar={sideBar} handleCloseSidebar={handleCloseSidebar} />
      <main
        className="w-full md:w-3/4 p-4"
        role="main"
        aria-label={t("shopPage.productList")}
      >
        <div className="flex justify-between items-center ">
          <h6 className="hidden md:block">
            {t("shopPage.showingProducts", { count: products?.length })}
          </h6>
          <button
            className="flex items-center bg-black py-2 px-4 rounded-sm text-white md:hidden"
            onClick={handleOpenSideBar}
          >
            <FontAwesomeIcon icon={faFilter} />
            <p className={`${i18n.language !== "ar" ? "ml-2" : "mr-2"}`}>
              {t("shopPage.filter")}
            </p>
          </button>
          <LayoutButtons
            layout={layout}
            handleLayoutChange={handleLayoutChange}
          />
          <div className="flex items-center">
            {/* <p className="mr-2 hidden md:block">{t("shopPage.sortBy")}</p>
            <div className="relative ml-1 max-w-48">
              <select
                id="sort"
                value={type ?? ""}
                onChange={handleTypeChange}
                className="block appearance-none w-full bg-white border border-gray-300 hover:border-gray-500 px-4 py-2 pr-8 rounded leading-tight focus:outline-none focus:shadow-outline transition-all duration-300"
              >
                <option value="" className="bg-white text-gray-800">
                  {type[i18n.language] || t("shopPage.selectOption")}
                </option>
                <option value="new" className="bg-white text-gray-800">
                  {t("shopPage.new")}
                </option>
                <option value="trend" className="bg-white text-gray-800">
                  {t("shopPage.trends")}
                </option>
                <option value="sale" className="bg-white text-gray-800">
                  {t("shopPage.sales")}
                </option>
                <option value="discount" className="bg-white text-gray-800">
                  {t("shopPage.discount")}
                </option>
              </select>
              <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-2 text-gray-700">
                <svg className="fill-current h-4 w-4" viewBox="0 0 20 20">
                  <path d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 011.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z" />
                </svg>
              </div>
            </div> */}
          </div>
        </div>

        <div className="mb-4 flex flex-row gap-x-4 ml-0 mt-4">
          {type.en && (
            <span
              onClick={() => dispatch(setType({}))}
              className="capitalize  bg-gray-200 gap-1 font font-normal  cursor-pointer px-1.5 flex items-center  hover:bg-black hover:text-white transition-all duration-300 ease-in-out"
            >
              {type[i18n.language]}
              <FontAwesomeIcon size="xs" icon={faRemove} />
            </span>
          )}
          {category.en && (
            <span
              onClick={() => dispatch(setCategory({}))}
              className="capitalize  bg-gray-200 gap-1 font font-normal  cursor-pointer px-1.5 flex items-center  hover:bg-black hover:text-white transition-all duration-300 ease-in-out"
            >
              {category[i18n.language]}
              <FontAwesomeIcon size="xs" icon={faRemove} />
            </span>
          )}
          {collections.en && (
            <span
              onClick={() => dispatch(setCollections({}))}
              className="capitalize  bg-gray-200 gap-1 font font-normal cursor-pointer  px-1.5 flex items-center  hover:bg-black hover:text-white transition-all duration-300 ease-in-out"
            >
              {collections[i18n.language]}
              <FontAwesomeIcon size="xs" icon={faRemove} />
            </span>
          )}

          {(type.en || category.en || collections.en) && (
            <span
              onClick={() => dispatch(clearAll())}
              className="font font-medium text-sm underline underline-offset-4 cursor-pointer self-end pb-0.5"
            >
              {t("shopPage.clearAll")}
            </span>
          )}
        </div>

        <div
          id="scrollableDiv"
          style={{
            height: "90vh",
          }}
          className="overflow-y-scroll scrollbar-thin scrollbar-track-black md:scrollbar-track-gray-100   scrollbar-thumb-gray-950 "
        >
          <InfiniteScroll
            dataLength={products?.length}
            next={() => {
              if (hasMore) {
                dispatch(incrementPage());
              }
            }}
            hasMore={totalProducts !== products.length && totalProducts !== 0}
            loader={<ProductSkeleton key={1} />}
            scrollThreshold={0.9}
            scrollableTarget="scrollableDiv"
            endMessage={<p className="text-center pt-14"></p>}
            style={{ overflowY: "hidden" }}
          >
            {products?.length === 0 && totalProducts === 0 && !isLoading && (
              <div className="py-24 flex flex-col gap-8 md:gap-12 lg:md-16 w-fit mx-auto">
                <h2 className="text-xl md:text-2xl  font font-medium  ">
                  {t("shopPage.noProductsAvailable")}
                </h2>
              </div>
            )}

            <div
              className={`grid gap-y-8 grid-transition ${
                layout === 1
                  ? "grid-cols-1"
                  : layout === 2
                  ? "grid-cols-1 sm:grid-cols-2 gap-4"
                  : "grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4"
              }`}
            >
              {isLoading &&
                Array.from({ length: 10 }).map((_, index) => (
                  <ProductSkeleton key={index} />
                ))}
              {products?.map((product, index) => (
                <ProductItem
                  key={index}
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
              ))}
            </div>
          </InfiniteScroll>
        </div>
      </main>
    </section>
  );
}
