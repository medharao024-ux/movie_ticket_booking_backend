const getUsers = async (req, res) => {
    try {
        const result = await pool.query("SELECT * FROM users");
        res.json(result.rows);
    } catch (err) {
        console.log(err);
        res.status(500).json({
            message: "Error fetching users"
        });
    }
};

module.exports = {
    getUsers
};