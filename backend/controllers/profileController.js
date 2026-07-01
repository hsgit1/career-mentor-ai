const db = require("../config/db");

const getMyProfile = async (req, res) => {
  try {
    const [users] = await db.query(
      "SELECT id, full_name, email, role, created_at FROM users WHERE id = ?",
      [req.user.id]
    );

    const [profiles] = await db.query(
      "SELECT * FROM career_profiles WHERE user_id = ?",
      [req.user.id]
    );

    res.json({
      status: "success",
      user: users[0],
      careerProfile: profiles[0] || null,
    });
  } catch (error) {
    res.status(500).json({
      status: "error",
      message: "Profile fetch failed",
      error: error.message,
    });
  }
};

const createCareerProfile = async (req, res) => {
  try {
    const {
      education,
      current_status,
      target_role,
      skills,
      weak_areas,
      experience_level,
      goal,
    } = req.body;

    const [existing] = await db.query(
      "SELECT id FROM career_profiles WHERE user_id = ?",
      [req.user.id]
    );

    if (existing.length > 0) {
      return res.status(409).json({
        status: "error",
        message: "Career profile already exists",
      });
    }

    const [result] = await db.query(
      `INSERT INTO career_profiles 
      (user_id, education, current_status, target_role, skills, weak_areas, experience_level, goal) 
      VALUES (?, ?, ?, ?, ?, ?, ?, ?)`,
      [
        req.user.id,
        education,
        current_status,
        target_role,
        skills,
        weak_areas,
        experience_level || "beginner",
        goal,
      ]
    );

    res.status(201).json({
      status: "success",
      message: "Career profile created successfully",
      profileId: result.insertId,
    });
  } catch (error) {
    res.status(500).json({
      status: "error",
      message: "Career profile creation failed",
      error: error.message,
    });
  }
};

module.exports = { getMyProfile, createCareerProfile };