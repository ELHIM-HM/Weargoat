const express = require("express");

const {
  getCollectionsNames,
  getCategorsNames,
  getCategorys,
  getCollections
} = require("./../controllers/colCatController.js");
const router = express.Router();

router.route("/categorys").get(getCategorsNames);

router.route("/collections").get(getCollectionsNames);

router.route('/categorys/full').get(getCategorys)
router.route('/collections/full').get(getCollections)

module.exports = router;
