const jwt = require("jsonwebtoken");
const config = require("../config");

exports.authMiddleware = (req, res, next) => {
  const auth = req.get("authorization") || "";
  const match = auth.match(/^Bearer (.+)$/i);
  if (!match) return res.status(401).json({ error: "missing token" });
  const token = match[1];
  try {
    const payload = jwt.verify(token, config.JWT_SECRET);
    req.user = payload;
    next();
  } catch (err) {
    return res.status(401).json({ error: "invalid token" });
  }
};

exports.role = (roles) => (req, res, next) => {
  const userRoles = (req.user && req.user.roles) || [];
  const allowed = roles.some((r) => userRoles.includes(r));
  if (!allowed) return res.status(403).json({ error: "forbidden" });
  next();
};
