const userModel = require("../models/user-model");
const bcrypt = require("bcrypt");

const { generateToken } = require("../utils/generateToken");

module.exports.registerUser = async function (req, res) {
  try {
    let { fullName, fullname, email, password } = req.body;
    fullName = (fullName || fullname || "").trim();
    email = (email || "").trim().toLowerCase();

    if (fullName.length < 3) {
      req.flash("error", "Full name must be at least 3 characters");
      return res.redirect("/");
    }
    if (!email || !password) {
      req.flash("error", "Email and password are required");
      return res.redirect("/");
    }

    let user = await userModel.findOne({ email: email });
    if (user) {
      req.flash("error", "User already exists");
      return res.redirect('/');
    }

    bcrypt.genSalt(10, function (err, salt) {
      bcrypt.hash(password, salt, async function (err, hash) {
        if (err) {
          return res.send(err.message);
        } else {
          let user = await userModel.create({
            fullName,
            email,
            password: hash,
          });
          let token = generateToken(user);
          res.cookie("token", token);
          req.flash("success", "Account created successfully");
          res.redirect("/shop");
        }
      });
    });
  } catch (err) {
    res.send(err.message);
  }
};

module.exports.loginUser = async function (req, res) {
  let { email, password } = req.body;
  email = (email || "").trim().toLowerCase();

  let user = await userModel.findOne({ email: email });
  if (!user) {
    req.flash("error", "Email or Password is incorrect");
    return res.redirect('/');
  }

  bcrypt.compare(password, user.password, function (err, result) {
    if (result) {
      let token = generateToken(user);
      res.cookie("token", token);
      // req.flash("success", "Login successfully");
      return res.redirect('/shop')
    } else {
      req.flash("error", "Email or Password is incorrect");
      return res.redirect('/');
    }
  });
};

module.exports.logoutUser = async function (req, res) {
  res.cookie("token", "");
  res.redirect("/");
};