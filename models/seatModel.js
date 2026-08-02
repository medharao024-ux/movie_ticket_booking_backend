const pool = require("../config/db");

const getAvailableSeats = async (showId) => {
    const result = await pool.query(
        `SELECT seat_id, seat_number, status
         FROM seats
         WHERE show_id = $1
         AND status = 'Available'`,
        [showId]
    );

    return result.rows;
};

module.exports = {
    getAvailableSeats
};