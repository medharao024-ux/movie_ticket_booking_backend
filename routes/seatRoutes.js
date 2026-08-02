const express = require("express");
const router = express.Router();

const seatController = require("../controllers/seatController");

router.get("/seats/:showId", seatController.getSeats);

module.exports = router;