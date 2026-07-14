const express = require("express");

const router = express.Router();

const {
  uploadCSV,
  getAllData,
  assignData,
  getMyData,
  getMyHistory,
  updateLabel,
  exportCSV,

} = require("../controllers/dataController");

const upload = require("../middleware/uploadMiddleware");

const {
  protect,
  adminOnly,
} = require("../middleware/authMiddleware");


// ========================
// Upload CSV (Admin)
// ========================
router.post(
  "/upload",
  protect,
  adminOnly,
  upload.single("file"),
  uploadCSV
);


// ========================
// Get All Data (Admin)
// ========================
router.get(
  "/",
  protect,
  adminOnly,
  getAllData
);

// ========================
// Export CSV (Admin)
// ========================
router.get(
  "/export/:datasetId",
  protect,
  adminOnly,
  exportCSV
);


// ========================
// Assign Data (Admin)
// ========================
router.put(
  "/assign",
  protect,
  adminOnly,
  assignData
);


// ========================
// Annotator's Assigned Data
// ========================
router.get(
  "/my-data",
  protect,
  getMyData
);

// ========================
// Annotator Completed History
// ========================
router.get(
  "/my-history",
  protect,
  getMyHistory
);


// ========================
// Update Label
// ========================
router.put(
  "/label/:id",
  protect,
  updateLabel
);

module.exports = router;