var jwt = require("jsonwebtoken");
const authMiddleware = (req, res, next) => {
  const token = req.header("auth")
  
  if (!token) {
    return res.status(401).json({ msg: "No token, authorization denied" })
  }

  try {
    const decoded = jwt.verify(token, "supersecretkey123");
    req.user = decoded.user;
    next();
  } catch (err) {
    res.status(401).json({ msg: "Token is not valid" })
  }
};

module.exports = authMiddleware
