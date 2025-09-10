const { DataTypes } = require("sequelize");
const sequelize = require("../config/db");
const User = require("./user");

const Store = sequelize.define("Store", {
  id: { type: DataTypes.INTEGER, autoIncrement: true, primaryKey: true },
  name: { type: DataTypes.STRING, allowNull: false },
  email: { type: DataTypes.STRING, allowNull: false },
  address: { type: DataTypes.STRING, allowNull: false }
});

// Relation: One Store belongs to one Owner (User)
Store.belongsTo(User, { foreignKey: "ownerId" });
User.hasMany(Store, { foreignKey: "ownerId" });

module.exports = Store;