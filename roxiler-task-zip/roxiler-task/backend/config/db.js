const { Sequelize } = require("sequelize");
require("dotenv").config();

// Create a new Sequelize instance
const sequelize = new Sequelize(
  process.env.DB_NAME,   // database name
  process.env.DB_USER,   // database username
  process.env.DB_PASS,   // database password
  {
    host: process.env.DB_HOST, // usually localhost
    dialect: "mysql"        // change to "mysql" if you use MySQL
  }
);

module.exports = sequelize;