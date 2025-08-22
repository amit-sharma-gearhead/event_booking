const mongoose = require("mongoose");
const validator = require("validator");
const crypto = require("crypto");


const bookingSchema = new mongoose.Schema(
  {
    bookingId: {
      type: String,
      default: ''
    },
    eventId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Event',
        required: true
    },
    bookedBy: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        required: true
    },
    qty: {
      type: Number,
      default: 0
    },
  },
  { timestamps: true }
);

bookingSchema.pre("save", async function (next) {
  this.bookingId = await "EVT-" + crypto.randomUUID();
  next();
});

const Booking = mongoose.model("Booking", bookingSchema);

module.exports = Booking;
