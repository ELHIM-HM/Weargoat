const express = require("express");


const {

  getAllProduct,
  getProductBySlug,
  deleteProduct,
  updateProduct,
} = require("./../controllers/productController.js");



const router = express.Router();

router
  .route("/")
  .get(getAllProduct)

router
  .route("/:id")
  .get(getProductBySlug)
  .delete(deleteProduct)
  .put(updateProduct);

module.exports = router;
