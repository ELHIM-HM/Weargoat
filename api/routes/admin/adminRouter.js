const express = require("express");
const upload = require("./../../utils/fileUpload.js");
const verifyJWT = require("../../models/verifyJWT.js");
const validateRegistration = require("./../../utils/adminValidation.js");
const loginLimiter = require("./../../utils/rateLimit.js");

// requres controllers

const {
  registration,
  login,
  handleRefreshToken,
  logout,
} = require("./../../controllers/adminController.js");

const {
  getAllOrders,
  getOrdersStateCounte,
  updateOrderState,
  searchOrders,
} = require("./../../controllers/orderConrtoller.js");

const {
  getCategorys,
  getCollections,
  updateCategory,
  updateCollection,
  createCategory,
  createCollection,
} = require("./../../controllers/colCatController.js");

const {
  createProduct,
  updateProduct,
  deleteProduct,
  searchProducts,
  updatePrices,
  updateTypeToSale,
  updateAllSaleDays,
  updateSaleOrDiscountType
} = require("./../../controllers/productController.js");

const {
  getCustomers,
  getVisitors,
  getCount,
  totalActiveUser,
} = require("./../../controllers/userController.js");

const router = express.Router();

router
  .route("/registration")
  .post(upload.single("image"), validateRegistration, registration);

router.route("/login").post(loginLimiter, login);

router.route("/refreshToken").get(handleRefreshToken);

router.route("/logout").post(logout);

// admin for orders orders
router.route("/orders").get(verifyJWT, getAllOrders);
router.route("/orders/states").get(verifyJWT, getOrdersStateCounte);
router.route("/orders/:id").patch(verifyJWT, updateOrderState);
router.route("/orders/search").get(searchOrders);

// admin category routes

router
  .route("/categorys")
  .get(getCategorys)
  .post(verifyJWT, upload.single("image"), createCategory);
router
  .route("/categorys/:id")
  .patch(verifyJWT, upload.single("image"), updateCategory);

// admin collection routes

router
  .route("/collections")
  .get(getCollections)
  .post(verifyJWT, upload.single("image"), createCollection);
router
  .route("/collections/:id")
  .patch(verifyJWT, upload.single("image"), updateCollection);

// admin ======================================= products ==================================  router
router
  .route("/products")
  .post(
    verifyJWT,
    upload.fields([
      { name: "whiteFront", maxCount: 1 },
      { name: "whiteBack", maxCount: 1 },
      { name: "blackFront", maxCount: 1 },
      { name: "blackBack", maxCount: 1 },
    ]),
    createProduct
  )
  .put(updatePrices)
  .patch(updateTypeToSale);

router.route('/products/update').post(updateAllSaleDays).put(updateSaleOrDiscountType)

router
  .route("/products/:id")
  .patch(
    verifyJWT,
    upload.fields([
      { name: "whiteFront", maxCount: 1 },
      { name: "whiteBack", maxCount: 1 },
      { name: "blackFront", maxCount: 1 },
      { name: "blackBack", maxCount: 1 },
    ]),
    updateProduct
  )
  .delete(verifyJWT, deleteProduct);

router.route("/products/search").get(searchProducts);

// ==========================================================================================================================

// admin users router
router.route("/users/count").get(verifyJWT, getCount);
router.route("/users/active").get(verifyJWT, totalActiveUser);
router.route("/users/customers").get(verifyJWT, getCustomers);
router.route("/users/visitors").get(verifyJWT, getVisitors);

module.exports = router;
