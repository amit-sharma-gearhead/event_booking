const User = require("../models/user");
const Event = require("../models/event");
const Booking = require("../models/booking");
const catchAsync = require("../utils/catchAsync");


exports.getAnalytics = catchAsync(async (req, res) => {

    currentUser = req.user.id;

    eventData = await Event.find({owner: currentUser});
    
    res.json({
        eventData: eventData,
    });
});