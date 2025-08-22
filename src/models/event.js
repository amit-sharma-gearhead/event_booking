const mongoose = require("mongoose");
const validator = require("validator");
const crypto = require("crypto");


const eventSchema = new mongoose.Schema(
  {
    eventId: {
      type: String,
      default: ''
    },
    name: {
      type: String,
      required: [true, "Please tell event name!"],
    },
    owner: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        required: true
    },
    workflow: {
        type: String,
        enum : ['DRAFT','PUBLISHED', 'CANCELLED'],
        default: 'DRAFT'
    },
    city: {
      type: String,
      default: ''
    },
    date: {
      type: String,
      default: ''
    },
    totalSeats: {
      type: Number,
      default: 0
    },
    bookedSeats: {
      type: Number,
      default: 0
    },
  },
  { timestamps: true }
);

eventSchema.pre("save", async function (next) {
  this.eventId = await "EVT-" + crypto.randomUUID();
  next();
});

const Event = mongoose.model("Event", eventSchema);

module.exports = Event;
