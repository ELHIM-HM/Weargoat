const rateLimit = require("express-rate-limit");

const loginLimiter = rateLimit({
  windowMs:  60 * 1000,
  max: 3,
  message: {
    errors: [
      {
        type: "rate-limit",
        msg: "Too many login attempts from this acount , please ask admin to reset your password.",
        path: "",
        location: "server",
      },
    ],
  },
  headers: true,
});

module.exports = loginLimiter;
