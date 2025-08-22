const express = require("express");
const authController = require("../controller/authController");
const eventController = require("../controller/eventController");

const router = express.Router();

router.post(
    "/events",
    authController.protect,
    eventController.createEvent
);

router.patch(
    "/events/:id",
    authController.protect,
    eventController.updateEvent
);

router.post(
    "/events/:id/publish",
    authController.protect,
    eventController.publishEvent
);

router.post(
    "/events/:id/cancel",
    authController.protect,
    eventController.cancelEvent
);

router.get(
    "/events/me",
    authController.protect,
    eventController.getOrganizerEvents
);

router.get(
    "/events",
    authController.protect,
    eventController.getEvents
);

module.exports = router;