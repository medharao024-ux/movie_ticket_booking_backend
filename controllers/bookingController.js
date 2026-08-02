const redis = require("../config/redis");
const bookingModel = require("../models/bookingModel");

const lockSeats = async (req, res) => {
    try {

        const { show_id, seat_ids } = req.body;

        for (const seat of seat_ids) {

            const key = `show:${show_id}:seat:${seat}`;

            const exists = await redis.get(key);

            if (exists) {
                return res.status(400).json({
                    message: `Seat ${seat} is already locked`
                });
            }

            await redis.set(key, "locked", {
                EX: 300
            });
        }

        res.json({
            message: "Seats Locked Successfully"
        });

    } catch (err) {

        console.log(err);

        res.status(500).json({
            message: "Error locking seats"
        });

    }
};

const bookTicket = async (req, res) => {
    try {

        const { user_id, show_id, seat_ids } = req.body;

        await bookingModel.createBooking(user_id, show_id, seat_ids);

        res.json({
            message: "Booking Successful"
        });

    } catch (err) {

        console.log(err);

        res.status(500).json({
            message: "Booking Failed"
        });

    }
};

const cancelBooking = async (req, res) => {
    try {

        const { booking_id } = req.body;

        await bookingModel.cancelBooking(booking_id);

        res.json({
            message: "Booking Cancelled Successfully"
        });

    } catch (err) {

        console.log(err);

        res.status(500).json({
            message: "Cancel Failed"
        });

    }
};
const getBookings = async (req, res) => {
    try {

        const bookings = await bookingModel.getBookings();

        res.json(bookings);

    } catch (err) {

        console.log(err);

        res.status(500).json({
            message: "Error fetching bookings"
        });

    }
};
module.exports = {
    lockSeats,
    bookTicket,
    cancelBooking,
    getBookings
};