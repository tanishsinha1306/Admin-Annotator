const KappaHistory = require("../models/KappaHistory");

// ==========================================
// Save Kappa History
// ==========================================
const saveKappaHistory = async (req, res) => {

  try {

    const {

      dataset,
      datasetName,
      totalRecords,
      annotator1,
      annotator2,
      observedAgreement,
      expectedAgreement,
      kappa,
      interpretation,
      reportFile,

    } = req.body;

    if (

      !dataset ||
      !datasetName ||
      !totalRecords ||
      !annotator1 ||
      !annotator2

    ) {

      return res.status(400).json({

        success: false,

        message: "All Fields Are Required",

      });

    }

    const history = await KappaHistory.create({

      dataset,

      datasetName,

      totalRecords,

      annotator1,

      annotator2,

      observedAgreement,

      expectedAgreement,

      kappa,

      interpretation,

      reportFile,

      calculatedBy: req.user.id,

    });

    res.status(201).json({

      success: true,

      message: "Kappa History Saved Successfully",

      history,

    });

  }

  catch (error) {

    console.log(error);

    res.status(500).json({

      success: false,

      message: "Server Error",

    });

  }

};

// ==========================================
// Get All Kappa History
// ==========================================
const getAllHistory = async (req, res) => {

  try {

    const history = await KappaHistory.find()

      .populate("annotator1", "username")

      .populate("annotator2", "username")

      .populate("calculatedBy", "username")

      .sort({ createdAt: -1 });

    res.status(200).json({

      success: true,

      count: history.length,

      history,

    });

  }

  catch (error) {

    console.log(error);

    res.status(500).json({

      success: false,

      message: "Server Error",

    });

  }

};

// ==========================================
// Get History By ID
// ==========================================
const getHistoryById = async (req, res) => {

  try {

    const history = await KappaHistory.findById(req.params.id)

      .populate("annotator1", "username")

      .populate("annotator2", "username")

      .populate("calculatedBy", "username");

    if (!history) {

      return res.status(404).json({

        success: false,

        message: "History Not Found",

      });

    }

    res.status(200).json({

      success: true,

      history,

    });

  }

  catch (error) {

    console.log(error);

    res.status(500).json({

      success: false,

      message: "Server Error",

    });

  }

};

// ==========================================
// Delete History
// ==========================================
const deleteHistory = async (req, res) => {

  try {

    const history = await KappaHistory.findById(req.params.id);

    if (!history) {

      return res.status(404).json({

        success: false,

        message: "History Not Found",

      });

    }

    await KappaHistory.findByIdAndDelete(req.params.id);

    res.status(200).json({

      success: true,

      message: "History Deleted Successfully",

    });

  }

  catch (error) {

    console.log(error);

    res.status(500).json({

      success: false,

      message: "Server Error",

    });

  }

};

// ==========================================
// Exports
// ==========================================

module.exports = {

  saveKappaHistory,

  getAllHistory,

  getHistoryById,

  deleteHistory,

};