const express = require("express");
const authController = require("../controller/authController");
const bookingController = require("../controller/bookingController");

const router = express.Router();

router.post(
    "/bookings",
    authController.protect,
    bookingController.createBooking
);

router.get(
    "/bookings/me",
    authController.protect,
    bookingController.getAllBookings
);

module.exports = router;