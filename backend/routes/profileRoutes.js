const express = require("express");
const { protect } = require("../middleware/authMiddleware");
const {
  getMyProfile,
  createCareerProfile,
} = require("../controllers/profileController");

const router = express.Router();

router.get("/me", protect, getMyProfile);
router.post("/career-profile", protect, createCareerProfile);
router.get("/career-profile-test", (req, res) => {
    res.send(`
      <form method="POST" action="/api/profile/career-profile">
        <p>This needs JWT token, so browser form will fail for now.</p>
        <input name="education" value="B.Tech CSE" />
        <input name="current_status" value="Fresher" />
        <input name="target_role" value="AI Software Engineer" />
        <input name="skills" value="Python, Node.js, Express, MySQL, AI/ML" />
        <input name="weak_areas" value="DSA, System Design" />
        <input name="experience_level" value="beginner" />
        <input name="goal" value="Get AI/software job and build strong projects" />
        <button type="submit">Create Career Profile</button>
      </form>
    `);
  });

module.exports = router;