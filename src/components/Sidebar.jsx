import logo from "../assets/images/logo.svg";
import cross from "../assets/images/cross.svg";
import whitePlus from "../assets/images/whitePlus.svg";
import book from "../assets/images/book.svg";
import ssave from "../assets/images/ssave.svg";
import tick from "../assets/images/tick.svg";
import save from "../assets/images/save.svg";
import questionMark from "../assets/images/questionMark.svg";
import logout from "../assets/images/logout.svg";

function Sidebar({ isSidebarOpen, setIsSidebarOpen }) {
  return (
    <>
      {/* Mobile Overlay */}
      {isSidebarOpen && (
        <div
          className="fixed inset-0 bg-black/40 z-40 lg:hidden"
          onClick={() => setIsSidebarOpen(false)}
        ></div>
      )}

      <aside
        className={`
          fixed top-0 left-0 z-50
          w-72 min-h-screen
          bg-yellow-50
          p-8
          border-r-2 border-dotted border-gray-300
          flex flex-col
          transition-transform duration-300
          ${isSidebarOpen ? "translate-x-0" : "-translate-x-full"}
          lg:translate-x-0
          lg:static
          lg:left-0
          lg:top-0
          lg:h-screen
          lg:w-72
        `}
      >
        {/* Close Button */}
        <button
          onClick={() => setIsSidebarOpen(false)}
          className="lg:hidden self-end mb-4"
        >
          <img src={cross} alt="Close" className="w-6 h-6" />
        </button>

        {/* Logo */}
        <div className="flex items-center gap-5">
          <img src={logo} alt="Lumina Logo" className="w-8 h-8" />
          <h1 className="text-3xl font-bold text-gray-800">Lumina</h1>
        </div>

        <p className="mt-4 text-gray-500 text-lg">Your Personal Library</p>

        {/* Add Book Button */}
        <button className="mt-10 flex items-center justify-center gap-2 bg-orange-500 hover:bg-orange-600 text-white font-semibold py-3 rounded-2xl transition duration-300">
          <img src={whitePlus} alt="" className="w-5 h-5" />
          <span>Add New Book</span>
        </button>

        {/* Menu */}
        <div className="mt-12 flex-1 flex flex-col">
          <div className="space-y-5">
            <div className="flex items-center gap-5 cursor-pointer hover:text-orange-500 transition">
              <img src={book} alt="" className="w-6 h-6" />
              <span className="text-gray-700 font-medium">All Books</span>
            </div>

            <div className="flex items-center gap-5 cursor-pointer hover:text-orange-500 transition">
              <img src={ssave} alt="" className="w-6 h-6" />
              <span className="text-gray-700 font-medium">
                Currently Reading
              </span>
            </div>

            <div className="flex items-center gap-5 cursor-pointer hover:text-orange-500 transition">
              <img src={tick} alt="" className="w-6 h-6" />
              <span className="text-gray-700 font-medium">Finished</span>
            </div>

            <div className="flex items-center gap-5 cursor-pointer hover:text-orange-500 transition">
              <img src={save} alt="" className="w-6 h-6" />
              <span className="text-gray-700 font-medium">Wishlist</span>
            </div>
          </div>

          {/* Bottom Menu */}
          <div className="mt-auto">
            <hr className="mb-6 border-t-2 border-dotted border-gray-300" />

            <div className="space-y-5">
              <div className="flex items-center gap-5 cursor-pointer hover:text-orange-500 transition">
                <img src={questionMark} alt="" className="w-6 h-6" />
                <span className="text-gray-700 font-medium">Help</span>
              </div>

              <div className="flex items-center gap-5 cursor-pointer hover:text-red-500 transition">
                <img src={logout} alt="" className="w-6 h-6" />
                <span className="text-gray-700 font-medium">Logout</span>
              </div>
            </div>
          </div>
        </div>
      </aside>
    </>
  );
}

export default Sidebar;
