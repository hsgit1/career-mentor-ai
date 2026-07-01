const axios = require("axios");

const checkAIService = async (req, res) => {
  try {
    const response = await axios.get(`${process.env.AI_SERVICE_URL}/health`);

    res.json({
      status: "success",
      message: "Node.js connected with FastAPI successfully",
      aiServiceResponse: response.data,
    });
  } catch (error) {
    res.status(500).json({
      status: "error",
      message: "Failed to connect with FastAPI AI service",
      error: error.message,
    });
  }
};

const getCareerGuidance = async (req, res) => {
  try {
    const response = await axios.post(
      `${process.env.AI_SERVICE_URL}/career-guidance`,
      req.body
    );

    res.json({
      status: "success",
      message: "Career Guidance Agent response received",
      data: response.data,
    });
  } catch (error) {
    res.status(500).json({
      status: "error",
      message: "Career Guidance Agent failed",
      error: error.message,
    });
  }
};

module.exports = { checkAIService, getCareerGuidance };