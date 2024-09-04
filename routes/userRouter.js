const express = require("express");

const router = express.Router();

const {
  getProductList,
  createUser,
  updateUserData
} = require("./../controllers/userController");

router.route("/products").get(getProductList);
router.route("/").post(createUser);
router.route("/:id").post(updateUserData);

module.exports = router;
