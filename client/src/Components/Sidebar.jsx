import { NavLink } from "react-router-dom";

function Sidebar({ isOpen, onClose }) {
  const role = localStorage.getItem("role");

  // ==========================================
  // Admin Menu
  // ==========================================
  const adminMenus = [
    {
      name: "Dashboard",
      path: "/admin",
      icon: "🏠",
    },
    {
      name: "Upload CSV",
      path: "/admin#upload",
      icon: "📂",
    },
    {
      name: "Create Annotator",
      path: "/admin#create",
      icon: "👤",
    },
    {
      name: "Assign Dataset",
      path: "/admin#assign",
      icon: "📤",
    },
    {
      name: "Dataset",
      path: "/admin#dataset",
      icon: "📊",
    },
    {
      name: "Agreement Analysis",
      path: "/agreement",
      icon: "🤝",
    },
    {
      name: "Agreement History",
      path: "/agreement-history",
      icon: "📜",
    },
  ];

  // ==========================================
  // Annotator Menu
  // ==========================================
  const annotatorMenus = [
    {
      name: "Dashboard",
      path: "/annotator",
      icon: "🏠",
    },
  ];

  const menus =
    role === "admin"
      ? adminMenus
      : annotatorMenus;

  return (
    <>
      {/* Overlay */}
      <div
        onClick={onClose}
        className={`fixed inset-0 bg-black/50 backdrop-blur-sm z-40 transition-opacity duration-300 lg:hidden ${
          isOpen
            ? "opacity-100 visible"
            : "opacity-0 invisible"
        }`}
      />

      {/* Sidebar */}
      <aside
        className={`
          fixed top-16 left-0
          w-72 sm:w-72 md:w-72 lg:w-64
          h-[calc(100vh-64px)]
          bg-slate-800
          shadow-2xl
          z-50
          flex flex-col
          transition-transform duration-300 ease-in-out
          ${
            isOpen
              ? "translate-x-0"
              : "-translate-x-full"
          }
        `}
      >
        {/* Header */}
        <div className="flex items-center justify-between px-5 sm:px-6 py-5 border-b border-slate-700">

          <h2 className="text-xl sm:text-2xl font-bold text-blue-400">

            {role === "admin"
              ? "Admin Panel"
              : "Annotator"}

          </h2>

          <button
            onClick={onClose}
            className="text-white text-2xl hover:text-red-400 transition p-1"
          >
            ✕
          </button>

        </div>

        {/* Navigation */}
        <nav className="flex-1 overflow-y-auto py-3">

          {menus.map((menu) => (

            <NavLink
              key={menu.name}
              to={menu.path}
              onClick={onClose}
              className={({ isActive }) =>
                `mx-2 my-1 flex items-center gap-4 rounded-xl px-4 sm:px-5 py-3 sm:py-3.5 transition-all duration-300 ${
                  isActive
                    ? "bg-blue-600 text-white shadow-md"
                    : "text-slate-200 hover:bg-slate-700 hover:text-white"
                }`
              }
            >
              <span className="text-xl flex-shrink-0">

                {menu.icon}

              </span>

              <span className="font-medium text-sm sm:text-base">

                {menu.name}

              </span>

            </NavLink>

          ))}

        </nav>

        {/* Footer */}
        <div className="border-t border-slate-700 p-4 text-center">

          <p className="text-slate-400 text-sm">

            React • Express

          </p>

          <p className="text-slate-500 text-xs mt-1">

            MongoDB • JWT

          </p>

        </div>

      </aside>
    </>
  );
}

export default Sidebar;