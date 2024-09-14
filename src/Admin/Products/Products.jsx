import React, { useState } from "react";
import { Helmet } from "react-helmet";
import ProductShort from "./Components/ProductShort";
import ProductShow from "./Components/ProductShow";
import ColCatShow from "./Components/ColCatShow";
import Pagination from "../Pagination";
import { useGetAllCategorysQuery } from "../api/categorysApiSlice";
import { useGetAllCollectionsQuery } from "../api/collectionsApiSlice";
import { useGetAllProductsQuery } from "../api/productsApiSlice";
import Alert from "../Alert";

function Products() {
  const [view, setView] = useState("categorys");
  const [pages, setPages] = useState({
    categorys: { page: 1 },
    collections: { page: 1 },
  });
  const [productsFilter, setProductsFilter] = useState({
    products: { page: 1 },
    productsSearch: { page: 1 },
  });
  const [isSearchinProducts, setIsSearchingProducts] = useState(false);
  const [searchProTotalPages, setSearchProTotalPages] = useState(0);

  const handleColCatPagination = (view, page) => {
    setPages((prev) => ({
      ...prev,
      [view]: { page: page },
    }));
  };

  const handleProductPagination = (view, page) => {
    setProductsFilter((prev) => ({
      ...prev,
      [view]: { page: page },
    }));
  };

  let collectionPage = 1;
  let categoryPage = 1;

  if (view === "categorys") {
    categoryPage = pages.categorys.page;
  } else if (view === "collections") {
    collectionPage = pages.collections.page;
  }

  const { data: products, isLoading: isLoadingProducts } =
    useGetAllProductsQuery(productsFilter.products);
  const { data: categorys, isLoading: isLoadingCategorys } =
    useGetAllCategorysQuery({ page: categoryPage });
  const { data: collections, isLoading: isLoadingCollections } =
    useGetAllCollectionsQuery({ page: collectionPage });

  let totalPages = 0;
  if (view === "categorys") {
    totalPages = categorys?.totalPages;
  } else if (view === "collections") {
    totalPages = collections?.totalPages;
  }
  return (
    <>
      <Helmet>
        <title>Products | WearGoat</title>
        <meta
          name="keywords"
          content="products, categories, collections, WearGoat"
        />

        <link rel="icon" href="/assets/brand.png" type="image/png" />

        <meta
          name="description"
          content="Browse and manage products, categories, and collections in the WearGoat store. Find the latest products and filter them by categories and collections."
        />

        <link
          rel="canonical"
          href="https://www.weargoat.store/admin/order"
        />
        <meta name="robots" content="noindex, nofollow" />
      </Helmet>
      <div style={{ direction: "ltr" }}>
        {<Alert />}
        <h1 className="text-2xl font-bold pl-8 py-6 md:pl-4 w-full bg-[#F7F9F2]">
          Products
        </h1>
        <ProductShort
          categorysTotal={categorys?.total}
          collectionsTotal={collections?.total}
          totalProducts={products?.totalProducts}
        />
        <ProductShow
          products={products?.products}
          isLoadingProducts={isLoadingProducts}
          currentPage={
            isSearchinProducts
              ? productsFilter.productsSearch.page
              : productsFilter.products.page
          }
          totalProducts={products?.totalProducts}
          setIsSearchingProducts={setIsSearchingProducts}
          setSearchProTotalPages={setSearchProTotalPages}
          setProductsFilter={setProductsFilter}
          productsFilter={productsFilter}
        />
        <Pagination
          paginationHandlerChange={handleProductPagination}
          view={isSearchinProducts ? "productsSearch" : "products"}
          viewTotalPages={
            isSearchinProducts ? searchProTotalPages : products?.totalPages
          }
          viewData={productsFilter}
        />
        <ColCatShow
          categorys={categorys}
          isLoadingCategorys={isLoadingCategorys}
          collections={collections}
          isLoadingCollections={isLoadingCollections}
          view={view}
          setView={setView}
          currentPage={pages[view].page}
        />
        <Pagination
          paginationHandlerChange={handleColCatPagination}
          view={view}
          viewTotalPages={totalPages}
          viewData={pages}
        />
      </div>
    </>
  );
}

export default Products;
