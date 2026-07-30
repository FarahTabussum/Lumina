import { useState } from "react";

import burgerMenu from "../assets/images/burger-menu.svg";
import search from "../assets/images/search.svg";
import bell from "../assets/images/bell.svg";
import setting from "../assets/images/setting.svg";
import user from "../assets/images/User.svg";

function Navbar({ setIsSidebarOpen }) {
  const [showProfileMenu, setShowProfileMenu] = useState(false);

  return (
    <nav className="flex items-center justify-between mb-8 p-3 bg-yellow-50 border-b border-dotted border-gray-300">
      <div className="flex items-center gap-3 flex-1">
        {/* Hamburger */}
        <button onClick={() => setIsSidebarOpen(true)} className="lg:hidden">
          <img src={burgerMenu} alt="Menu" className="w-7 h-7" />
        </button>

        {/* Mobile Search */}
        <button className="lg:hidden w-10 h-10 flex items-center justify-center rounded-lg hover:bg-gray-100">
          <img src={search} alt="Search" className="w-5 h-5" />
        </button>

        {/* Desktop Search */}
        <div className="hidden lg:flex items-center gap-3 w-96 px-4 py-3 bg-gray-100 rounded-xl border border-gray-200">
          <img src={search} alt="Search" className="w-5 h-5" />

          <input
            type="text"
            placeholder="Search books..."
            className="w-full outline-none bg-transparent"
          />
        </div>
      </div>

      {/* Desktop Right Icons */}
      <div className="hidden lg:flex items-center gap-4">
        <button className="w-11 h-11 bg-yellow-50 rounded-xl shadow-sm flex items-center justify-center hover:bg-gray-100 transition">
          <img src={bell} alt="Bell" className="w-5 h-5" />
        </button>

        <button className="w-11 h-11 bg-yellow-50 rounded-xl shadow-sm flex items-center justify-center hover:bg-gray-100 transition">
          <img src={setting} alt="Settings" className="w-5 h-5" />
        </button>

        <button className="w-11 h-11 bg-yellow-50 rounded-xl shadow-sm flex items-center justify-center hover:bg-gray-100 transition">
          <img src={user} alt="User" className="w-10 h-10 rounded-full" />
        </button>
      </div>

      {/* Mobile Profile */}
      <div className="relative lg:hidden">
        <button
          onClick={() => setShowProfileMenu(!showProfileMenu)}
          className="w-11 h-11 bg-yellow-50 rounded-xl shadow-sm flex items-center justify-center"
        >
          <img src={user} alt="User" className="w-10 h-10 rounded-full" />
        </button>

        {showProfileMenu && (
          <div className="absolute right-0 mt-2 w-32 bg-white rounded-xl shadow-lg border border-gray-200 overflow-hidden z-50">
            <button className="w-full flex items-center gap-3 px-4 py-3 hover:bg-gray-100">
              <img src={bell} alt="" className="w-5 h-5" />
              <span>Alerts</span>
            </button>

            <button className="w-full flex items-center gap-3 px-4 py-3 hover:bg-gray-100">
              <img src={setting} alt="" className="w-5 h-5" />
              <span>Settings</span>
            </button>
          </div>
        )}
      </div>
    </nav>
  );
}

export default Navbar;
