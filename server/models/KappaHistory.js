const mongoose = require("mongoose");

const kappaHistorySchema = new mongoose.Schema(
  {
    // ==========================
    // Dataset
    // ==========================
    dataset: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Dataset",
      required: true,
      index: true,
    },

    // ==========================
    // Dataset Name
    // ==========================
    datasetName: {
      type: String,
      required: true,
    },

    // ==========================
    // Total Records
    // ==========================
    totalRecords: {
      type: Number,
      required: true,
    },

    // ==========================
    // Annotator 1
    // ==========================
    annotator1: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },

    // ==========================
    // Annotator 2
    // ==========================
    annotator2: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },

    // ==========================
    // Observed Agreement
    // ==========================
    observedAgreement: {
      type: Number,
      required: true,
    },

    // ==========================
    // Expected Agreement
    // ==========================
    expectedAgreement: {
      type: Number,
      required: true,
    },

    // ==========================
    // Cohen's Kappa
    // ==========================
    kappa: {
      type: Number,
      required: true,
    },

    // ==========================
    // Interpretation
    // ==========================
    interpretation: {
      type: String,
      required: true,
    },

    // ==========================
    // Report File Name
    // ==========================
    reportFile: {
      type: String,
      default: "",
    },

    // ==========================
    // Calculated By
    // ==========================
    calculatedBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
    },
  },
  {
    timestamps: true,
  }
);

module.exports = mongoose.model(
  "KappaHistory",
  kappaHistorySchema
);