// const express = require("express");
// const { signup, login } = require("../controllers/authcontroller");

// const router = express.Router();

// /** --- Simple validations to match task rules --- */
// const validateSignup = (req, res, next) => {
//   const { name, email, password, address } = req.body;
//   const errors = [];

//   console.log("🔍 Password received from Postman:", password);
  
//   // Name: 20–60 chars
//   if (!name || name.length < 3 || name.length > 60) {
//   errors.push("Name must be between 3 and 60 characters.");
// }


//   // Address: max 400 chars
//   if (address && address.length > 400) {
//     errors.push("Address must be at most 400 characters.");
//   }

//   // Email: basic format check
//   const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
//   if (!email || !emailRegex.test(email)) {
//     errors.push("Invalid email address.");
//   }

//   //Password: 8–16, at least 1 uppercase and 1 special character
//   const passRegex = /^(?=.*[A-Z])(?=.*[^A-Za-z0-9]).{8,16}$/;
//   if (!password || !passRegex.test(password)) {
//     errors.push(
//       "Password must be 8–16 characters and include at least one uppercase letter and one special character."
//     );
//   }
// // if (password.length < 6) {
// //   errors.push("Password must be at least 6 characters long.");
// // }

//   if (errors.length) return res.status(400).json({ message: "Validation failed", errors });
//   next();
// };

// router.post("/signup", validateSignup, signup);
// router.post("/login", login);

// module.exports = router;

const express = require("express");
// const { signup, login } = require("/controllers/authController"); // make sure file name matches
const { signup, login } = require("../controllers/authcontroller");
const router = express.Router();

// Signup Validation Middleware
const validateSignup = (req, res, next) => {
  const { name, email, password, address } = req.body;
  const errors = [];

  // Name: 3–60 chars
  if (!name || name.length < 3 || name.length > 60) {
    errors.push("Name must be between 3 and 60 characters.");
  }

  // Address: max 400 chars
  if (address && address.length > 400) {
    errors.push("Address must be at most 400 characters.");
  }

  // Email: basic format check
  const emailRegex = /^[^\\s@]+@[^\\s@]+\\.[^\\s@]+$/;
  if (!email || !emailRegex.test(email)) {
    errors.push("Invalid email address.");
  }

  // Password: 8–16, at least 1 uppercase and 1 special character
  const passRegex = /^(?=.[A-Z])(?=.[^A-Za-z0-9]).{8,16}$/;
  if (!password || !passRegex.test(password)) {
    errors.push(
      "Password must be 8–16 characters and include at least one uppercase letter and one special character."
    );
  }

  if (errors.length) {
    return res.status(400).json({ message: "Validation failed", errors });
  }

  next();
};

// Routes
router.post("/signup", validateSignup, signup);
router.post("/login", login);

module.exports = router;