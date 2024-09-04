const express = require("express");


const {
  getWishList,
  getWishListCount,
} = require("./../controllers/wishsController");

const router = express.Router();

router.route("/:id").get(getWishList);
router.route("/count/:id").get(getWishListCount);

module.exports = router;
