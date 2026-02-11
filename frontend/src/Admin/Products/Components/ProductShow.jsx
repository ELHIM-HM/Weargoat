import React, { useState, useEffect } from "react";
import ProductModal from "./ProductModal";
import ProductTable from "./ProductTable";
import SearchBar from "./SearchBar";
import ConfirmationModal from "./ConfirmationModal";

import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faPen } from "@fortawesome/free-solid-svg-icons";
import Spinner from "../../../Pages/GeneralComponents/Spinner";
import { useSearchProductsQuery } from "../../api/productsApiSlice";

function ProductShow({
  products,
  isLoadingProducts,
  currentPage,
  totalProducts,
  setIsSearchingProducts,
  setSearchProTotalPages,
  setProductsFilter,
}) {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [modelGoal, setModelGoal] = useState(null);
  const [itemToEdit, setItemToEdit] = useState(null);
  const [productToDelete, setProductToDelete] = useState(null);
  const [isConfirmModelOpen, setIsConfirmModelOpen] = useState(false);
  const [searchQuery, setSearchQuey] = useState("");
  const [debouncedQuery, setDebouncedQuery] = useState(searchQuery);

  useEffect(() => {
    if (searchQuery.length < 2) {
      setDebouncedQuery(null);
      setIsSearchingProducts(false);
      setProductsFilter((prev) => ({
        ...prev,
        productsSearch: {
          page: 1,
        },
      }));
    }
    if (searchQuery.length > 2) {
      setIsSearchingProducts(true);
      const delay = setTimeout(() => {
        setDebouncedQuery(searchQuery);
      }, 200);

      return () => clearTimeout(delay);
    }
  }, [searchQuery]);

  const { data: searchResult, isLoading: searchLoading } =
    useSearchProductsQuery(
      {
        query: debouncedQuery,
        page: currentPage,
      },
      { skip: !debouncedQuery }
    );



  useEffect(() => {
    if (!searchLoading && searchResult?.totalPages) {
      setSearchProTotalPages(searchResult.totalPages);
    }
  }, [searchLoading, searchResult, setSearchProTotalPages]);

  const openModalForNewProduct = () => {
    setIsModalOpen(true);
  };

  const handleEditProduct = (item) => {
    setItemToEdit(item);
    setModelGoal("update");
    setIsModalOpen(true);
  };

  return (
    <div className="px-3 my-6">
      <h2 className="text-xl font-semibold mb-3">Last Products:</h2>
      <div className="bg-white rounded shadow-lg">
        {isLoadingProducts || searchLoading ? (
          <Spinner />
        ) : (
          <>
            <div className="px-1 py-4 flex sm:justify-between items-center flex-wrap md:flex-nowrap">
              <SearchBar
                products={products}
                currentPage={currentPage}
                totalProducts={
                  debouncedQuery ? searchResult.totalProducts : totalProducts
                }
                searchQuery={searchQuery}
                setSearchQuey={setSearchQuey}
              />

              <div className="flex justify-between items-center">
                <button
                  className="bg-blue-700 rounded text-white px-3 py-1 md:w-max transition-all duration-300 mb-1 ml-2 md:hover:bg-white md:border-[1px] md:hover:text-blue-700 md:group-hover:border-blue-700"
                  onClick={() => {
                    openModalForNewProduct();
                    setModelGoal("add");
                  }}
                >
                  <FontAwesomeIcon
                    icon={faPen}
                    className="text-sm mr-1 align-middle"
                  />
                  <p className="inline">New Product</p>
                </button>
                <ProductModal
                  isOpen={isModalOpen}
                  onClose={() => {
                    setIsModalOpen(false);
                    setItemToEdit(null);
                  }}
                  modelGoal={modelGoal}
                  itemToEdit={itemToEdit}
                />
              </div>
            </div>

            <ProductTable
              products={debouncedQuery ? searchResult?.products : products}
              onEdit={handleEditProduct}
              setProductToDelete={setProductToDelete}
              setIsConfirmModelOpen={setIsConfirmModelOpen}
              setProductsFilter={setProductsFilter}
              searchQuery={searchQuery}
            />
            <ConfirmationModal
              isOpen={isConfirmModelOpen}
              productToDelete={productToDelete}
              onClose={() => {
                setIsConfirmModelOpen(false);
                setProductToDelete(null);
              }}
            />
          </>
        )}
      </div>
    </div>
  );
}

export default ProductShow;
