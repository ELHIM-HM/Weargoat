import axiosInstance from "../axois";

axiosInstance.interceptors.response.use(
  (response) => response,
  (error) => {
    console.error(
      "API call failed:",
      error.response ? error.response.data : error.message
    );
    return Promise.reject(error);
  }
);

export const getProducts = async (
  page = 1,
  limit = 10,
  category,
  collections,
  sortBy,
  type,
  inStock,
  selection
) => {
  try {
    const params = {
      page,
      limit,
      category,
      collections,
      sortBy,
      type,
      inStock,
      selection,
    };
    const response = await axiosInstance.get("/products", { params });
    return response.data;
  } catch (error) {
    if (error.response) {
      // Server responded with a status other than 200 range
      console.error("Server Error:", error.response.data);
    } else if (error.request) {
      // Request was made but no response received
      console.error("Network Error:", error.request);
    } else {
      // Something else happened in making the request
      console.error("Error:", error.message);
    }
    throw error;
  }
};

export const getUserWishsOrCartsProducts = async (productIds) => {
  try {
    const params = { productIds };
    const response = await axiosInstance.get("/users/products", {
      params,
    });
    return response.data;
  } catch (error) {
    if (error.response) {
      // Server responded with a status other than 200 range
      console.error("Server Error:", error.response.data);
    } else if (error.request) {
      // Request was made but no response received
      console.error("Network Error:", error.request);
    } else {
      // Something else happened in making the request
      console.error("Error:", error.message);
    }
    throw error;
  }
};

export const createOrder = async (orderData, userId) => {
  try {
    const response = await axiosInstance.post("/orders", {
      cartList: orderData.cartList,
      userData: orderData.userData,
      totalOrderPrice: orderData.totalOrderPrice,
      userId: userId,
    });

    return response.data;
  } catch (error) {
    if (error.response) {
      // Server responded with a status other than 200 range
      console.error("Server Error:", error.response.data);
    } else if (error.request) {
      // Request was made but no response received
      console.error("Network Error:", error.request);
    } else {
      // Something else happened in making the request
      console.error("Error:", error.message);
    }
    throw error;
  }
};

export const getCollections = async () => {
  try {
    const response = await axiosInstance.get("/collections/full");
    return response.data;
  } catch (error) {
    if (error.response) {
      console.error("Server Error:", error.response.data);
    } else if (error.request) {
      console.error("Network Error:", error.request);
    } else {
      console.error("Error:", error.message);
    }
    throw error;
  }
};
export const getCategorys = async () => {
  try {
    const response = await axiosInstance.get("/categorys/full");
    return response.data;
  } catch (error) {
    if (error.response) {
      console.error("Server Error:", error.response.data);
    } else if (error.request) {
      console.error("Network Error:", error.request);
    } else {
      console.error("Error:", error.message);
    }
    throw error;
  }
};
