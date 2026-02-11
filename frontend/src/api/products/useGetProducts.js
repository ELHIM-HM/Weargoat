import { useQuery } from "@tanstack/react-query";
import {
  getProducts,
  getUserWishsOrCartsProducts,
  createOrder,
  getCategorys,
  getCollections
} from "./proQuery";

export const useGetProducts = ({
  page,
  limit,
  category,
  collections,
  sortBy,
  type,
  inStock,
  selection,
  shouldFetch,
}) => {
  return useQuery({
    queryKey: [
      "products",
      { page, limit, category, collections, sortBy, type, inStock, selection },
    ],
    queryFn: () =>
      getProducts(
        page,
        limit,
        category,
        collections,
        sortBy,
        type,
        inStock,
        selection
      ),
    enabled: shouldFetch,
    onError: (error) => {
      console.error("error fetching ", error);
    },
  });
};

export const useGetWishOrCartPro = ({ productIds, shouldFetch }) => {
  return useQuery({
    queryKey: ["wishOrCartProducts", { productIds }],
    queryFn: () => getUserWishsOrCartsProducts(productIds),
    enabled: shouldFetch,
    onError: (error) => {
      console.error("error fetching ", error);
    },
  });
};

export const useCreateOrder = ({ orderData, userId, shouldFetch }) => {
  return useQuery({
    queryKey: ["order", { orderData, userId }],
    queryFn: () => createOrder(orderData, userId),
    enabled: shouldFetch,
    onError: (error) => {
      console.error("error fetching ", error);
    },
  });
};

export const useGetCollections = ({shouldFetch})=>{
  return useQuery({
    queryKey : ["collections"],
    queryFn : ()=>getCollections(),
    enabled: shouldFetch,
    onError: (error) => {
      console.error("error fetching ", error);
    },
  })
}
export const useGetCategorys = ({shouldFetch})=>{
  return useQuery({
    queryKey : ["cateogyrs"],
    queryFn : ()=>getCategorys(),
    enabled: shouldFetch,
    onError: (error) => {
      console.error("error fetching ", error);
    },
  })
}
