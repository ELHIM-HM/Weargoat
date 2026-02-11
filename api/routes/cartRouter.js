const express = require("express");

const { getCartList , getCartListLength } = require("./../controllers/cartController");

const router = express.Router();


// pass the user id
router.route('/:id').get(getCartList)
router.route('/count/:id').get(getCartListLength)


module.exports = router;
