const sequelize = require("../config/database");

const User = require("./user.model");
const Project = require("./project.model");
const DPR = require("./dpr.model");

/* Relationships */

// One user can create many projects
User.hasMany(Project, { foreignKey: "created_by" });
Project.belongsTo(User, { foreignKey: "created_by" });

// One project can have many daily reports
Project.hasMany(DPR, { foreignKey: "project_id" });
DPR.belongsTo(Project, { foreignKey: "project_id" });

// One user can submit many reports
User.hasMany(DPR, { foreignKey: "user_id" });
DPR.belongsTo(User, { foreignKey: "user_id" });

module.exports = {
  sequelize,
  User,
  Project,
  DPR
};