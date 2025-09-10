// const express = require("express");
// const cors = require("cors");
// require("dotenv").config();
// const sequelize = require("./config/db");

// const app = express();

// // Middlewares
// app.use(cors());
// app.use(express.json());

// // Test route
// app.get("/", (req, res) => {
//   res.send("API is running...");
// });

// // Database connection
// sequelize.authenticate()
//   .then(() => console.log("Database connected"))
//   .catch(err => console.log("Error: " + err));

// const PORT = process.env.PORT || 5500;
// app.listen(PORT, () => console.log(`Server running on port ${PORT}`));

// // const sequelize = require("./config/db");

// sequelize.authenticate()
//   .then(() => console.log("✅ Database connected"))
//   .catch(err => console.log("❌ Error: " + err));

//   const User = require("./models/user");
// const Store = require("./models/store");
// const Rating = require("./models/rating");

// sequelize.sync({ force: true }) // creates tables if they don’t exist
//   .then(() => console.log("✅ All models synced with DB"))
//   .catch(err => console.error("❌ Sync error:", err));

//   const authRoutes = require("./routes/authroutes");
// app.use("/auth", authRoutes);



// New Updated code 
// const express = require("express");
// const cors = require("cors");
// require("dotenv").config();
// const sequelize = require("./config/db");

// const app = express();

// // Middlewares
// app.use(cors());
// app.use(express.json());

// // Test route
// app.get("/", (req, res) => {
//   res.send("API is running...");
// });

// // Auth Routes
// const authRoutes = require("./routes/authroutes");
// app.use("/api/auth", authRoutes);

// // Database connection
// sequelize.authenticate()
//   .then(() => console.log("Database connected"))
//   .catch(err => console.log("Error: " + err));

// const PORT = process.env.PORT || 5500;
// app.listen(PORT, () => console.log(`Server running on port ${PORT}`));

// import authRoutes from "/routes/authRoutes.js";
// const express = require("express");
// const cors = require("cors");
// require("dotenv").config();
// const sequelize = require("./config/db");

// const app = express();

// // Middlewares
// app.use("/api/auth", authRoutes);
// app.use(cors());
// app.use(express.json());

// // Test route
// app.get("/", (req, res) => {
//   res.send("API is running...");
// });

// // Auth Routes
// const authRoutes = require("./routes/auth");
// app.use("/api/auth", authRoutes);

// // Database connection
// sequelize.authenticate()
//   .then(() => console.log("Database connected"))
//   .catch(err => console.log("Error: " + err));

// const PORT = process.env.PORT || 5500;
// app.listen(PORT, () => console.log`(Server running on port ${PORT})`);

// const express = require("express");
// const cors = require("cors");
// require("dotenv").config();
// const sequelize = require("./config/db");
// const authRoutes = require("./routes/authroutes"); // Correct import

// const app = express();

// // Middlewares
// app.use(cors()); // Enable CORS
// app.use(express.json()); // Parse JSON request bodies

// // Test route
// app.get("/", (req, res) => {
//   res.send("API is running...");
// });

// // Auth Routes
// app.use("/api/auth", authRoutes);

// // Database connection
// sequelize.authenticate()
//   .then(() => console.log("✅ Database connected"))
//   .catch(err => console.error("❌ Database connection error:", err));

// // Sync models with the database (use force: false to avoid dropping tables)
// sequelize.sync({ force: false })
//   .then(() => console.log("✅ Models synced with the database"))
//   .catch(err => console.error("❌ Model sync error:", err));

// // Start the server
// const PORT = process.env.PORT || 5500;
// app.listen(PORT, () => console.log`(🚀 Server running on port ${PORT})`);

const express = require("express");
const cors = require("cors");
require("dotenv").config();
const sequelize = require("./config/db");
const authRoutes = require("./routes/authroutes");

const app = express();

// Middlewares
app.use(cors());
app.use(express.json());

// Test route
app.get("/", (req, res) => {
  res.send("API is running...");
});

// Auth Routes
app.use("/api/auth", authRoutes);

// Database connection
sequelize.authenticate()
  .then(() => console.log("✅ Database connected"))
  .catch(err => console.error("❌ Database connection error:", err));

// Sync models with the database
sequelize.sync()
  .then(() => console.log("✅ Models synced with the database"))
  .catch(err => console.error("❌ Model sync error:", err));

const PORT = process.env.PORT || 5500;
app.listen(PORT, () => console.log`(🚀 Server running on port ${PORT})`);