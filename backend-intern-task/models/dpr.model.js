const { DataTypes } = require("sequelize");
const sequelize = require("../config/database");

const DPR = sequelize.define("DPR", {

  // Primary key
  id: {
    type: DataTypes.INTEGER,
    autoIncrement: true,
    primaryKey: true
  },

  // Project reference
  project_id: {
    type: DataTypes.INTEGER,
    allowNull: false
  },

  // User who submitted report
  user_id: {
    type: DataTypes.INTEGER,
    allowNull: false
  },

  // Report date
  date: {
    type: DataTypes.DATE,
    allowNull: false
  },

  // Work done description
  work_description: {
    type: DataTypes.TEXT
  },

  // Weather condition
  weather: {
    type: DataTypes.STRING
  },

  // Number of workers
  worker_count: {
    type: DataTypes.INTEGER
  }

},{
  tableName: "daily_reports",

  timestamps: true,

  createdAt: "created_at",

  updatedAt: false
});

module.exports = DPR;