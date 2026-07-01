const express = require("express");
const { testDatabase } = require("../controllers/dbController");

const router = express.Router();

router.get("/test-db", testDatabase);

module.exports = router;