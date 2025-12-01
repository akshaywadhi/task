const jwt = require("jsonwebtoken");

const authrization = (req, res, next) => {
  const header = req.headers.authorization;

  if (!header) return res.status(401).json({ message: "token not found" });

  const token = header.split(" ")[1];

  try {
    const data = jwt.verify(token, process.env.JWT_SECRET);
    req.user = data;
    next();
  } catch (err) {
    return res.status(401).json({ message: "token is invalid" });
  }
};

module.exports = authrization
