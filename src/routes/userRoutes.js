const express = require("express");
const router = express.Router();
const userController = require("../controllers/userController");
const { signupValidator } = require("../utils/validate");

router.post("/signup", signupValidator, userController.signup);
module.exports = router;