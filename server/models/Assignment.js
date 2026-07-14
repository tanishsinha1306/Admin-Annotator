const mongoose = require("mongoose");

const assignmentSchema = new mongoose.Schema(
  {
    dataset: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Dataset",
      required: true,
      index: true,
    },

    record: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Data",
      required: true,
      index: true,
    },

    annotator: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
      index: true,
    },

   label: {
  type: String,
  default: "",
},

    status: {
      type: String,
      enum: ["Pending", "Completed"],
      default: "Pending",
    },

    assignedAt: {
      type: Date,
      default: Date.now,
    },

    completedAt: {
      type: Date,
      default: null,
    },

    submittedAt: {
      type: Date,
      default: null,
    },

    reviewedAt: {
      type: Date,
      default: null,
    },

    reviewStatus: {
      type: String,
      enum: ["Pending", "Approved", "Rejected"],
      default: "Pending",
    },
  },
  {
    timestamps: true,
  }
);

assignmentSchema.index(
  {
    record: 1,
    annotator: 1,
  },
  {
    unique: true,
  }
);

module.exports = mongoose.model(
  "Assignment",
  assignmentSchema
);