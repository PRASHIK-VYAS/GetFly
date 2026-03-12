const { DataTypes } = require("sequelize");
const sequelize = require("../config/database");

const User = sequelize.define("User", {

  // primary key
  id: {
    type: DataTypes.INTEGER,
    autoIncrement: true,
    primaryKey: true
  },

  // user name
  name: {
    type: DataTypes.STRING,
    allowNull: false
  },

  // unique email
  email: {
    type: DataTypes.STRING,
    unique: true,
    allowNull: false
  },

  // hashed password
  password_hash: {
    type: DataTypes.STRING,
    allowNull: false
  },

  // user role
  role: {
    type: DataTypes.ENUM("admin","manager","worker"),
    defaultValue: "worker"
  }

},{
  timestamps:true,
  createdAt:"created_at",
  updatedAt:false
});

module.exports = User;