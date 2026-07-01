const db = require("../config/db");

const testDatabase = async (req, res) => {
  try {
    const [rows] = await db.query("SELECT 1 + 1 AS result");

    res.json({
      status: "success",
      message: "MySQL connected successfully",
      result: rows[0].result,
    });
  } catch (error) {
    res.status(500).json({
      status: "error",
      message: "Database connection failed",
      error: error.message,
    });
  }
};

module.exports = { testDatabase };