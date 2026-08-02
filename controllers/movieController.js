const movieModel = require("../models/movieModel");

const getMovies = async (req, res) => {
    try {
        const movies = await movieModel.getMoviesAndShows();
        res.json(movies);
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: "Error fetching movies" });
    }
};

module.exports = {
    getMovies
};