const User = require("../models/user");
const Event = require("../models/event");
const Booking = require("../models/booking");
const catchAsync = require("../utils/catchAsync");


exports.createBooking = catchAsync(async (req, res) => {
  const { eventId, qty } = req.body;

  currentUser = req.user.id;

  const existingEvent = await Event.findOne({ _id: eventId });
  if (!existingEvent) {
    return res.status(409).json({
      status: "fail",
      message: "Event not available.",
    });
  }

  const booking = await Booking.create({ eventId: eventId, bookedBy: currentUser, qty });

  if(booking){
    existingEvent.qty -= qty;

    await existingEvent.save()
  }

  res.status(201).json({
    status: "success",
    data: {
      bookingData: booking,
    },
  });
});

exports.getAllBookings = catchAsync(async (req, res) => {

    currentUser = req.user.id;

    const page = parseInt(req.query.page) || 1;
    const limit = parseInt(req.query.limit) || 10;

    const startIndex = (page - 1) * limit;
    const total = await Booking.countDocuments();


    bookingData = await Booking.find({bookedBy: currentUser}).skip(startIndex).limit(limit);
    
    res.json({
        page,
        limit,
        total,
        pages: Math.ceil(total / limit),
        data: bookingData
    });
});