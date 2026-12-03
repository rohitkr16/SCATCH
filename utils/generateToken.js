const jwt = require("jsonwebtoken");

const generateToken=(user)=>{
   return jwt.sign(
      { email: user.email, id: user._id },
      process.env.JWT_KEY || "development-jwt-secret-change-me",
      { expiresIn: "1h"}
   );
}
module.exports.generateToken=generateToken