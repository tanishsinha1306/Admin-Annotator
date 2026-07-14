import { useEffect, useState } from "react";
import Navbar from "../Components/Navbar";
import Sidebar from "../Components/Sidebar";
import API from "../Services/api";

function AgreementHistory() {

  // ==========================================
  // Sidebar
  // ==========================================
  const [sidebarOpen, setSidebarOpen] = useState(false);

  // ==========================================
  // History Data
  // ==========================================
  const [history, setHistory] = useState([]);

  // ==========================================
  // Loading
  // ==========================================
  const [loading, setLoading] = useState(true);

  // ==========================================
  // Search
  // ==========================================
  const [search, setSearch] = useState("");

  // ==========================================
  // Selected History
  // ==========================================
  const [selectedHistory, setSelectedHistory] =
    useState(null);

  // ==========================================
  // Modal
  // ==========================================
  const [showModal, setShowModal] =
    useState(false);

  // ==========================================
  // Fetch History
  // ==========================================
  const fetchHistory = async () => {

    try {

      const res = await API.get(
        "/kappa-history"
      );

      setHistory(res.data.history);

    }

    catch (error) {

      console.log(error);

    }

    finally {

      setLoading(false);

    }

  };

  // ==========================================
  // Load Data
  // ==========================================
  useEffect(() => {

    fetchHistory();

  }, []);

  // ==========================================
  // Delete History
  // ==========================================
  const deleteHistory = async (id) => {

    const confirmDelete = window.confirm(

      "Delete this history?"

    );

    if (!confirmDelete) return;

    try {

      await API.delete(

        `/kappa-history/${id}`

      );

      fetchHistory();

    }

    catch (error) {

      console.log(error);

    }

  };

    // ==========================================
  // Search Filter
  // ==========================================
  const filteredHistory = history.filter((item) =>
    item.datasetName
      .toLowerCase()
      .includes(search.toLowerCase())
  );

  if (loading) {

    return (

      <>
        <Navbar />

        <div className="mt-24 text-center text-2xl font-semibold">

          Loading...

        </div>

      </>

    );

  }

  return (

    <>

      <Navbar />

      <Sidebar
        isOpen={sidebarOpen}
        onClose={() => setSidebarOpen(false)}
      />

      <div className="mt-24 p-8">

        {/* ================= Header ================= */}

        <div className="flex justify-between items-center mb-8">

          <h1 className="text-4xl font-bold text-slate-800">

            Agreement History

          </h1>

          <button

            onClick={() => setSidebarOpen(true)}

            className="bg-orange-500 text-white px-5 py-3 rounded-xl
            hover:bg-orange-600"

          >

            ☰ Menu

          </button>

        </div>

        {/* ================= Summary Cards ================= */}

        <div className="grid lg:grid-cols-4 md:grid-cols-2 gap-6 mb-10">

          <div className="bg-blue-500 text-white rounded-2xl p-6 shadow-lg">

            <p className="text-lg">

              Total Reports

            </p>

            <h2 className="text-4xl font-bold mt-3">

              {history.length}

            </h2>

          </div>

          <div className="bg-green-500 text-white rounded-2xl p-6 shadow-lg">

            <p className="text-lg">

              Average Kappa

            </p>

            <h2 className="text-4xl font-bold mt-3">

              {

                history.length

                  ? (

                      history.reduce(

                        (sum, item) => sum + item.kappa,

                        0

                      ) / history.length

                    ).toFixed(2)

                  : 0

              }

            </h2>

          </div>

          <div className="bg-purple-500 text-white rounded-2xl p-6 shadow-lg">

            <p className="text-lg">

              Highest Kappa

            </p>

            <h2 className="text-4xl font-bold mt-3">

              {

                history.length

                  ? Math.max(

                      ...history.map(

                        (item) => item.kappa

                      )

                    )

                  : 0

              }

            </h2>

          </div>

          <div className="bg-orange-500 text-white rounded-2xl p-6 shadow-lg">

            <p className="text-lg">

              Lowest Kappa

            </p>

            <h2 className="text-4xl font-bold mt-3">

              {

                history.length

                  ? Math.min(

                      ...history.map(

                        (item) => item.kappa

                      )

                    )

                  : 0

              }

            </h2>

          </div>

        </div>

        {/* ================= Search ================= */}

        <div className="mb-8">

          <input

            type="text"

            placeholder="Search Dataset..."

            value={search}

            onChange={(e) => setSearch(e.target.value)}

            className="w-full border border-gray-300 rounded-xl
            px-5 py-4 outline-none focus:ring-2
            focus:ring-orange-500"

          />

        </div>

        {/* ================= Table ================= */}

        <div className="bg-white rounded-3xl shadow-xl overflow-hidden">

          <table className="w-full">

            <thead className="bg-slate-800 text-white">

              <tr>

                <th className="p-4">Dataset</th>

                <th>Total Records</th>

                <th>Annotator 1</th>

                <th>Annotator 2</th>

                <th>Kappa</th>

                <th>Action</th>

              </tr>

            </thead>

            <tbody>

                              {

                filteredHistory.map((item) => (

                  <tr
                    key={item._id}
                    className="border-b hover:bg-gray-50 transition"
                  >

                    <td className="p-4 font-medium">

                      {item.datasetName}

                    </td>

                    <td className="text-center">

                      {item.totalRecords}

                    </td>

                    <td className="text-center">

                      {item.annotator1?.username}

                    </td>

                    <td className="text-center">

                      {item.annotator2?.username}

                    </td>

                    <td className="text-center">

                      <span
                        className={`px-3 py-1 rounded-full text-white font-semibold ${
                          item.kappa >= 0.81
                            ? "bg-green-500"
                            : item.kappa >= 0.61
                            ? "bg-blue-500"
                            : item.kappa >= 0.41
                            ? "bg-yellow-500"
                            : "bg-red-500"
                        }`}
                      >

                        {item.kappa}

                      </span>

                    </td>

                    <td>

                      <div className="flex justify-center gap-3">

                        <button

                          onClick={() => {

                            setSelectedHistory(item);

                            setShowModal(true);

                          }}

                          className="bg-blue-500 hover:bg-blue-600 text-white px-4 py-2 rounded-lg"

                        >

                          View

                        </button>

                        <button

                          onClick={() => deleteHistory(item._id)}

                          className="bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded-lg"

                        >

                          Delete

                        </button>

                      </div>

                    </td>

                  </tr>

                ))

              }

            </tbody>

          </table>

        </div>

      </div>

      {/* ================= View Modal ================= */}

      {

        showModal && selectedHistory && (

          <div className="fixed inset-0 bg-black/40 flex justify-center items-center z-50">

            <div className="bg-white rounded-3xl w-[700px] p-8">

              <h2 className="text-3xl font-bold mb-8">

                Agreement Report

              </h2>

              <div className="space-y-4 text-lg">

                <p>

                  <b>Dataset :</b>{" "}

                  {selectedHistory.datasetName}

                </p>

                <p>

                  <b>Total Records :</b>{" "}

                  {selectedHistory.totalRecords}

                </p>

                <p>

                  <b>Annotator 1 :</b>{" "}

                  {selectedHistory.annotator1?.username}

                </p>

                <p>

                  <b>Annotator 2 :</b>{" "}

                  {selectedHistory.annotator2?.username}

                </p>

                <p>

                  <b>Observed Agreement :</b>{" "}

                  {selectedHistory.observedAgreement} %

                </p>

                <p>

                  <b>Expected Agreement :</b>{" "}

                  {selectedHistory.expectedAgreement} %

                </p>

                <p>

                  <b>Cohen's Kappa :</b>{" "}

                  {selectedHistory.kappa}

                </p>

                <p>

                  <b>Interpretation :</b>{" "}

                  {selectedHistory.interpretation}

                </p>

              </div>

              <div className="mt-10 flex justify-end">

                <button

                  onClick={() => {

                    setShowModal(false);

                    setSelectedHistory(null);

                  }}

                  className="bg-orange-500 hover:bg-orange-600 text-white px-6 py-3 rounded-xl"

                >

                  Close

                </button>

              </div>

            </div>

          </div>

        )

      }

    </>

  );

}

export default AgreementHistory;
            