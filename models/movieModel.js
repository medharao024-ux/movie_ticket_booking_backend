const pool = require("../config/db");

const getMoviesAndShows = async () => {
    const result = await pool.query(`
        SELECT
            movies.movie_id,
            movies.title,
            movies.language,
            shows.show_id,
            shows.theatre,
            shows.show_time,
            shows.price
        FROM movies
        INNER JOIN shows
        ON movies.movie_id = shows.movie_id
    `);

    return result.rows;
};

module.exports = {
    getMoviesAndShows
};