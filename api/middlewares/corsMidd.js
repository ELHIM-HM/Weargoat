const corsMidd = (req, res, next) => {
  const allowedOrigins = [
    "http://localhost:5173",
    "https://www.weargoat.store",
    "https://weargoat.store",
  ];

  const origin = req.headers.origin;

  // lfsdjlk

  // Block requests without an Origin header (likely non-browser requests)
  if (!origin) {
    return res
      .status(403)
      .json({ message: "Forbidden. Invalid request source." });
  }

  // Check if the origin is allowed
  if (allowedOrigins.includes(origin)) {
    res.setHeader("Access-Control-Allow-Origin", origin);
    res.setHeader("Access-Control-Allow-Credentials", "true");
  } else {
    // If origin is not allowed, return an error
    return res
      .status(403)
      .json({ message: "CORS policy: This origin is not allowed." });
  }

  res.setHeader(
    "Access-Control-Allow-Methods",
    "GET, POST, PUT, PATCH , DELETE, OPTIONS"
  );
  res.setHeader("Access-Control-Allow-Headers", "Content-Type, Authorization");

  // If it's a preflight request, respond with 200 and end the request
  if (req.method === "OPTIONS") {
    return res.status(200).end();
  }

  next();
};

module.exports = corsMidd;

// ================================== for local host =============================================

// const corsMidd = (req, res, next) => {
//   const allowedOrigins = [
//     "http://localhost:5173",
//     "https://www.weargoat.store/",
//     "https://weargoat.store/",
//   ];

//   // const origin = req.headers.origin;

//   // Block requests without an Origin header (likely non-browser requests)
//   // if (!origin) {
//   //   return res
//   //     .status(403)
//   //     .json({ message: "Forbidden. Invalid request source." });
//   // }

//   // Check if the origin is allowed
//   if (allowedOrigins.includes(allowedOrigins[0])) {
//     res.setHeader("Access-Control-Allow-Origin", allowedOrigins[0]);
//     res.setHeader("Access-Control-Allow-Credentials", "true");
//   } else {
//     // If origin is not allowed, return an error
//     return res
//       .status(403)
//       .json({ message: "CORS policy: This origin is not allowed." });
//   }

//   res.setHeader(
//     "Access-Control-Allow-Methods",
//     "GET, POST, PUT, PATCH , DELETE, OPTIONS"
//   );
//   res.setHeader("Access-Control-Allow-Headers", "Content-Type, Authorization");

//   // If it's a preflight request, respond with 200 and end the request
//   if (req.method === "OPTIONS") {
//     return res.status(200).end();
//   }

//   next();
// };

// module.exports = corsMidd;
