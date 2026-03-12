const { DataTypes } = require("sequelize");
const sequelize = require("../config/database");

const Project = sequelize.define("Project", {

  // Primary key
  id: {
    type: DataTypes.INTEGER,
    autoIncrement: true,
    primaryKey: true
  },

  // Project name
  name: {
    type: DataTypes.STRING,
    allowNull: false
  },

  // Description of the project
  description: {
    type: DataTypes.TEXT
  },

  // Start date of project
  start_date: {
    type: DataTypes.DATE
  },

  // End date of project
  end_date: {
    type: DataTypes.DATE
  },

  // Status of project
  status: {
    type: DataTypes.ENUM("planned","active","completed"),
    defaultValue: "planned"
  },

  // User who created the project
  created_by: {
    type: DataTypes.INTEGER,
    allowNull: false
  }

},{
  tableName: "projects",

  timestamps: true,

  createdAt: "created_at",

  updatedAt: false
});

module.exports = Project;