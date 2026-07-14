import { useEffect, useState } from "react";
import API from "../Services/api";

function Agreement() {

  // ==========================
  // States
  // ==========================

  const [datasets, setDatasets] = useState([]);

  const [selectedDataset, setSelectedDataset] = useState("");

  const [annotators, setAnnotators] = useState([]);

  const [annotator1, setAnnotator1] = useState("");

  const [annotator2, setAnnotator2] = useState("");

  const [loading, setLoading] = useState(false);

  const [checking, setChecking] = useState(false);

  const [result, setResult] = useState(null);

  const [datasetStatus, setDatasetStatus] = useState(null);

  // ==========================
  // Fetch All Datasets
  // ==========================

  const fetchDatasets = async () => {

    try {

      const res = await API.get("/dataset");

      setDatasets(res.data);

    }

    catch (err) {

      console.log(err);

    }

  };

  // ==========================
  // Check Dataset Completion
  // ==========================

  const checkCompletion = async (datasetId) => {

    if (!datasetId) return;

    try {

      setChecking(true);

      const res = await API.get(

        `/agreement/check/${datasetId}`

      );

      setDatasetStatus(res.data);

      setAnnotators(res.data.annotators);

    }

    catch (err) {

      console.log(err);

      setDatasetStatus(null);

      setAnnotators([]);

    }

    finally {

      setChecking(false);

    }

  };

  // ==========================
  // Load Datasets
  // ==========================

  useEffect(() => {

    fetchDatasets();

  }, []);

  // ==========================
  // Dataset Change
  // ==========================

  useEffect(() => {

    if (selectedDataset) {

      checkCompletion(selectedDataset);

    }

  }, [selectedDataset]);

    // ==========================
  // Calculate Kappa
  // ==========================

  const calculateKappa = async () => {

    if (!annotator1 || !annotator2) {

      return alert("Please Select Both Annotators");

    }

    if (annotator1 === annotator2) {

      return alert("Please Select Different Annotators");

    }

    try {

      setLoading(true);

      const res = await API.post(

        "/agreement/calculate",

        {

          datasetId: selectedDataset,

          annotator1,

          annotator2,

        }

      );

      setResult(res.data);

    }

    catch (err) {

      console.log(err);

      alert(

        err.response?.data?.message ||

        "Unable To Calculate Cohen's Kappa"

      );

    }

    finally {

      setLoading(false);

    }

  };

  return (

    <div className="min-h-screen bg-slate-100 p-8">

      <div className="max-w-7xl mx-auto">

        <div className="bg-white rounded-2xl shadow-xl p-8">

          <h1 className="text-3xl font-bold text-blue-600">

            Cohen's Kappa Agreement

          </h1>

          <p className="text-gray-500 mt-2">

            Compare annotations between two annotators.

          </p>

          <div className="grid md:grid-cols-3 gap-6 mt-8">

            {/* Dataset */}

            <div>

              <label className="font-semibold">

                Dataset

              </label>

              <select

                value={selectedDataset}

                onChange={(e) =>

                  setSelectedDataset(e.target.value)

                }

                className="w-full mt-2 border rounded-lg p-3"

              >

                <option value="">

                  Select Dataset

                </option>

                {

                  datasets.map((dataset) => (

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

            {/* Annotator 1 */}

            <div>

              <label className="font-semibold">

                Annotator 1

              </label>

              <select

                value={annotator1}

                onChange={(e)=>

                  setAnnotator1(e.target.value)

                }

                className="w-full mt-2 border rounded-lg p-3"

              >

                <option value="">

                  Select Annotator

                </option>

                {

                  annotators.map((item)=>(

                    <option

                      key={item.annotatorId}

                      value={item.annotatorId}

                    >

                      {item.username}

                    </option>

                  ))

                }

              </select>

            </div>

            {/* Annotator 2 */}

            <div>

              <label className="font-semibold">

                Annotator 2

              </label>

              <select

                value={annotator2}

                onChange={(e)=>

                  setAnnotator2(e.target.value)

                }

                className="w-full mt-2 border rounded-lg p-3"

              >

                <option value="">

                  Select Annotator

                </option>

                {

                  annotators.map((item)=>(

                    <option

                      key={item.annotatorId}

                      value={item.annotatorId}

                    >

                      {item.username}

                    </option>

                  ))

                }

              </select>

            </div>

          </div>

                    {/* ==========================
              Dataset Status
          =========================== */}

          {

            checking ? (

              <div className="mt-8 text-center text-blue-600 font-semibold">

                Checking Dataset Status...

              </div>

            ) : (

              datasetStatus && (

                <div className="mt-8">

                  <div className="flex items-center justify-between">

                    <h2 className="text-2xl font-bold">

                      Dataset Progress

                    </h2>

                    {

                      datasetStatus.readyForKappa ? (

                        <span className="px-4 py-2 rounded-full bg-green-100 text-green-700 font-semibold">

                          ✅ Ready For Cohen's Kappa

                        </span>

                      ) : (

                        <span className="px-4 py-2 rounded-full bg-red-100 text-red-700 font-semibold">

                          ⏳ Waiting For Annotators

                        </span>

                      )

                    }

                  </div>

                  <div className="grid md:grid-cols-3 gap-5 mt-6">

                    {

                      annotators.map((item) => (

                        <div

                          key={item.annotatorId}

                          className="bg-slate-50 rounded-xl shadow border p-5"

                        >

                          <h3 className="text-xl font-bold">

                            {item.username}

                          </h3>

                          <p className="mt-3">

                            Total Records :

                            <span className="font-semibold">

                              {" "}

                              {item.total}

                            </span>

                          </p>

                          <p>

                            Completed :

                            <span className="font-semibold text-green-600">

                              {" "}

                              {item.completed}

                            </span>

                          </p>

                          <p>

                            Pending :

                            <span className="font-semibold text-orange-600">

                              {" "}

                              {item.total - item.completed}

                            </span>

                          </p>

                          <div className="mt-4">

                            {

                              item.status === "Completed" ? (

                                <span className="px-3 py-1 rounded-full bg-green-100 text-green-700">

                                  ✔ Completed

                                </span>

                              ) : (

                                <span className="px-3 py-1 rounded-full bg-yellow-100 text-yellow-700">

                                  In Progress

                                </span>

                              )

                            }

                          </div>

                        </div>

                      ))

                    }

                  </div>

                </div>

              )

            )

          }

          {/* ==========================
              Calculate Button
          =========================== */}

          <div className="mt-10">

            <button

              onClick={calculateKappa}

              disabled={

                !datasetStatus?.readyForKappa ||

                loading

              }

              className={`w-full py-4 rounded-xl text-lg font-semibold transition-all

              ${

                datasetStatus?.readyForKappa

                  ? "bg-blue-600 hover:bg-blue-700 text-white"

                  : "bg-gray-300 text-gray-500 cursor-not-allowed"

              }`}

            >

              {

                loading

                  ? "Calculating..."

                  : "Calculate Cohen's Kappa"

              }

            </button>

          </div>

                    {/* ==========================
              Kappa Result
          ========================== */}

          {

            result && (

              <div className="mt-10">

                <div className="bg-white border rounded-2xl shadow-xl p-8">

                  <h2 className="text-2xl font-bold text-blue-700">

                    Cohen's Kappa Result

                  </h2>

                  <div className="grid md:grid-cols-2 gap-6 mt-6">

                    <div className="bg-blue-50 rounded-xl p-5">

                      <p className="text-gray-600">

                        Observed Agreement

                      </p>

                      <h3 className="text-3xl font-bold text-blue-700 mt-2">

                        {result.observedAgreement} %

                      </h3>

                    </div>

                    <div className="bg-purple-50 rounded-xl p-5">

                      <p className="text-gray-600">

                        Expected Agreement

                      </p>

                      <h3 className="text-3xl font-bold text-purple-700 mt-2">

                        {result.expectedAgreement} %

                      </h3>

                    </div>

                    <div className="bg-green-50 rounded-xl p-5">

                      <p className="text-gray-600">

                        Cohen's Kappa

                      </p>

                      <h3 className="text-3xl font-bold text-green-700 mt-2">

                        {result.kappa}

                      </h3>

                    </div>

                    <div className="bg-orange-50 rounded-xl p-5">

                      <p className="text-gray-600">

                        Interpretation

                      </p>

                      <h3 className="text-2xl font-bold text-orange-700 mt-2">

                        {result.interpretation}

                      </h3>

                    </div>

                  </div>

                  <div className="mt-8 bg-slate-50 rounded-xl p-5 border">

                    <p className="text-lg">

                      <span className="font-semibold">

                        Records Compared :

                      </span>

                      {" "}

                      {result.totalCompared}

                    </p>

                  </div>

                </div>

              </div>

            )

          }

        </div>

      </div>

    </div>

  );

}

export default Agreement;