const express = require("express");
const router = express.Router();

// controllers
const {
  createProject,
  getAllProjects,
  getProjectById,
  updateProject,
  deleteProject
} = require("../controllers/project.controller");

const {
  createDPR,
  getProjectDPRs
} = require("../controllers/dpr.controller");

// middleware
const authMiddleware = require("../middleware/auth.middleware");
const { allowRoles } = require("../middleware/role.middleware");




// Create project (admin or manager)
router.post(
  "/projects",
  authMiddleware,
  allowRoles("admin","manager"),
  createProject
);

// Get all projects
router.get(
  "/projects",
  authMiddleware,
  getAllProjects
);

// Get single project
router.get(
  "/projects/:id",
  authMiddleware,
  getProjectById
);

// Update project
router.put(
  "/projects/:id",
  authMiddleware,
  allowRoles("admin","manager"),
  updateProject
);

// Delete project (admin only)
router.delete(
  "/projects/:id",
  authMiddleware,
  allowRoles("admin"),
  deleteProject
);



router.post(
  "/projects/:id/dpr",
  authMiddleware,
  createDPR
);


router.get(
  "/projects/:id/dpr",
  authMiddleware,
  getProjectDPRs
);

module.exports = router;


