const jwt = require("jsonwebtoken");

const verifyJWT = (req, res, next) => {
  const authHeader = req.headers["authorization"]; // `Bearer <token>`
  if (!authHeader) return res.status(401).json({ message: "not authorized" }); // 401 : unauthorized


  const token = authHeader.split(" ")[1];
  jwt.verify(token, process.env.ACCESS_TOKEN_SECRET, (err, decoded) => {
    if (err) return res.status(403).json({ message: "invalid token" }); // 403 forbidden
    req.user = decoded.username;
    next();
  });
};

module.exports = verifyJWT;

// now you can put this verification in any route you want to protect
