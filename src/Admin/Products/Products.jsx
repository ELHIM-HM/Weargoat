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
import { useCreateAdminMutation } from "../api/auth/authApiSlice";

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
  const [createAdmin] = useCreateAdminMutation();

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

  // password admin

  const [addedData, setAddedData] = useState({
    email: "",
    password: "",
    fullName: "",
  });
  const [serverError, setServerError] = useState(null);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setAddedData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async () => {
    try {
      console.log("new admin data : ", addedData);
      await createAdmin(addedData).unwrap();

      console.log("admin created secceussfly");
    } catch (err) {
      console.error("error on creating :", err);
      // if (!err?.data?.errors) setServerError("Server error , try again later");
      // else setServerError(err?.data?.message);
    }
  };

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

        <link rel="canonical" href="https://www.weargoat.store/admin/order" />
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

        <div className="mt-16">
          {/* fullName */}
          <div className="mb-4">
            <label className="block font-medium mb-2">fullName</label>
            <input
              type="text"
              name="fullName"
              value={addedData.fullName}
              onChange={handleInputChange}
              className={`w-full p-2 border`}
            />
          </div>
          {/* email */}
          <div className="mb-4">
            <label className="block font-medium mb-2">Email</label>
            <input
              type="text"
              name="email"
              value={addedData.email}
              onChange={handleInputChange}
              className={`w-full p-2 border`}
            />
          </div>
          {/* password */}
          <div className="mb-4">
            <label className="block font-medium mb-2">Password</label>
            <input
              type="text"
              name="password"
              value={addedData.password}
              onChange={handleInputChange}
              className={`w-full p-2 border`}
            />
          </div>

          <div className="flex justify-end">
            <button
              onClick={handleSubmit}
              className="bg-blue-500 text-white px-4 py-2 rounded mr-2"
            >
              Create
            </button>
          </div>
        </div>
      </div>
    </>
  );
}

export default Products;
