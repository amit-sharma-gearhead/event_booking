const User = require("../models/user");
const Event = require("../models/event");
const catchAsync = require("../utils/catchAsync");


exports.createEvent = catchAsync(async (req, res) => {
  const { name, city, date, totalSeats } = req.body;

  currentUser = req.user.id;

  const newEvent = await Event.create({ name, owner: currentUser, city, date, totalSeats });

  res.status(201).json({
    status: "success",
    data: {
      eventData: newEvent,
    },
  });
});

exports.updateEvent = catchAsync(async (req, res) => {
  const { name, city, date, totalSeats } = req.body;

  const eventId = req.params.id;

  currentUser = req.user.id;

  const existingEvent = await Event.findOne({ _id: eventId, owner: currentUser });
  if (!existingEvent) {
    return res.status(409).json({
      status: "fail",
      message: "Wvent not available or not belongs to the user",
    });
  }

  existingEvent.name = name;
  existingEvent.city = city;
  existingEvent.date = date;
  existingEvent.totalSeats = totalSeats;

  await existingEvent.save()
  
  res.status(200).json({
    status: "success",
    data: {
      eventData: existingEvent,
    },
  });
});

exports.publishEvent = catchAsync(async (req, res) => {

  const eventId = req.params.id;

  currentUser = req.user.id;

  const existingEvent = await Event.findOne({ _id: eventId, owner: currentUser });
  if (!existingEvent) {
    return res.status(409).json({
      status: "fail",
      message: "Event not available or not belongs to the user",
    });
  }

  existingEvent.workflow = "PUBLISHED";

  await existingEvent.save()
  
  res.status(200).json({
    status: "success",
    data: {
      eventData: existingEvent,
    },
  });
});

exports.cancelEvent = catchAsync(async (req, res) => {

  const eventId = req.params.id;

  currentUser = req.user.id;

  const existingEvent = await Event.findOne({ _id: eventId, owner: currentUser });
  if (!existingEvent) {
    return res.status(409).json({
      status: "fail",
      message: "Event not available or not belongs to the user",
    });
  }

  existingEvent.workflow = "CANCELLED";

  await existingEvent.save()
  
  res.status(200).json({
    status: "success",
    data: {
      eventData: existingEvent,
    },
  });
});

exports.getOrganizerEvents = catchAsync(async (req, res) => {

    currentUser = req.user.id;

    const page = parseInt(req.query.page) || 1;
    const limit = parseInt(req.query.limit) || 10;

    const startIndex = (page - 1) * limit;
    const total = await Event.countDocuments();


    eventData = await Event.find({owner: currentUser}).skip(startIndex).limit(limit);
    
    res.json({
        page,
        limit,
        total,
        pages: Math.ceil(total / limit),
        data: eventData
    });
});

exports.getEvents = catchAsync(async (req, res) => {

    const page = parseInt(req.query.page) || 1;
    const limit = parseInt(req.query.limit) || 10;

    const startIndex = (page - 1) * limit;
    const total = await Event.countDocuments();


    eventData = await Event.find().skip(startIndex).limit(limit);
    
    res.json({
        page,
        limit,
        total,
        pages: Math.ceil(total / limit),
        data: eventData
    });
});