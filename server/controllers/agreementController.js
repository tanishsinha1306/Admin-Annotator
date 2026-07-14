const Assignment = require("../models/Assignment");
const Dataset = require("../models/Dataset");
const KappaHistory = require("../models/KappaHistory");

// =========================================
// Check Dataset Completion
// =========================================
const checkDatasetCompletion = async (req, res) => {

  try {

    const { datasetId } = req.params;

    const dataset = await Dataset.findById(datasetId);

    if (!dataset) {

      return res.status(404).json({

        success: false,
        message: "Dataset Not Found",

      });

    }

    // Get all assignments of this dataset

    const assignments = await Assignment.find({

      dataset: datasetId,

    }).populate("annotator", "username");

    if (assignments.length === 0) {

      return res.status(400).json({

        success: false,
        message: "No Assignments Found",

      });

    }

    // Unique Annotators

    const annotatorMap = {};

    assignments.forEach((item) => {

      const id = item.annotator._id.toString();

      if (!annotatorMap[id]) {

        annotatorMap[id] = {

          annotatorId: id,

          username: item.annotator.username,

          total: 0,

          completed: 0,

          status: "Pending",

        };

      }

      annotatorMap[id].total++;

      if (item.status === "Completed") {

        annotatorMap[id].completed++;

      }

    });

    const annotators = Object.values(annotatorMap);

annotators.forEach((item) => {

  if (

    item.total === dataset.totalRecords &&

    item.completed === dataset.totalRecords

  ) {

    item.status = "Completed";

  }

});

    const readyForKappa = annotators.every(

      (item) => item.status === "Completed"

    );

    res.status(200).json({

      success: true,

      dataset: dataset.name,

      annotators,

      readyForKappa,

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

// =========================================
// Calculate Cohen's Kappa
// =========================================
const calculateKappa = async (req, res) => {

  try {

    const {

      datasetId,

      annotator1,

      annotator2,

    } = req.body;

    if (

      !datasetId ||

      !annotator1 ||

      !annotator2

    ) {

      return res.status(400).json({

        success: false,

        message: "All Fields Are Required",

      });

    }

    // Fetch completed assignments of both annotators

    const first = await Assignment.find({

      dataset: datasetId,

      annotator: annotator1,

      status: "Completed",

    });

    const second = await Assignment.find({

      dataset: datasetId,

      annotator: annotator2,

      status: "Completed",

    });

    // Check if both annotators completed all assigned records

const total1 = await Assignment.countDocuments({

  dataset: datasetId,

  annotator: annotator1,

});

const total2 = await Assignment.countDocuments({

  dataset: datasetId,

  annotator: annotator2,

});

if (

  first.length !== total1 ||

  second.length !== total2

) {

  return res.status(400).json({

    success: false,

    message:
      "Both Annotators Must Complete All Assigned Records",

  });

}

    if (

      first.length === 0 ||

      second.length === 0

    ) {

      return res.status(400).json({

        success: false,

        message: "Both Annotators Must Complete Their Assignments",

      });

    }

    // Create record -> label maps

    const map1 = {};

    const map2 = {};

    first.forEach((item) => {

      map1[item.record.toString()] = item.label;

    });

    second.forEach((item) => {

      map2[item.record.toString()] = item.label;

    });

    const commonRecords = Object.keys(map1).filter(

      (id) => map2[id]

    );

    if (commonRecords.length === 0) {

      return res.status(400).json({

        success: false,

        message: "No Common Records Found",

      });

    }

    // Labels

  const dataset = await Dataset.findById(datasetId);

const labels = dataset.labels;

    let agree = 0;

    const freq1 = {};
const freq2 = {};

labels.forEach((label) => {

  freq1[label] = 0;
  freq2[label] = 0;

});
commonRecords.forEach((id) => {

  const l1 = map1[id];
  const l2 = map2[id];

  if (freq1.hasOwnProperty(l1)) {
    freq1[l1]++;
  }

  if (freq2.hasOwnProperty(l2)) {
    freq2[l2]++;
  }

  if (l1 === l2) {
    agree++;
  }

});

    const total = commonRecords.length;

    const po = agree / total;

    let pe = 0;

    labels.forEach((label) => {

      pe +=

        (freq1[label] / total) *

        (freq2[label] / total);

    });

    let kappa = 0;

    if (1 - pe !== 0) {

      kappa = (po - pe) / (1 - pe);

    }

    let interpretation = "";

    if (kappa >= 0.81)

      interpretation = "Almost Perfect";

    else if (kappa >= 0.61)

      interpretation = "Substantial";

    else if (kappa >= 0.41)

      interpretation = "Moderate";

    else if (kappa >= 0.21)

      interpretation = "Fair";

    else if (kappa >= 0)

      interpretation = "Slight";

    else

      interpretation = "Poor";

      const datasetInfo = await Dataset.findById(datasetId);

await KappaHistory.create({

  dataset: datasetId,

  datasetName: datasetInfo.name,

  totalRecords: datasetInfo.totalRecords,

  annotator1,

  annotator2,

  observedAgreement: Number(
    (po * 100).toFixed(2)
  ),

  expectedAgreement: Number(
    (pe * 100).toFixed(2)
  ),

  kappa: Number(
    kappa.toFixed(4)
  ),

  interpretation,

  calculatedBy: req.user.id,

});


    res.status(200).json({

      success: true,

      totalCompared: total,

      observedAgreement: Number(

        (po * 100).toFixed(2)

      ),

      expectedAgreement: Number(

        (pe * 100).toFixed(2)

      ),

      kappa: Number(

        kappa.toFixed(4)

      ),

      interpretation,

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

// =========================================
// Get Kappa History
// =========================================
const getKappaHistory = async (req, res) => {

  try {

    const { datasetId } = req.params;

    const dataset = await Dataset.findById(datasetId);

    if (!dataset) {

      return res.status(404).json({

        success: false,

        message: "Dataset Not Found",

      });

    }

    const assignments = await Assignment.find({

      dataset: datasetId,

      status: "Completed",

    })

      .populate("annotator", "username")

      .sort({ updatedAt: -1 });

    res.status(200).json({

      success: true,

      dataset: dataset.name,

      completedAssignments: assignments.length,

      assignments,

      message:
        "Kappa History Storage Not Enabled Yet",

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

// =========================================
// Exports
// =========================================

module.exports = {

  checkDatasetCompletion,

  calculateKappa,

  getKappaHistory,

};