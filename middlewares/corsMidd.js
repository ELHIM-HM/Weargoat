const corsMidd = (req, res, next) => {
  res.setHeader(
    "Access-Control-Allow-Origin",
    "https://weargoat-j2hj.onrender.com"
  );
  // res.setHeader(
  //   "Access-Control-Allow-Origin",
  //   "http://localhost:5173"
  // );

  res.setHeader(
    "Access-Control-Allow-Methods",
    "GET, POST, PUT, PATCH , DELETE, OPTIONS"
  );
  res.setHeader("Access-Control-Allow-Headers", "Content-Type, Authorization");
  res.setHeader("Access-Control-Allow-Credentials", "true");

  // If it's a preflight request, respond with 200 and end the request
  if (req.method === "OPTIONS") {
    return res.status(200).end();
  }

  next();
};

module.exports = corsMidd;
