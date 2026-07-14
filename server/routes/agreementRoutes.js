const express = require("express");

const router = express.Router();

const {

  checkDatasetCompletion,

  calculateKappa,

  getKappaHistory,

} = require("../controllers/agreementController");

const {

  protect,

  adminOnly,

} = require("../middleware/authMiddleware");

// =========================================
// Check Dataset Completion
// =========================================

router.get(

  "/check/:datasetId",

  protect,

  adminOnly,

  checkDatasetCompletion

);

// =========================================
// Calculate Cohen's Kappa
// =========================================

router.post(

  "/calculate",

  protect,

  adminOnly,

  calculateKappa

);

// =========================================
// Get Kappa History
// =========================================

router.get(

  "/history/:datasetId",

  protect,

  adminOnly,

  getKappaHistory

);

module.exports = router;