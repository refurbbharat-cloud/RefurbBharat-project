const jwt = require("jsonwebtoken");

const protect = async (req, res, next) => {
  const authHeader = req.headers.authorization;

  if (!authHeader || !authHeader.startsWith("Bearer ")) {
    return res.status(401).json({
      message: "Unauthorized",
    });
  }

  const token = authHeader.split(" ")[1];

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    req.user = {
      id: decoded.id,
      email: decoded.email,
      name: decoded.name,
    };

    if (!req.user.id) {
      return res.status(401).json({
        message: "Invalid token, user ID not found",
      });
    }

    next();
  } catch (error) {
    return res.status(401).json({
      message: "Session expired ,please login again",
    });
  }
};

module.exports = protect;