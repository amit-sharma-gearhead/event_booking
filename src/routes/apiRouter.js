const express = require("express");
const authController = require("../controller/authController");

const router = express.Router();

router.post(
    "/register",
    authController.userRegistration
);

router.post(
    "/login",
    authController.userlogin
);

router.get(
    "/profile",
    authController.protect,
    authController.getUserProfile
);


module.exports = router;