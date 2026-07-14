import { useEffect, useState } from "react";
import API from "../Services/api";
import Navbar from "../Components/Navbar";

function AnnotatorDashboard() {

  const [records, setRecords] = useState([]);

  const [currentIndex, setCurrentIndex] = useState(0);

  const [loading, setLoading] = useState(true);

  useEffect(() => {

    fetchMyData();

  }, []);

  // ==========================
  // Fetch Assigned Records
  // ==========================

  const fetchMyData = async () => {

    try {

      const res = await API.get("/data/my-data");

      setRecords(res.data);

      if (res.data.length > 0) {

        setCurrentIndex(0);

      }

    }

    catch (err) {

      console.log(err);

    }

    finally {

      setLoading(false);

    }

  };

  // ==========================
  // Save Label
  // ==========================

  const saveLabel = async (label) => {

    try {

      const id = records[currentIndex]._id;

      const res = await API.put(

        `/data/label/${id}`,

        {

          label,

        }

      );

 const updated = records.filter(
  (_, index) => index !== currentIndex
);

setRecords(updated);

if (updated.length === 0) {

  if (res.data.datasetCompleted) {

    alert("🎉 Dataset Completed Successfully!");

  } else {

    alert("✅ All Pending Records Completed!");

  }

  return;
}

if (currentIndex >= updated.length) {

  setCurrentIndex(updated.length - 1);

}





    }

    catch (err) {

      alert(

        err.response?.data?.message ||

        "Unable To Save Label"

      );

    }

  };

  // ==========================
  // Statistics
  // ==========================

  const pending = records.length;
const completed = 0;

  if (loading) {

    return (

      <>

        <Navbar />

        <div className="mt-16 flex justify-center items-center h-[80vh]">

          <div className="text-center">

            <div className="w-14 h-14 border-4 border-blue-600 border-t-transparent rounded-full animate-spin mx-auto"></div>

            <h1 className="text-3xl font-bold mt-5">

              Loading...

            </h1>

          </div>

        </div>

      </>

    );

  }

  if (records.length === 0) {

    return (

      <>

        <Navbar />

        <div className="mt-16 flex flex-col justify-center items-center h-[80vh]">

       <h1 className="text-4xl font-bold">
  🎉 No Pending Records
</h1>

<p className="text-gray-500 mt-3">
  You have completed all currently assigned annotations.
</p>

        </div>

      </>

    );

  }

  const currentRecord = records[currentIndex];

    return (

    <>

      <Navbar />

      <div className="max-w-7xl mx-auto mt-24 p-6">

        {/* ================= Hero ================= */}

        <div className="bg-gradient-to-r from-blue-700 to-indigo-700 rounded-3xl p-8 text-white shadow-xl">

          <div className="flex justify-between items-center">

            <div>

              <h1 className="text-4xl font-bold">

                Annotator Dashboard 👋

              </h1>

              <p className="mt-3 text-blue-100 text-lg">

                Welcome {localStorage.getItem("username")}

              </p>

            </div>

            <div className="bg-white/20 backdrop-blur-md rounded-2xl px-8 py-6">

              <p className="text-blue-100">

                Assigned Records

              </p>

              <h2 className="text-5xl font-bold mt-2">

                {records.length}

              </h2>

            </div>

          </div>

        </div>

        {/* ================= Dashboard Cards ================= */}

        <div className="grid lg:grid-cols-4 md:grid-cols-2 gap-6 mt-8">

          <div className="bg-white rounded-2xl shadow-lg p-6">

            <p className="text-gray-500">

              Total Assigned

            </p>

            <h2 className="text-4xl font-bold text-blue-600 mt-3">

              {records.length}

            </h2>

          </div>

          <div className="bg-white rounded-2xl shadow-lg p-6">

            <p className="text-gray-500">

              Completed

            </p>

            <h2 className="text-4xl font-bold text-green-600 mt-3">

              {completed}

            </h2>

          </div>

          <div className="bg-white rounded-2xl shadow-lg p-6">

            <p className="text-gray-500">

              Pending

            </p>

            <h2 className="text-4xl font-bold text-orange-600 mt-3">

              {pending}

            </h2>

          </div>

          <div className="bg-white rounded-2xl shadow-lg p-6">

            <p className="text-gray-500">

              Current Dataset

            </p>

            <h2 className="text-2xl font-bold text-purple-600 mt-3">

             {currentRecord.dataset?.name ?? "Unknown"}

            </h2>

          </div>

        </div>

        {/* ================= Progress ================= */}

        <div className="mt-10">

          <div className="flex justify-between mb-3">

            <span className="font-semibold">

              Annotation Progress

            </span>

            <span>

              {pending} Pending

            </span>

          </div>

          <div className="w-full h-4 bg-gray-300 rounded-full">

            <div

              className="h-4 bg-blue-600 rounded-full transition-all"

              style={{

                width: records.length === 0 ? "0%" : "100%"

              }}

            ></div>

          </div>

        </div>

                {/* ================= Sentence Card ================= */}

        <div className="bg-white shadow-xl rounded-3xl mt-10 overflow-hidden">

  {/* Record Number */}
  <div className="px-8 pt-6">
    <div className="inline-flex items-center gap-2 bg-blue-100 text-blue-700 px-4 py-2 rounded-full font-semibold text-3xl">
      Text ID : {currentRecord.textId}
    </div>
  </div>

          <div className="bg-gradient-to-r from-slate-800 to-slate-700 px-8 py-5 mt-5">
  <h2 className="text-2xl font-bold text-white">
    Sentence to Annotate
  </h2>

<p className="text-slate-300 mt-2">
  Text ID : {currentRecord.textId}
</p>
</div>

          <div className="p-8">

            <div className="bg-slate-50 border rounded-2xl p-8">

              <p className="text-xl leading-10 text-slate-700">

                {currentRecord.text}

              </p>

            </div>

            {/* Current Label */}

            <div className="mt-8">

              <p className="text-gray-500 mb-3">

                Current Label

              </p>

              <span
                className={`px-5 py-2 rounded-full font-semibold text-white

                ${
                  currentRecord.label === "Positive"

                    ? "bg-green-600"

                    : currentRecord.label === "Negative"

                    ? "bg-red-600"

                    : currentRecord.label === "Skip"

                    ? "bg-gray-600"

                    : "bg-yellow-500"
                }`}
              >

                {currentRecord.label || "Pending"}

              </span>

            </div>

            {/* Action Buttons */}

<div className="grid md:grid-cols-3 gap-5 mt-10">

  {currentRecord.dataset?.labels?.map((label, index) => {

    const colors = [
      "bg-green-600 hover:bg-green-700",
      "bg-red-600 hover:bg-red-700",
      "bg-blue-600 hover:bg-blue-700",
      "bg-yellow-500 hover:bg-yellow-600",
      "bg-purple-600 hover:bg-purple-700",
      "bg-pink-600 hover:bg-pink-700",
      "bg-indigo-600 hover:bg-indigo-700",
      "bg-orange-600 hover:bg-orange-700",
      "bg-gray-600 hover:bg-gray-700",
    ];

    return (

      <button
        key={index}
        onClick={() => saveLabel(label)}
        className={`${colors[index % colors.length]} text-white py-4 rounded-2xl text-lg font-bold transition`}
      >

        {label}

      </button>

    );

  })}

</div>
          </div>

        </div>

                {/* ================= Navigation ================= */}

        <div className="flex justify-between items-center mt-10">

          <button

            disabled={currentIndex === 0}

            onClick={() => setCurrentIndex(currentIndex - 1)}

            className={`px-8 py-3 rounded-xl font-semibold text-white transition

            ${
              currentIndex === 0

                ? "bg-gray-400 cursor-not-allowed"

                : "bg-blue-600 hover:bg-blue-700"

            }`}

          >

            ⬅ Previous

          </button>

          <div className="text-center">

        <p className="text-gray-500">
  Current Text ID
</p>

<h2 className="text-xl font-bold text-slate-700">
  {currentRecord.textId}
</h2>

          </div>

          <button

            disabled={currentIndex === records.length - 1}

            onClick={() => setCurrentIndex(currentIndex + 1)}

            className={`px-8 py-3 rounded-xl font-semibold text-white transition

            ${
              currentIndex === records.length - 1

                ? "bg-gray-400 cursor-not-allowed"

                : "bg-blue-600 hover:bg-blue-700"

            }`}

          >

            Next ➜

          </button>

        </div>

        {/* ================= Summary ================= */}

        <div className="grid md:grid-cols-3 gap-6 mt-12">

          <div className="bg-white rounded-2xl shadow-lg p-6">

            <p className="text-gray-500">

              Total Assigned

            </p>

            <h2 className="text-4xl font-bold text-blue-600 mt-3">

              {records.length}

            </h2>

          </div>

          <div className="bg-white rounded-2xl shadow-lg p-6">

            <p className="text-gray-500">

              Completed

            </p>

            <h2 className="text-4xl font-bold text-green-600 mt-3">

              {completed}

            </h2>

          </div>

          <div className="bg-white rounded-2xl shadow-lg p-6">

            <p className="text-gray-500">

              Pending

            </p>

            <h2 className="text-4xl font-bold text-orange-600 mt-3">

              {pending}

            </h2>

          </div>

        </div>

        {/* ================= Completion Card ================= */}

       

                {/* ================= Footer ================= */}

        <footer className="mt-14 border-t pt-8 flex flex-col md:flex-row justify-between items-center gap-6">

          <div>

            <h2 className="text-2xl font-bold text-slate-700">

              Admin Annotator System

            </h2>

            <p className="text-gray-500 mt-2">

              React • Express • MongoDB • JWT

            </p>

          </div>

          <div className="text-center md:text-right">

            <p className="text-gray-500">

              Logged in as

            </p>

            <h3 className="text-xl font-bold text-blue-600 mt-1">

              {localStorage.getItem("username")}

            </h3>

            <p className="text-sm text-gray-400 mt-1">

              Role : Annotator

            </p>

          </div>

        </footer>

      </div>

    </>

  );

}

export default AnnotatorDashboard;