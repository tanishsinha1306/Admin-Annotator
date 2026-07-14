const express = require("express");

const router = express.Router();

const {

  saveKappaHistory,

  getAllHistory,

  getHistoryById,

  deleteHistory,

} = require("../controllers/kappaHistoryController");

const {

  protect,

  adminOnly,

} = require("../middleware/authMiddleware");

// ==========================================
// Save Kappa History
// ==========================================
router.post(
  "/",
  protect,
  adminOnly,
  saveKappaHistory
);

// ==========================================
// Get All History
// ==========================================
router.get(
  "/",
  protect,
  adminOnly,
  getAllHistory
);

// ==========================================
// Get History By ID
// ==========================================
router.get(
  "/:id",
  protect,
  adminOnly,
  getHistoryById
);

// ==========================================
// Delete History
// ==========================================
router.delete(
  "/:id",
  protect,
  adminOnly,
  deleteHistory
);

module.exports = router;