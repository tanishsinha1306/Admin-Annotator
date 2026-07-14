const mongoose = require("mongoose");

const dataSchema = new mongoose.Schema(
  {
    // ==========================
    // Record Text
    // ==========================
    text: {
      type: String,
      required: true,
      trim: true,
    },

    textId: {
  type: String,
  required: true,
},

    // ==========================
    // Dataset Reference
    // ==========================
    dataset: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Dataset",
      required: true,
    },
  },
  {
    timestamps: true,
  }
);

module.exports = mongoose.model("Data", dataSchema);