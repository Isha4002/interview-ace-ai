
import {
  FaTachometerAlt,
  FaCode,
  FaRobot,
  FaClipboardList,
  FaRoad,
  FaFileAlt,
  FaChartLine,
  FaUser,
  FaCog,
  FaSignOutAlt,
  FaGraduationCap,
} from "react-icons/fa";

import { NavLink, useNavigate } from "react-router-dom";

function Sidebar() {
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    navigate("/login");
  };

  const menuItems = [
    { name: "Dashboard", path: "/dashboard", icon: FaTachometerAlt },
    { name: "DSA Practice", path: "/practice", icon: FaCode },
    { name: "Mock Interviews", path: "/mock-interviews", icon: FaRobot },
    { name: "Quizzes", path: "/quiz", icon: FaClipboardList },
    { name: "Roadmaps", path: "/roadmaps", icon: FaRoad },
    { name: "Resume Analyzer", path: "/resume", icon: FaFileAlt },
    { name: "Progress", path: "/progress", icon: FaChartLine },
    { name: "Profile", path: "/profile", icon: FaUser },
  ];

  const menuClass = ({ isActive }) =>
    `group flex items-center gap-3.5 px-4 py-3 rounded-xl text-[15px]
    transition-all duration-200
    ${
      isActive
        ? "bg-gradient-to-r from-purple-100 to-indigo-50 text-purple-700 font-semibold shadow-sm"
        : "text-slate-600 hover:bg-purple-50 hover:text-purple-700"
    }`;

  const iconClass = ({ isActive }) =>
    `text-lg transition-colors duration-200 ${
      isActive
        ? "text-purple-600"
        : "text-slate-500 group-hover:text-purple-600"
    }`;

  return (
    <aside className="fixed left-0 top-0 z-40 flex h-screen w-64 flex-col border-r border-slate-200 bg-white shadow-sm">

      {/* Logo */}
      <div className="flex h-[90px] shrink-0 items-center border-b border-slate-200 px-6">
        <button
          onClick={() => navigate("/dashboard")}
          className="flex items-center gap-3 text-left"
        >
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-purple-600 to-indigo-600 text-white shadow-md shadow-purple-200">
            <FaGraduationCap className="text-xl" />
          </div>

          <div>
            <h1 className="text-[21px] font-extrabold tracking-tight text-purple-700">
              InterviewAce
            </h1>
            <p className="-mt-0.5 text-[11px] font-semibold tracking-[2px] text-slate-400">
              AI PREPARATION
            </p>
          </div>
        </button>
      </div>

      {/* Navigation */}
      <div className="flex-1 overflow-y-auto px-4 py-6">
        <p className="mb-3 px-3 text-[10px] font-bold uppercase tracking-[1.8px] text-slate-400">
          Workspace
        </p>

        <nav className="flex flex-col gap-2">
          {menuItems.map((item) => {
            const Icon = item.icon;

            return (
              <NavLink
                key={item.path}
                to={item.path}
                end={item.path === "/dashboard"}
                className={menuClass}
              >
                {({ isActive }) => (
                  <>
                    <Icon className={iconClass({ isActive })} />
                    <span>{item.name}</span>

                    {isActive && (
                      <span className="ml-auto h-2 w-2 rounded-full bg-purple-600" />
                    )}
                  </>
                )}
              </NavLink>
            );
          })}
        </nav>
      </div>

      {/* Bottom Navigation */}
      <div className="shrink-0 border-t border-slate-200 px-4 py-4">
        <p className="mb-3 px-3 text-[10px] font-bold uppercase tracking-[1.8px] text-slate-400">
          Account
        </p>

        <NavLink to="/settings" className={menuClass}>
          {({ isActive }) => (
            <>
              <FaCog className={iconClass({ isActive })} />
              <span>Settings</span>

              {isActive && (
                <span className="ml-auto h-2 w-2 rounded-full bg-purple-600" />
              )}
            </>
          )}
        </NavLink>

        <button
          onClick={handleLogout}
          className="group mt-2 flex w-full items-center gap-3.5 rounded-xl px-4 py-3 text-[15px] font-medium text-red-500 transition-all duration-200 hover:bg-red-50 hover:text-red-600"
        >
          <FaSignOutAlt className="text-lg transition-transform duration-200 group-hover:translate-x-1" />
          <span>Logout</span>
        </button>

        <div className="mt-5 rounded-xl bg-gradient-to-r from-purple-50 to-indigo-50 p-3">
          <p className="text-xs font-semibold text-purple-800">
            Keep learning. Keep growing.
          </p>
          <p className="mt-1 text-[11px] text-slate-500">
            Your next opportunity starts here.
          </p>
        </div>
      </div>
    </aside>
  );
}

export default Sidebar;
