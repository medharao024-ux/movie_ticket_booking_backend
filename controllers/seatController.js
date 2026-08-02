const seatModel = require("../models/seatModel");

const getSeats = async (req, res) => {
    try {
        const showId = req.params.showId;

        const seats = await seatModel.getAvailableSeats(showId);

        res.json(seats);
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: "Error fetching seats" });
    }
};

module.exports = {
    getSeats
};