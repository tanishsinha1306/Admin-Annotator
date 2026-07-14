import { useNavigate } from "react-router-dom";

function Navbar() {
  const navigate = useNavigate();

  const username = localStorage.getItem("username");
  const role = localStorage.getItem("role");

  const logout = () => {
    localStorage.clear();
    navigate("/", { replace: true });
  };

  return (
    <nav className="fixed top-0 left-0 right-0 bg-slate-900 shadow-lg z-50">

      <div className="h-16 sm:h-18 px-4 sm:px-6 lg:px-8 flex justify-between items-center">

        {/* Logo */}
        <div className="flex items-center gap-2 sm:gap-3 min-w-0">

          <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-blue-600 flex items-center justify-center text-white text-lg sm:text-xl font-bold flex-shrink-0">
            A
          </div>

          <div className="min-w-0">

            <h1 className="text-white text-base sm:text-lg lg:text-xl font-bold truncate">
              Admin Annotator
            </h1>

            <p className="text-slate-300 text-[10px] sm:text-xs truncate">
              Dataset Annotation System
            </p>

          </div>

        </div>

        {/* Right Side */}
        <div className="flex items-center gap-2 sm:gap-4 lg:gap-6">

          {/* User Info */}
          <div className="text-right hidden xs:block sm:block">

            <p className="text-slate-400 text-[10px] sm:text-xs">
              Logged in as
            </p>

            <h3 className="text-white text-sm sm:text-base font-semibold truncate max-w-[90px] sm:max-w-[150px] lg:max-w-[220px]">
              {username}
            </h3>

            <p className="text-blue-400 text-[10px] sm:text-xs uppercase">
              {role}
            </p>

          </div>

          {/* Logout */}
          <button
            onClick={logout}
            className="bg-red-600 hover:bg-red-700 text-white px-3 sm:px-4 lg:px-5 py-2 rounded-lg text-xs sm:text-sm font-medium transition whitespace-nowrap"
          >
            Logout
          </button>

        </div>

      </div>

    </nav>
  );
}

export default Navbar;