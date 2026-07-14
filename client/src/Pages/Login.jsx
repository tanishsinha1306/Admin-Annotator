import { useState } from "react";
import { useNavigate } from "react-router-dom";
import API from "../Services/api";

function Login() {

  const navigate = useNavigate();

  // ==========================
  // States
  // ==========================

  const [username, setUsername] = useState("");

  const [password, setPassword] = useState("");

  const [loading, setLoading] = useState(false);

  const [showPassword, setShowPassword] = useState(false);

  // ==========================
  // Login Function
  // ==========================

  const handleLogin = async (e) => {

    e.preventDefault();

    setLoading(true);

    try {

      const res = await API.post("/auth/login", {

        username,

        password,

      });

      localStorage.setItem("token", res.data.token);

      localStorage.setItem("role", res.data.user.role);

      localStorage.setItem(
        "username",
        res.data.user.username
      );

      if (res.data.user.role === "admin") {

        navigate("/admin", {
          replace: true,
        });

      }

      else {

        navigate("/annotator", {
          replace: true,
        });

      }

    }

    catch (error) {

      console.log(error);

      alert(

        error.response?.data?.message ||

        "Login Failed"

      );

    }

    finally {

      setLoading(false);

    }

  };

  return (

   <div className="min-h-screen bg-gradient-to-br from-slate-900 via-blue-900 to-slate-950 flex items-center justify-center px-4 sm:px-6 py-6">

     <div className="w-full max-w-6xl bg-white rounded-2xl lg:rounded-[35px] shadow-2xl overflow-hidden grid grid-cols-1 lg:grid-cols-2">

        {/* ===========================
            Left Branding Panel
        ============================ */}

       <div className="hidden lg:flex flex-col justify-between bg-gradient-to-br from-blue-700 via-indigo-700 to-slate-900 text-white p-8 xl:p-14 relative overflow-hidden">

          {/* Decorative Circles */}

          <div className="absolute -top-20 -left-20 w-72 h-72 rounded-full bg-white/10"></div>

          <div className="absolute bottom-0 -right-24 w-80 h-80 rounded-full bg-white/10"></div>

          <div>

            <div className="w-20 h-20 rounded-3xl bg-white/20 backdrop-blur-md flex justify-center items-center text-4xl shadow-lg">

              📊

            </div>

            <h1 className="text-5xl font-extrabold mt-10 leading-tight">

              Admin

              <br />

              Annotator

            </h1>

            <p className="mt-6 text-lg text-blue-100 leading-9">

              Professional Dataset Annotation Platform

              <br />

              built using

              <span className="font-semibold text-white">

                {" "}React, Express, MongoDB & JWT.

              </span>

            </p>

          </div>

          {/* Features */}

          <div className="space-y-5">

            <div className="flex items-center gap-4">

              <div className="w-12 h-12 rounded-xl bg-white/20 flex justify-center items-center text-2xl">

                📂

              </div>

              <div>

                <h3 className="font-bold">

                  Dataset Management

                </h3>

                <p className="text-blue-100 text-sm">

                  Upload & manage multiple datasets.

                </p>

              </div>

            </div>

            <div className="flex items-center gap-4">

              <div className="w-12 h-12 rounded-xl bg-white/20 flex justify-center items-center text-2xl">

                👥

              </div>

              <div>

                <h3 className="font-bold">

                  Annotator Assignment

                </h3>

                <p className="text-blue-100 text-sm">

                  Assign records securely to annotators.

                </p>

              </div>

            </div>

            <div className="flex items-center gap-4">

              <div className="w-12 h-12 rounded-xl bg-white/20 flex justify-center items-center text-2xl">

                📈

              </div>

              <div>

                <h3 className="font-bold">

                  Progress Tracking

                </h3>

                <p className="text-blue-100 text-sm">

                  Monitor annotation progress in real time.

                </p>

              </div>

            </div>

          </div>

        </div>

        {/* ===========================
            Right Login Panel
        ============================ */}

        <div className="flex items-center justify-center p-6 sm:p-8 md:p-10 lg:p-16">

          <div className="w-full max-w-md">

                        <div className="text-center mb-10">

             <h2 className="text-3xl sm:text-4xl font-bold text-slate-800">
                Welcome Back 👋

              </h2>

              <p className="text-sm sm:text-base text-gray-500 mt-3">

                Login to continue to your dashboard

              </p>

            </div>

            <form
              onSubmit={handleLogin}
              className="space-y-7"
            >

              {/* Username */}

              <div>

                <label className="block text-sm font-semibold text-slate-700 mb-2">

                  Username

                </label>

                <div className="flex items-center border-2 border-slate-200 rounded-2xl overflow-hidden focus-within:border-blue-600 transition">

                  <span className="px-5 text-2xl">

                    👤

                  </span>

                  <input
                    type="text"
                    placeholder="Enter your username"
                    value={username}
                    onChange={(e) =>
                      setUsername(e.target.value)
                    }
                    required
                    
className="w-full py-3 sm:py-4 pr-4 sm:pr-5 text-sm sm:text-base outline-none bg-transparent"
                  />

                </div>

              </div>

              {/* Password */}

              <div>

                <label className="block text-sm font-semibold text-slate-700 mb-2">

                  Password

                </label>

                <div className="flex items-center border-2 border-slate-200 rounded-2xl overflow-hidden focus-within:border-blue-600 transition">

                  <span className="px-5 text-2xl">

                    🔒

                  </span>

                  <input
                    type={showPassword ? "text" : "password"}
                    placeholder="Enter your password"
                    value={password}
                    onChange={(e) =>
                      setPassword(e.target.value)
                    }
                    required
                   
className="w-full py-3 sm:py-4 pr-4 sm:pr-5 text-sm sm:text-base outline-none bg-transparent"
                  />

                  <button
                    type="button"
                    onClick={() =>
                      setShowPassword(!showPassword)
                    }
                    className="px-5 text-xl hover:scale-110 transition"
                  >

                    {showPassword ? "🙈" : "👁️"}

                  </button>

                </div>

              </div>

              {/* Login Button */}

              <button
                type="submit"
                disabled={loading}
                className={`w-full rounded-2xl py-3 sm:py-4 text-base sm:text-lg font-bold text-white transition-all duration-300 shadow-lg

                ${
                  loading

                    ? "bg-gray-400 cursor-not-allowed"

                    : "bg-gradient-to-r from-blue-600 to-indigo-700 hover:scale-[1.02] hover:shadow-2xl"

                }`}
              >

                {loading
                  ? "Logging in..."
                  : "Login"}

              </button>

                          </form>

            {/* Divider */}

            <div className="flex items-center my-10">

              <div className="flex-1 h-px bg-gray-300"></div>

              <span className="px-4 text-gray-500 text-sm">

                Secure Authentication

              </span>

              <div className="flex-1 h-px bg-gray-300"></div>

            </div>

            {/* Security Info */}

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">

             <div className="bg-slate-100 rounded-2xl p-4 text-center flex flex-col items-center justify-center">

                <div className="text-3xl">

                  🔐

                </div>

                <p className="text-xs text-gray-600 mt-2">

                  JWT Protected

                </p>

              </div>
<div className="bg-slate-100 rounded-2xl p-4 text-center flex flex-col items-center justify-center">

                <div className="text-3xl">

                  ⚡

                </div>

                <p className="text-xs text-gray-600 mt-2">

                  Fast Login

                </p>

              </div>

              <div className="bg-slate-100 rounded-2xl p-4 text-center flex flex-col items-center justify-center">

                <div className="text-3xl">

                  🛡️

                </div>

                <p className="text-xs text-gray-600 mt-2">

                  Secure Access

                </p>

              </div>

            </div>

            {/* Footer */}

            <div className="mt-10 text-center">

              <p className="text-xs sm:text-sm text-gray-500">

                © 2026 Admin Annotator System

              </p>

              <p className="text-[11px] sm:text-xs text-gray-400 mt-2">
                Built with React • Express • MongoDB • JWT

              </p>

            </div>

          </div>

        </div>

      </div>

    </div>

  );

}

export default Login;
          