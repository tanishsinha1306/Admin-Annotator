const express = require("express");

const router = express.Router();

const {
  getDatasets,
  getDatasetById,
  deleteDataset,
  getDatasetStats,
} = require("../controllers/datasetController");

const {
  protect,
  adminOnly,
} = require("../middleware/authMiddleware");

// ==========================
// Get All Datasets
// ==========================
router.get(
  "/",
  protect,
  adminOnly,
  getDatasets
);

// ==========================
// Get Dataset By ID
// ==========================
router.get(
  "/:id",
  protect,
  adminOnly,
  getDatasetById
);

// ==========================
// Dataset Statistics
// ==========================
router.get(
  "/:id/stats",
  protect,
  adminOnly,
  getDatasetStats
);

// ==========================
// Delete Dataset
// ==========================
router.delete(
  "/:id",
  protect,
  adminOnly,
  deleteDataset
);

module.exports = router;