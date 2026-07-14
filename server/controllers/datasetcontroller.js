const Dataset = require("../models/Dataset");
const Data = require("../models/Data");
const Assignment = require("../models/Assignment");

// ==========================
// Get All Datasets
// ==========================
const getDatasets = async (req, res) => {
  try {

    const datasets = await Dataset.find()
      .populate("uploadedBy", "username")
      .sort({ createdAt: -1 });

    res.status(200).json(datasets);

  } catch (error) {

    console.log(error);

    res.status(500).json({
      message: "Server Error",
    });

  }
};

// ==========================
// Get Dataset By ID
// ==========================
const getDatasetById = async (req, res) => {

  try {

    const dataset = await Dataset.findById(req.params.id)
      .populate("uploadedBy", "username");

    if (!dataset) {

      return res.status(404).json({
        message: "Dataset Not Found",
      });

    }

    const records = await Data.find({

      dataset: req.params.id,

    });

    const assignments = await Assignment.find({

      dataset: req.params.id,

    })

      .populate("annotator", "username")

      .populate("record");

    const finalRecords = records.map((record) => {

      const assigned = assignments.filter(

        (a) => a.record._id.toString() === record._id.toString()

      );

      return {

        _id: record._id,

        text: record.text,

        assignments: assigned,

      };

    });

    res.status(200).json({

      dataset,

      records: finalRecords,

    });

  }

  catch (error) {

    console.log(error);

    res.status(500).json({

      message: "Server Error",

    });

  }

};

// ==========================
// Delete Dataset
// ==========================
const deleteDataset = async (req, res) => {

  try {

    const dataset = await Dataset.findById(req.params.id);

    if (!dataset) {

      return res.status(404).json({

        message: "Dataset Not Found",

      });

    }

   await Assignment.deleteMany({

  dataset:req.params.id,

});

await Data.deleteMany({

  dataset:req.params.id,

});

    await Dataset.findByIdAndDelete(req.params.id);

    res.status(200).json({

      message: "Dataset Deleted Successfully",

    });

  } catch (error) {

    console.log(error);

    res.status(500).json({

      message: "Server Error",

    });

  }

};

// ==========================
// Dataset Statistics
// ==========================
const getDatasetStats = async (req, res) => {

  try {

    const datasetId = req.params.id;

    const total = await Data.countDocuments({

      dataset: datasetId,

    });

    const assigned = await Assignment.countDocuments({

      dataset: datasetId,

    });

    const completed = await Assignment.countDocuments({

      dataset: datasetId,

      status: "Completed",

    });

    const pending = assigned - completed;

    res.status(200).json({

      total,

      assigned,

      completed,

      pending,

    });

  }

  catch (error) {

    console.log(error);

    res.status(500).json({

      message: "Server Error",

    });

  }

};

module.exports = {

  getDatasets,

  getDatasetById,

  deleteDataset,

  getDatasetStats,

};