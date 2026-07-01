const healthCheck = (req, res) => {
    res.json({
      status: "success",
      message: "Career Mentor AI Backend is healthy",
    });
  };
  
  module.exports = { healthCheck };