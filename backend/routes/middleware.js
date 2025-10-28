export const dummyAuth = (req, res, next) => {
  const token = req.headers.authorization?.split(" ")[1];
  if (token === "dummy-jwt-token") {
    next();
  } else {
    return res.status(401).json({ message: "Unauthorized - Invalid or missing token" });
  }
};
