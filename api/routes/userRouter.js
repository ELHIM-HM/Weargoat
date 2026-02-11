const express = require("express");

const router = express.Router();

const {
  createUser,
  updateUserData
} = require("./../controllers/userController");


router.route("/").post(createUser);
router.route("/:id").post(updateUserData);

module.exports = router;
