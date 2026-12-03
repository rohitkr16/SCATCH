
const jwt = require("jsonwebtoken");
const userModel = require("../models/user-model");

module.exports = async function (req, res, next) {
  if (!req.cookies || !req.cookies.token) {
    req.flash("error", "You must be logged in to access this page.");
    return res.redirect("/");
  }

  try {
    const decoded = jwt.verify(
      req.cookies.token,
      process.env.JWT_KEY || "development-jwt-secret-change-me"
    );

    const user = await userModel
      .findOne({ email: decoded.email })
      .select("-password");

    if (!user) {
      req.flash("error", "User not found. Please log in again.");
      return res.redirect("/");
    }

    req.user = user;
    next();
  } catch (err) {
    req.flash("error", "Your session is invalid. Please log in again.");
    return res.redirect("/");
  }
};
