const express = require("express");
const router = express.Router();

const bookingController = require("../controllers/bookingController");

router.post("/lock-seats", bookingController.lockSeats);

router.post("/book-ticket", bookingController.bookTicket);

router.post("/cancel-booking", bookingController.cancelBooking);

router.get("/bookings", bookingController.getBookings);
module.exports = router;