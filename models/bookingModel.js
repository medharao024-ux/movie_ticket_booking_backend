const pool = require("../config/db");

const createBooking = async (user_id, show_id, seat_ids) => {
    for (const seat_id of seat_ids) {
        await pool.query(
            `INSERT INTO bookings(user_id, show_id, seat_id)
             VALUES ($1,$2,$3)`,
            [user_id, show_id, seat_id]
        );

        await pool.query(
            `UPDATE seats
             SET status='Booked'
             WHERE seat_id=$1`,
            [seat_id]
        );
    }
};

const cancelBooking = async (booking_id) => {

    const result = await pool.query(
        "SELECT seat_id FROM bookings WHERE booking_id=$1",
        [booking_id]
    );

    if (result.rows.length > 0) {

        const seat_id = result.rows[0].seat_id;

        await pool.query(
            "UPDATE seats SET status='Available' WHERE seat_id=$1",
            [seat_id]
        );
    }

    await pool.query(
        "DELETE FROM bookings WHERE booking_id=$1",
        [booking_id]
    );
};

const getBookings = async () => {

    const result = await pool.query(`
        SELECT
            b.booking_id,
            u.name,
            m.title,
            s.seat_number,
            sh.theatre,
            sh.show_time
        FROM bookings b
        JOIN users u ON b.user_id=u.user_id
        JOIN shows sh ON b.show_id=sh.show_id
        JOIN movies m ON sh.movie_id=m.movie_id
        JOIN seats s ON b.seat_id=s.seat_id
        ORDER BY b.booking_id;
    `);

    return result.rows;
};

module.exports = {
    createBooking,
    cancelBooking,
    getBookings
};