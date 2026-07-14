import { useEffect, useState } from "react";
import API from "../Services/api";

import Navbar from "../Components/Navbar";
import Sidebar from "../Components/Sidebar";
import { useNavigate } from "react-router-dom";

function AdminDashboard() {


  const navigate = useNavigate();


  const [showPassword, setShowPassword] = useState(false);
  const [labels, setLabels] = useState("");

  const [users, setUsers] = useState([]);
  const [records, setRecords] = useState([]);

  const [datasets, setDatasets] = useState([]);
const [selectedDataset, setSelectedDataset] = useState("");

  const [loading, setLoading] = useState(true);

  const [csvFile, setCsvFile] = useState(null);

  const [datasetName, setDatasetName] = useState("");
const [description, setDescription] = useState("");

  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");

  const [sidebarOpen, setSidebarOpen] = useState(false);

  const [annotatorId, setAnnotatorId] = useState("");
  
  const [startRecord, setStartRecord] = useState("");
const [endRecord, setEndRecord] = useState("");


  const [viewDataset, setViewDataset] = useState(null);

const [viewModalOpen, setViewModalOpen] = useState(false);

useEffect(() => {

    fetchUsers();

    fetchRecords();

    fetchDatasets();

  

}, []);

  // ==========================
  // Fetch Annotators
  // ==========================

  const fetchUsers = async () => {

    try {

      const res = await API.get("/auth/users");

      setUsers(res.data);

    } catch (err) {

      console.log(err);

    }

  };

  // ==========================
  // Fetch Dataset
  // ==========================

  const fetchRecords = async () => {

    try {

      const res = await API.get("/data");

      setRecords(res.data);

    } catch (err) {

      console.log(err);

    } finally {

      setLoading(false);

    }

  };

  const fetchDatasets = async () => {
  try {

    const res = await API.get("/dataset");

    setDatasets(res.data);

  } catch (err) {

    console.log(err);

  }
};

const fetchStats = async () => {

  try {

    if (!selectedDataset) return;

    const res = await API.get(

      `/dataset/${selectedDataset}/stats`

    );

    setStats(res.data);

  }

  catch (err) {

    console.log(err);

  }

};


 

const handleViewDataset = async (datasetId) => {

  try {

    const res = await API.get(`/dataset/${datasetId}`);

    setViewDataset(res.data);

    setViewModalOpen(true);

  }

  catch(err){

    console.log(err);

    alert("Unable to Load Dataset");

  }

};

const exportDataset = async (datasetId) => {

  try{

    const response = await API.get(

      `/data/export/${datasetId}`,

      {

        responseType:"blob"

      }

    );

    const url = window.URL.createObjectURL(

      new Blob([response.data])

    );

    const link=document.createElement("a");

    link.href=url;

    link.download="Dataset.csv";

    document.body.appendChild(link);

    link.click();

    link.remove();

  }

  catch(err){

    console.log(err);

    alert("Export Failed");

  }

};

const deleteAnnotator = async (id) => {

  if (!window.confirm("Delete this annotator?")) return;

  try {

    const res = await API.delete(`/auth/user/${id}`);

    alert(res.data.message);

    fetchUsers();

    fetchRecords();

  } catch (err) {

    alert(
      err.response?.data?.message ||
      "Delete Failed"
    );

  }

};

const handleDeleteDataset = async (datasetId)=>{

  const ok=window.confirm(

    "Delete Dataset?"

  );

  if(!ok) return;

  try{

    await API.delete(

      `/dataset/${datasetId}`

    );

    alert("Deleted");

fetchDatasets();

fetchRecords();

setSelectedDataset("");

setStats({

  total:0,

  assigned:0,

  completed:0,

  pending:0,

});

}
catch(err){

    console.log(err);

    alert("Delete Failed");

  }

};

  // ==========================
  // Statistics
  // ==========================

 

const [stats, setStats] = useState({

  total: 0,

  assigned: 0,

  completed: 0,

  pending: 0,

});

useEffect(() => {

  fetchStats();

}, [selectedDataset]);

if (loading) {
  return (
    <>
      <Navbar />

      <button
        onClick={() => setSidebarOpen(true)}
        className="fixed top-20 left-5 z-50 bg-blue-600 hover:bg-blue-700 text-white p-3 rounded-xl shadow-lg transition"
      >
        ☰
      </button>

      <Sidebar
        isOpen={sidebarOpen}
        onClose={() => setSidebarOpen(false)}
      />

      <div className="min-h-screen bg-slate-100 flex justify-center items-center">

        <div className="text-center">

          <div className="w-14 h-14 border-4 border-blue-600 border-t-transparent rounded-full animate-spin mx-auto"></div>

          <h2 className="mt-5 text-2xl font-bold text-slate-700">
            Loading Dashboard...
          </h2>

        </div>

      </div>
    </>
  );
}

  return (
  <>
    <Navbar />

    <button
  onClick={() => setSidebarOpen(true)}
  className="fixed top-20 left-3 sm:left-5 z-50 bg-blue-600 hover:bg-blue-700 text-white p-2.5 sm:p-3 rounded-xl shadow-lg transition"
>
  ☰
</button>

    <Sidebar
      isOpen={sidebarOpen}
      onClose={() => setSidebarOpen(false)}
    />

   <div className="mt-16 min-h-screen bg-slate-100 px-3 sm:px-5 lg:px-8 py-4 sm:py-6 lg:py-8">

    {/* Hero Section */}
<div className="bg-gradient-to-r from-blue-700 via-blue-600 to-indigo-700 rounded-2xl lg:rounded-3xl shadow-xl p-5 sm:p-7 lg:p-8 text-white">

  <div className="flex flex-col lg:flex-row justify-between lg:items-center gap-6">

    <div className="flex-1">

      <h1 className="text-2xl sm:text-3xl lg:text-5xl font-bold leading-tight">

        Welcome Back, Admin 👋

      </h1>

      <p className="mt-3 text-sm sm:text-base lg:text-lg text-blue-100 leading-7">

        Manage annotators, upload datasets and monitor
        annotation progress from one dashboard.

      </p>

    </div>

    <div className="bg-white/20 backdrop-blur-md rounded-2xl px-6 py-5 w-full sm:w-64 lg:w-72 text-center">

      <p className="uppercase tracking-wider text-xs sm:text-sm">

        Total Datasets

      </p>

      <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mt-2">

        {datasets.length}

      </h2>

    </div>

  </div>

</div>

    {/* Dashboard Cards */}

   <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4 sm:gap-6 mt-6 sm:mt-8">

      {/* Annotators */}

     <div className="bg-white rounded-2xl shadow-md hover:shadow-xl hover:-translate-y-1 transition-all duration-300 p-4 sm:p-5 lg:p-6">

  <div className="flex justify-between items-center gap-4">

    <div className="min-w-0">

      <p className="text-gray-500 text-sm sm:text-base">

        Annotators

      </p>

      <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mt-2 sm:mt-3 text-blue-600">

        {users.length}

      </h2>

    </div>

    <div className="w-12 h-12 sm:w-14 sm:h-14 lg:w-16 lg:h-16 rounded-2xl bg-blue-100 flex items-center justify-center text-2xl sm:text-3xl shrink-0">

      👤

    </div>

  </div>

</div>

      {/* Dataset */}

     <div className="bg-white rounded-2xl shadow-md hover:shadow-xl hover:-translate-y-1 transition-all duration-300 p-4 sm:p-5 lg:p-6">

  <div className="flex justify-between items-center gap-4">

    <div className="min-w-0">

      <p className="text-gray-500 text-sm sm:text-base">

        Dataset

      </p>

      <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mt-2 sm:mt-3 text-blue-600">

        {datasets.length}

      </h2>

    </div>

    <div className="w-12 h-12 sm:w-14 sm:h-14 lg:w-16 lg:h-16 rounded-2xl bg-blue-100 flex items-center justify-center text-2xl sm:text-3xl shrink-0">

      📄

    </div>

  </div>

</div>

      {/* Assigned */}

     <div className="bg-white rounded-2xl shadow-md hover:shadow-xl hover:-translate-y-1 transition-all duration-300 p-4 sm:p-5 lg:p-6">

  <div className="flex justify-between items-center gap-4">

    <div className="min-w-0">

      <p className="text-gray-500 text-sm sm:text-base">

        Assigned

      </p>

      <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mt-2 sm:mt-3 text-blue-600">

        {stats.assigned}

      </h2>

    </div>

    <div className="w-12 h-12 sm:w-14 sm:h-14 lg:w-16 lg:h-16 rounded-2xl bg-blue-100 flex items-center justify-center text-2xl sm:text-3xl shrink-0">

     📤

    </div>

  </div>

</div>

      {/* Completed */}
<div className="bg-white rounded-2xl shadow-md hover:shadow-xl hover:-translate-y-1 transition-all duration-300 p-4 sm:p-5 lg:p-6">

  <div className="flex justify-between items-center gap-4">

    <div className="min-w-0">

      <p className="text-gray-500 text-sm sm:text-base">

        Completed

      </p>

      <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mt-2 sm:mt-3 text-blue-600">

        {stats.completed}

      </h2>

    </div>

    <div className="w-12 h-12 sm:w-14 sm:h-14 lg:w-16 lg:h-16 rounded-2xl bg-blue-100 flex items-center justify-center text-2xl sm:text-3xl shrink-0">

      ✅

    </div>

  </div>

</div>

    </div>
{/* ================= Upload Dataset ================= */}

<section
  id="upload"
  className="mt-10 bg-white rounded-3xl shadow-lg border border-gray-200 overflow-hidden"
>

 <div className="bg-gradient-to-r from-blue-600 to-indigo-600 px-4 sm:px-6 lg:px-8 py-4 sm:py-5">

  <h2 className="text-xl sm:text-2xl font-bold text-white">
      📂 Upload Dataset
    </h2>

    <p className="text-blue-100 mt-1">
      Upload a CSV file containing sentiment records.
    </p>

  </div>

  <div className="mb-5">

  <label className="block mb-2 font-semibold text-gray-700">
    Dataset Name
  </label>

  <input
    type="text"
    value={datasetName}
    onChange={(e) => setDatasetName(e.target.value)}
    placeholder="Example : Amazon Reviews"
    className="w-full border rounded-xl p-3"
  />

</div>

<div className="mb-5">

  <label className="block mb-2 font-semibold text-gray-700">
    Description
  </label>

  <textarea
    rows="3"
    value={description}
    onChange={(e) => setDescription(e.target.value)}
    placeholder="Short description..."
    className="w-full border rounded-xl p-3"
  />

</div>

<div className="mb-5">

  <label className="block mb-2 font-semibold text-gray-700">
    Labels
  </label>

  <input
    type="text"
    value={labels}
    onChange={(e) => setLabels(e.target.value)}
    placeholder="Example: Positive,Negative,Skip"
    className="w-full border rounded-xl p-3"
  />

  <p className="text-sm text-gray-500 mt-2">
    Separate labels using commas.
  </p>

</div>

  <div className="p-4 sm:p-6 lg:p-8">

    <label className="block mb-3 font-semibold text-gray-700">
      Choose CSV File
    </label>

    <input
      type="file"
      accept=".csv"
      onChange={(e) => setCsvFile(e.target.files[0])}
      className="w-full border-2 border-dashed border-blue-300 rounded-xl p-5 cursor-pointer hover:border-blue-500 transition"
    />

    {csvFile && (
      <div className="mt-4 bg-blue-50 border border-blue-200 rounded-xl p-4">

        <p className="font-semibold text-blue-700">
          Selected File
        </p>

        <p className="text-gray-700 mt-1">
          {csvFile.name}
        </p>

      </div>
    )}

    <button
      onClick={async () => {

        if (!csvFile) {
          return alert("Please select a CSV file");
        }

        if (!datasetName.trim()) {

  return alert("Enter Dataset Name");

}

if (!labels.trim()) {

  return alert("Enter Labels");

}

        const formData = new FormData();

        formData.append("name", datasetName);
formData.append("description", description);

        formData.append("file", csvFile);
formData.append("labels", labels);
        try {

          const res = await API.post(
            "/data/upload",
            formData,
            {
              headers: {
                "Content-Type": "multipart/form-data",
              },
            }
          );

          alert(res.data.message);

          setCsvFile(null);
          setDatasetName("");
setDescription("");
setLabels("");

          fetchRecords();
fetchStats();
          fetchDatasets();

        } catch (err) {

          console.log(err);

          alert(
            err.response?.data?.message ||
            "Upload Failed"
          );

        }

      }}
      className="mt-6 bg-blue-600 hover:bg-blue-700 text-white px-8 py-3 rounded-xl font-semibold shadow-md hover:shadow-xl transition duration-300"
    >
      Upload Dataset
    </button>

  </div>

</section>


{/* ================= Create Annotator ================= */}

<section
  id="create"
  className="mt-10 bg-white rounded-3xl shadow-lg border border-gray-200 overflow-hidden"
>

<div className="bg-gradient-to-r from-emerald-600 to-green-600 px-4 sm:px-6 lg:px-8 py-4 sm:py-5">

    <h2 className="text-2xl font-bold text-white">

      👤 Create Annotator

    </h2>

    <p className="text-green-100 mt-1">

      Create a new annotator account.

    </p>

  </div>

  <div className="p-4 sm:p-6 lg:p-8">

   <div className="grid grid-cols-1 md:grid-cols-2 gap-5">

      <div>

        <label className="block mb-2 font-medium text-gray-700">

          Username

        </label>

        <input

          type="text"

          placeholder="Enter Username"

          value={username}

          onChange={(e)=>setUsername(e.target.value)}

          className="w-full rounded-xl border
          border-gray-300 px-4 py-3
          focus:ring-2 focus:ring-green-500
          outline-none"

        />

      </div>

      <div>

        <label className="block mb-2 font-medium text-gray-700">

          Password

        </label>

       <div className="relative">

  <input

    type={showPassword ? "text" : "password"}

    placeholder="Enter Password"

    value={password}

    onChange={(e) => setPassword(e.target.value)}

    className="w-full rounded-xl border
    border-gray-300 px-4 py-3 pr-14
    focus:ring-2 focus:ring-green-500
    outline-none"

  />

  <button

    type="button"

    onClick={() => setShowPassword(!showPassword)}

    className="absolute right-4 top-1/2 -translate-y-1/2
    text-sm text-blue-600 font-medium hover:text-blue-800"

  >

    {showPassword ? "Hide" : "Show"}

  </button>

</div>

      </div>

    </div>

    <button

      onClick={async()=>{

        if(!username || !password){

          return alert("Fill all fields");

        }

        try{

          await API.post("/auth/create-user",{

            username,

            password,

            role:"annotator",

          });

          alert("Annotator Created Successfully");

          setUsername("");

          setPassword("");

          fetchUsers();

        }

        catch(err){

          alert(

            err.response?.data?.message ||

            "Unable to Create Annotator"

          );

        }

      }}

    className="mt-6 w-full sm:w-auto bg-green-600 hover:bg-green-700 text-white px-8 py-3 rounded-xl"

    >

      Create Annotator

    </button>



  </div>

</section>

<section className="mt-10 bg-white rounded-3xl shadow-lg p-8">

  <h2 className="text-2xl font-bold mb-6">

    Manage Annotators

  </h2>

  {users.length === 0 ? (

    <p>No Annotators Found</p>

  ) : (

    users.map((user) => (

      <div
        key={user._id}
        className="flex justify-between items-center border rounded-xl p-4 mb-3"
      >

        <div>

          <h3 className="font-semibold">

            {user.username}

          </h3>

          <p className="text-gray-500">

            {user.role}

          </p>

        </div>

        <button
          onClick={() => deleteAnnotator(user._id)}
          className="bg-red-600 hover:bg-red-700 text-white px-4 py-2 rounded-lg"
        >

          Delete

        </button>

      </div>

    ))

  )}

</section>

{/* ================= Assign Dataset ================= */}

<section
  id="assign"
  className="mt-10 bg-white rounded-3xl shadow-lg border border-gray-200 overflow-hidden"
>

  <div className="bg-gradient-to-r from-orange-500 to-orange-600 px-8 py-5">

    <h2 className="text-2xl font-bold text-white">
      📤 Assign Dataset
    </h2>

    <p className="text-orange-100 mt-1">
      Assign records to an annotator for annotation.
    </p>

  </div>

  <div className="p-8">

   <div className="grid lg:grid-cols-4 gap-6 item-end">

      <div>

  <label className="block text-gray-700 font-medium mb-2">

    Select Dataset

  </label>

  <select

    value={selectedDataset}

    onChange={(e)=>setSelectedDataset(e.target.value)}

    className="w-full border border-gray-300 rounded-xl px-4 py-3
    focus:ring-2 focus:ring-orange-500 outline-none"

  >

    <option value="">

      Choose Dataset

    </option>

    {

      datasets.map((dataset)=>(

        <option
          key={dataset._id}
          value={dataset._id}
        >

          {dataset.name}

        </option>

      ))

    }

  </select>

</div>

      <div>

        <label className="block text-gray-700 font-medium mb-2">
          Select Annotator
        </label>

        <select
          value={annotatorId}
          onChange={(e) => setAnnotatorId(e.target.value)}
          className="w-full border border-gray-300 rounded-xl px-4 py-3
          focus:ring-2 focus:ring-orange-500 outline-none"
        >

          <option value="">
            Choose Annotator
          </option>

          {users.map((user) => (

            <option
              key={user._id}
              value={user._id}
            >
              {user.username}
            </option>

          ))}

        </select>

      </div>

  <div>

  <label className="block text-gray-700 font-medium mb-2">
    Start Record
  </label>

  <input
    type="number"
    placeholder="1"
    value={startRecord}
    onChange={(e) => setStartRecord(e.target.value)}
    className="w-full border border-gray-300 rounded-xl px-4 py-3
    focus:ring-2 focus:ring-orange-500 outline-none"
  />

</div>

<div>

  <label className="block text-gray-700 font-medium mb-2">
    End Record
  </label>

  <input
    type="number"
    placeholder="100"
    value={endRecord}
    onChange={(e) => setEndRecord(e.target.value)}
    className="w-full border border-gray-300 rounded-xl px-4 py-3
    focus:ring-2 focus:ring-orange-500 outline-none"
  />

</div>



    </div>

    {/* ================= Information ================= */}

<div className="mt-6 rounded-xl border border-blue-200 bg-blue-50 p-4">

  <h3 className="text-blue-700 font-semibold">

    ℹ️ Note

  </h3>

  <p className="mt-2 text-sm text-blue-600 leading-6">

    The same records can be assigned to multiple annotators.

    Cohen's Kappa can be calculated only after all assigned
    records of the selected annotators have been completed.

  </p>

</div>

    <button

      onClick={async()=>{

        if(!selectedDataset){

  return alert("Select Dataset");

}

        if(!annotatorId){

          return alert("Select Annotator");

        }

       if (!startRecord || !endRecord) {

  return alert("Enter Record Range");

}
        try{

const res = await API.put("/data/assign", {

    datasetId: selectedDataset,

    annotatorId,

    startRecord: Number(startRecord),

    endRecord: Number(endRecord),

});

          alert(res.data.message);

          setAnnotatorId("");

          setSelectedDataset("");

          setStartRecord("");
setEndRecord("");
setLabels("");

          fetchRecords();
          fetchStats();

          fetchDatasets();

        }

        catch(err){

          alert(

            err.response?.data?.message ||

            "Assignment Failed"

          );

        }

      }}

      className="mt-8 bg-orange-600 hover:bg-orange-700
      text-white px-8 py-3 rounded-xl
      shadow-md hover:shadow-xl transition"

    >

      Assign Records

    </button>

  </div>

</section>

{/* ================= Dataset Table ================= */}

<section
  id="dataset"
  className="mt-10 bg-white rounded-3xl shadow-lg border border-gray-200 overflow-hidden"
>

  <div className="flex justify-between items-center px-8 py-6 border-b">

    <div>

      <h2 className="text-2xl font-bold text-slate-800">
        Dataset Management
      </h2>

      <p className="text-gray-500 mt-1">
       Manage uploaded datasets.
      </p>

    </div>

    <div className="bg-blue-100 text-blue-700 px-5 py-2 rounded-full font-semibold">

  Datasets : {datasets.length}

    </div>

  </div>

  

  <div className="overflow-x-auto">

    <table className="w-full">

      <thead>

        <tr className="bg-slate-800 text-white">

          <th className="px-5 py-6 text-left">
            #
          </th>

          <th className="px-5 py-6 text-left">
            Dataset
          </th>

          <th className="px-5 py-6 text-center">
            Description
          </th>

          <th className="px-5 py-6 text-center">
            Records
          </th>

            <th className="px-5 py-6 text-right">
            Uploaded
          </th>

           <th className="px-5 py-6 text-right">
            Actions
          </th>

        </tr>

      </thead>

      <tbody>

  

  {

    datasets.length === 0 ? (

      <tr>

        <td
          colSpan="6"
          className="text-center py-10 text-gray-500"
        >

          No Dataset Uploaded

        </td>

      </tr>

    ) : (

      datasets.map((item, index) => (

        <tr
          key={item._id}
          className="border-b hover:bg-slate-50 transition"
        >

          {/* Serial Number */}

          <td className="px-5 py-4 font-semibold">

            {index + 1}

          </td>

          {/* Dataset Name */}

          <td className="px-5 py-4">

            <span className="font-semibold text-slate-800">

              {item.name}

            </span>

          </td>

          {/* Description */}

          <td className="px-5 py-4 text-center">

            {item.description || "No Description"}

          </td>

          {/* Total Records */}

          <td className="px-5 py-4 text-center">

            <span className="bg-blue-100 text-blue-700 px-3 py-1 rounded-full">

              {item.totalRecords}

            </span>

          </td>

          {/* Uploaded Date */}

          <td className="px-5 py-4 text-right">

            {

              new Date(item.createdAt)

              .toLocaleDateString()

            }

          </td>

          {/* Actions */}

          <td className="px-5 py-4 text-right">

            <div className="flex justify-end gap-2">

              <button
  onClick={() => handleViewDataset(item._id)}
  className="bg-blue-600 hover:bg-blue-700 text-white px-3 py-2 rounded-lg"
>

  View

</button>

             <button
  onClick={() => exportDataset(item._id)}
  className="bg-green-600 hover:bg-green-700 text-white px-3 py-2 rounded-lg"
>

  Export

</button>

             <button
  onClick={() => handleDeleteDataset(item._id)}
  className="bg-red-600 hover:bg-red-700 text-white px-3 py-2 rounded-lg"
>

  Delete

</button>

            </div>

          </td>

        </tr>

      ))

    )

  }

</tbody>
    </table>

  </div>






  
  
  



</section>

<br />
        <button
  onClick={() => navigate("/agreement")}
  className="bg-indigo-600 hover:bg-indigo-700 text-white px-6 py-3 rounded-xl"
>
  📈 Agreement Analysis
</button>


{/* ==========================================
Agreement History
========================================== */}

<section
  id="history"
  className="bg-white rounded-3xl shadow-xl p-8 mt-10"
>

  <div className="flex items-center justify-between">

    <div>

      <h2 className="text-3xl font-bold text-slate-800">

        📜 Agreement History

      </h2>

      <p className="text-gray-500 mt-2">

        View all previously calculated Cohen's Kappa reports.

      </p>

    </div>

    <button

      onClick={() => navigate("/agreement-history")}

      className="bg-purple-600 hover:bg-purple-700
      text-white px-6 py-3 rounded-xl
      transition"

    >

      Open History

    </button>

  </div>

</section>

{/* ================= Summary ================= */}

<section className="mt-12">

  <div className="flex items-center justify-between mb-6">

    <div>

      <h2 className="text-3xl font-bold text-slate-800">
        Dashboard Summary
      </h2>

      <p className="text-gray-500 mt-1">
        Quick overview of the annotation progress.
      </p>

    </div>

  </div>

  <div className="grid lg:grid-cols-4 md:grid-cols-2 gap-6">

    {/* Total */}

    <div className="bg-gradient-to-r from-blue-500 to-blue-700 rounded-2xl p-6 text-white shadow-lg hover:scale-105 transition">

      <div className="flex justify-between items-center">

        <div>

          <p className="text-blue-100">
Datasets
</p>

<h2 className="text-4xl font-bold mt-3">
{datasets.length}
</h2>

        </div>

        <span className="text-5xl">
          📄
        </span>

      </div>

    </div>

    {/* Assigned */}

    <div className="bg-gradient-to-r from-orange-500 to-orange-700 rounded-2xl p-6 text-white shadow-lg hover:scale-105 transition">

      <div className="flex justify-between items-center">

        <div>

          <p className="text-orange-100">
            Assigned
          </p>

          <h2 className="text-4xl font-bold mt-3">
          {stats.assigned}
          </h2>

        </div>

        <span className="text-5xl">
          📤
        </span>

      </div>

    </div>

    {/* Pending */}

    <div className="bg-gradient-to-r from-yellow-400 to-yellow-600 rounded-2xl p-6 text-white shadow-lg hover:scale-105 transition">

      <div className="flex justify-between items-center">

        <div>

     <p className="text-yellow-100">
  Pending
</p>

      <h2 className="text-4xl font-bold mt-3">
        {stats.pending}
      </h2>

    </div>

    <span className="text-5xl">
      📌
    </span>

      </div>

    </div>

    {/* Completed */}

    <div className="bg-gradient-to-r from-green-500 to-green-700 rounded-2xl p-6 text-white shadow-lg hover:scale-105 transition">

      <div className="flex justify-between items-center">

        <div>

          <p className="text-green-100">
            Completed
          </p>

          <h2 className="text-4xl font-bold mt-3">
           {stats.completed}
          </h2>

        </div>

        <span className="text-5xl">
          ✅
        </span>

      </div>

    </div>

  </div>

</section>

{
viewModalOpen && viewDataset && (

<div className="fixed inset-0 bg-black/50 z-50 flex justify-center items-center">

<div className="bg-white rounded-2xl w-[900px] max-h-[80vh] overflow-y-auto p-6">

<div className="flex justify-between items-center mb-5">

<h2 className="text-2xl font-bold">

{viewDataset.dataset.name}

</h2>

<button

onClick={()=>setViewModalOpen(false)}

className="bg-red-600 text-white px-4 py-2 rounded-lg"

>

Close

</button>

</div>

<p className="mb-5 text-gray-600">

{viewDataset.dataset.description}

</p>

<table className="w-full border">

<thead>

<tr className="bg-slate-800 text-white">

<th className="p-3">

#

</th>

<th className="p-3">

Sentence

</th>

<th className="p-3">
Assignments
</th>

</tr>

</thead>

<tbody>

{

viewDataset.records.map((item,index)=>(

<tr key={item._id} className="border-b">

<td className="p-3">

{index+1}

</td>

<td className="p-3">

{item.text}

</td>

<td className="p-3">

  {

    item.assignments.length === 0 ? (

      <span className="text-gray-500">

        Not Assigned

      </span>

    ) : (

      item.assignments.map((assignment) => (

        <div
          key={assignment._id}
          className="border rounded-lg p-2 mb-2 bg-slate-50"
        >

          <p>

            <b>Annotator :</b>{" "}

            {assignment.annotator.username}

          </p>

          <p>

            <b>Label :</b>{" "}

            {assignment.label || "Pending"}

          </p>

          <p>

            <b>Status :</b>{" "}

            {assignment.status}

          </p>

         

        </div>

      ))

    )

  }

</td>

</tr>

))

}

</tbody>

</table>

</div>

</div>

)
}

{/* ================= Footer ================= */}

<footer className="mt-10 sm:mt-14">

  <div className="bg-slate-900 rounded-2xl sm:rounded-3xl text-white p-5 sm:p-8">

    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">

      {/* Left */}

      <div>

        <h2 className="text-xl sm:text-2xl font-bold">
          Admin Annotation Dashboard
        </h2>

        <p className="text-gray-400 mt-3 leading-7 text-sm sm:text-base">

          Manage datasets, create annotators, assign records
          and monitor annotation progress efficiently from
          one centralized dashboard.

        </p>

        <div className="mt-6 flex flex-wrap gap-2 sm:gap-3">

          <span className="bg-blue-600 px-3 sm:px-4 py-2 rounded-full text-xs sm:text-sm">
            React
          </span>

          <span className="bg-green-600 px-3 sm:px-4 py-2 rounded-full text-xs sm:text-sm">
            Express
          </span>

          <span className="bg-purple-600 px-3 sm:px-4 py-2 rounded-full text-xs sm:text-sm">
            MongoDB
          </span>

          <span className="bg-red-600 px-3 sm:px-4 py-2 rounded-full text-xs sm:text-sm">
            JWT
          </span>

        </div>

      </div>

      {/* Right */}

      <div className="flex justify-start md:justify-end">

        <div className="bg-slate-800 rounded-2xl p-5 sm:p-6 w-full md:w-80">

          <p className="text-gray-400 text-sm">
            Logged In As
          </p>

          <h2 className="text-xl sm:text-2xl font-bold mt-2 break-words">

            {localStorage.getItem("username")}

          </h2>

          <p className="uppercase text-blue-400 mt-2 font-semibold text-sm sm:text-base">

            {localStorage.getItem("role")}

          </p>

          <div className="mt-6 border-t border-slate-700 pt-4">

            <p className="text-xs sm:text-sm text-gray-500">

              © 2026 Sentiment Annotation System

            </p>

            <p className="text-xs sm:text-sm text-gray-500 mt-1">

              Built with React + Express + MongoDB

            </p>

          </div>

        </div>

      </div>

    </div>

  </div>

</footer>
</div>

</>
    
    )

}

export default AdminDashboard;