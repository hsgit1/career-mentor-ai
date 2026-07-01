const express = require("express");
const {
  checkAIService,
  getCareerGuidance,
} = require("../controllers/aiController");

const router = express.Router();

router.get("/check-ai", checkAIService);
router.post("/career-guidance", getCareerGuidance);

router.get("/career-guidance-test", (req, res) => {
  res.send(`
    <form method="POST" action="/api/ai/career-guidance">
      <input name="name" value="Himanshu Singh" />
      <input name="education" value="B.Tech CSE" />
      <input name="skills" value="Python, Node.js, Express, MySQL, AI/ML basics" />
      <input name="target_role" value="AI Software Engineer" />
      <input name="weak_areas" value="DSA, System Design, Advanced AI Agents" />
      <button type="submit">Ask Career Guidance Agent</button>
    </form>
  `);
});

module.exports = router;