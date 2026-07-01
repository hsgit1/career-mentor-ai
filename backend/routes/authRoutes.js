const express = require("express");
const { registerUser, loginUser } = require("../controllers/authController");

const router = express.Router();

router.post("/register", registerUser);
router.post("/login", loginUser);

module.exports = router;
router.get("/register-test", (req, res) => {
    res.send(`
      <form method="POST" action="/api/auth/register">
        <input name="full_name" value="Himanshu Singh" />
        <input name="email" value="himanshu@example.com" />
        <input name="password" value="123456" />
        <input name="role" value="student" />
        <button type="submit">Register</button>
      </form>
    `);
  });
  
  router.get("/login-test", (req, res) => {
    res.send(`
      <form method="POST" action="/api/auth/login">
        <input name="email" value="himanshu@example.com" />
        <input name="password" value="123456" />
        <button type="submit">Login</button>
      </form>
    `);
  });