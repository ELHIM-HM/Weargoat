import React, { createContext, useState, useContext, useEffect } from "react";
import { useGetProducts } from "../api/products/useGetProducts";

const ProFilContext = createContext();

export const useProFil = () => useContext(ProFilContext);

export const ProFilProvider = ({ children }) => {
  const [activeCollection, setActiveCollection] = useState(null);
  const [type, setType] = useState(null);
  const [activeCategory, setActiveCategory] = useState(null);
  const [selectedFilter, setSelectedFilter] = useState({});
  let [products, setProducts] = useState([]);
  const [page, setPage] = useState(1);
  const [shouldFetch, setShouldFetch] = useState(false);

  const { data , isLoading , error } = useGetProducts({
    page,
    ...selectedFilter,
    shouldFetch,
  });

  useEffect(() => {
    if (shouldFetch && data) {
      if (page === 1) {
        setProducts(data.products);
      } else {
        setProducts((prevProducts) => [...prevProducts, ...data.products]);
      }
    }
  }, [data, shouldFetch, page]);

  return (
    <ProFilContext.Provider
      value={{
        activeCollection,
        setActiveCollection,
        type,
        setType,
        activeCategory,
        setActiveCategory,
        selectedFilter,
        setSelectedFilter,
        products,
        setProducts,
        data,
        page,
        setPage,
        isLoading,
        error,
        shouldFetch,
        setShouldFetch
      }}
    >
      {children}
    </ProFilContext.Provider>
  );
};
