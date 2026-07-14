const express = require("express");

const router = express.Router();

const {
  createUser,
  loginUser,
  getUsers,
  deleteUser,
} = require("../controllers/authController");

const {
  protect,
  adminOnly,
} = require("../middleware/authMiddleware");

// Login
router.post("/login", loginUser);

// Get Annotators
router.get(
  "/users",
  protect,
  adminOnly,
  getUsers
);

router.delete(
  "/user/:id",
  protect,
  adminOnly,
  deleteUser
);

// Create Annotator
router.post(
  "/create-user",
  protect,
  adminOnly,
  createUser
);

module.exports = router;