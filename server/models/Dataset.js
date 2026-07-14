const mongoose = require("mongoose");

const datasetSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
      trim: true,
    },

    totalRecords: {
      type: Number,
      default: 0,
    },

    uploadedBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },

    status: {
      type: String,
      enum: ["Pending", "Completed"],
      default: "Pending",
    },

    labels: {
  type: [String],
  required: true,
  default: ["Positive", "Negative", "Skip"],
},
  },
  {
    timestamps: true,
  }
);

module.exports = mongoose.model(
  "Dataset",
  datasetSchema
);