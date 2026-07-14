const fs = require("fs");
const csv = require("csv-parser");
const { Parser } = require("json2csv");

const Data = require("../models/Data");
const User = require("../models/User");
const Dataset = require("../models/Dataset");
const Assignment = require("../models/Assignment");

// =======================
// Upload CSV
// =======================
const uploadCSV = async (req, res) => {

  try {

    if (!req.file) {

      return res.status(400).json({
        message: "No CSV file uploaded",
      });

    }

    const { name, description, labels } = req.body;

    if (!name) {

      return res.status(400).json({
        message: "Dataset Name Required",
      });

    }

    // Dataset Create
const dataset = await Dataset.create({

  name,

  description,

  labels: labels
    .split(",")
    .map((item) => item.trim()),

  uploadedBy: req.user.id,

});

    const results = [];

    fs.createReadStream(req.file.path)

      .pipe(csv())

      .on("data", (row) => {

        if (row.text) {

         results.push({

  textId: row.text_id,

  text: row.text.trim(),

  dataset: dataset._id,

});

        }

      })

      .on("end", async () => {

        try {

          await Data.insertMany(results);

          dataset.totalRecords = results.length;

          await dataset.save();

          fs.unlinkSync(req.file.path);

          res.status(200).json({

            message: "Dataset Uploaded Successfully",

            dataset,

          });

        }

        catch(err){

          console.log(err);

          if(fs.existsSync(req.file.path)){

            fs.unlinkSync(req.file.path);

          }

          res.status(500).json({

            message:"Database Error"

          });

        }

      });

  }

  catch(error){

    console.log(error);

    res.status(500).json({

      message:"Server Error"

    });

  }

};

// =======================
// Get All Data
// =======================
const getAllData = async (req, res) => {
  try {

    const data = await Data.find()
      .populate("dataset", "name")
      .sort({ createdAt: 1 });

    res.status(200).json(data);

  } catch (error) {

    console.log(error);

    res.status(500).json({
      message: "Server Error",
    });

  }
};

// =======================
// Assign Data
// =======================
const assignData = async (req, res) => {

  try {

   const {
  datasetId,
  annotatorId,
  startRecord,
  endRecord,
} = req.body;

  if (
  !datasetId ||
  !annotatorId ||
  startRecord == null ||
  endRecord == null
) {

      return res.status(400).json({

        message: "All Fields Are Required",

      });

    }

    const annotator = await User.findById(annotatorId);

    if (!annotator) {

      return res.status(404).json({

        message: "Annotator Not Found",

      });

    }

    if (annotator.role !== "annotator") {

      return res.status(400).json({

        message: "Invalid Annotator",

      });

    }

    const records = await Data.find({

      dataset: datasetId,

    }).sort({ createdAt: 1 });

    if (records.length === 0) {

      return res.status(400).json({

        message: "Dataset Empty",

      });

    }

    if (

      startRecord < 1 ||

      endRecord > records.length ||

      startRecord > endRecord

    ) {

      return res.status(400).json({

        message: "Invalid Record Range",

      });

    }

let assignedCount = 0;

for (let i = startRecord - 1; i <= endRecord - 1; i++) {

  const record = records[i];

  // Same record same annotator ko dubara assign nahi hoga
  const duplicate = await Assignment.findOne({

    record: record._id,

    annotator: annotatorId,

  });

  if (duplicate) {

    continue;

  }

  await Assignment.create({

    dataset: datasetId,

    record: record._id,

    annotator: annotatorId,

    status: "Pending",

  });

  assignedCount++;

}

if (assignedCount === 0) {

  return res.status(400).json({

    success: false,

    message: "Selected Records Already Assigned To This Annotator",

  });

}

res.status(200).json({

  success: true,

  message: `${assignedCount} Record(s) Assigned Successfully`,

  assigned: assignedCount,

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


  

// =======================
// Get My Data
// =======================
const getMyData = async (req, res) => {

  try {

    const assignments = await Assignment.find({

  annotator: req.user.id,

  status: "Pending",

})

      .populate("record")

      .populate("dataset","name labels")

      .sort({ createdAt: 1 });

    const myRecords = assignments.map((item) => ({

      _id: item._id,

      recordId: item.record._id,

      text: item.record.text,

      textId: item.record.textId,

      dataset: item.dataset,

      label: item.label,

      status: item.status,

      

    }));

    res.status(200).json(myRecords);

  }

  catch (error) {

    console.log(error);

    res.status(500).json({

      message: "Server Error",

    });

  }

};

const getMyHistory = async (req, res) => {

  try {

    const history = await Assignment.find({

      annotator: req.user.id,

      status: "Completed",

    })
      .populate("record")
      .populate("dataset","name labels")
      .sort({ completedAt: -1 });

    const completedRecords = history.map((item) => ({

      _id: item._id,

      recordId: item.record._id,

      text: item.record.text,

      dataset: item.dataset,

      label: item.label,

      status: item.status,

      completedAt: item.completedAt,

    }));

    res.status(200).json(completedRecords);

  } catch (error) {

    console.log(error);

    res.status(500).json({

      message: "Server Error",

    });

  }

};
// =======================
// Update Label
// =======================
const updateLabel = async (req, res) => {

  try {

    const { label } = req.body;

    // Assignment Find
    const assignment = await Assignment.findById(req.params.id);

    if (!assignment) {

      return res.status(404).json({

        message: "Assignment Not Found",

      });

    }

    // Check Owner
    if (assignment.annotator.toString() !== req.user.id) {

      return res.status(403).json({

        message: "Access Denied",

      });

    }

    // Get Dataset
    const dataset = await Dataset.findById(assignment.dataset);

    if (!dataset) {

      return res.status(404).json({

        message: "Dataset Not Found",

      });

    }

    // Dynamic Label Validation
    if (!dataset.labels.includes(label)) {

      return res.status(400).json({

        message: "Invalid Label",

      });

    }

    // Save Label
    assignment.label = label;

    assignment.status = "Completed";

    assignment.completedAt = new Date();

    await assignment.save();

    const totalAssignments = await Assignment.countDocuments({

      dataset: assignment.dataset,

      annotator: req.user.id,

    });

    const completedAssignments = await Assignment.countDocuments({

      dataset: assignment.dataset,

      annotator: req.user.id,

      status: "Completed",

    });

    const datasetCompleted =
      totalAssignments === completedAssignments;

    res.status(200).json({

      success: true,

      message: "Label Saved Successfully",

      assignment,

      datasetCompleted,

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
// =======================
// Export CSV
// =======================
const exportCSV = async (req, res) => {

  try {

    const assignments = await Assignment.find({

      dataset: req.params.datasetId,

    })

      .populate("record")

      .populate("annotator", "username")

      .populate("dataset", "name");

    const csvData = assignments.map((item, index) => ({

      "S.No": index + 1,

      Dataset: item.dataset?.name,

      Record: item.record?.text,

      Annotator: item.annotator?.username,

      Label: item.label || "Pending",

      Status: item.status,

     

    }));

    const parser = new Parser({

      fields: [

        "S.No",

        "Dataset",

        "Record",

        "Annotator",

        "Label",

        "Status",

      
      ],

    });

    const csv = parser.parse(csvData);

    res.header(

      "Content-Type",

      "text/csv"

    );

    res.attachment("Annotation_Report.csv");

    return res.send(csv);

  }

  catch (error) {

    console.log(error);

    res.status(500).json({

      success: false,

      message: "Server Error",

    });

  }

};


module.exports = {
  uploadCSV,
  getAllData,
  assignData,
  getMyData,
  getMyHistory,
  updateLabel,
  exportCSV,
   
};
  