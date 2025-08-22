const express = require("express");
const authController = require("../controller/authController");
const analyticsController = require("../controller/analyticsController");

const router = express.Router();

router.get(
    "/analytics/me",
    authController.protect,
    analyticsController.getAnalytics
);

module.exports = router;