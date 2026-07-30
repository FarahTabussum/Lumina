import { useState } from "react";

import plusIcon from "../assets/images/2plus.svg";
import arrowIcon from "../assets/images/arrow.svg";
import calendarIcon from "../assets/images/calendar.svg";

function BookForm() {
  const genres = ["Fiction", "Adventure", "Horror", "Romance"];

  const [selectedGenre, setSelectedGenre] = useState("Select Genre");

  const [showGenreMenu, setShowGenreMenu] = useState(false);

  return (
    <div className="bg-white rounded-2xl shadow p-6 flex flex-col w-full h-full">
      {/* Header */}
      <div className="flex items-center gap-3 mb-6">
        <img src={plusIcon} alt="Add Book" className="w-6 h-6" />

        <p className="text-lg font-semibold text-gray-800">Add New Book</p>
      </div>

      {/* Book Title */}
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">
          Book Title
        </label>

        <input
          type="text"
          placeholder="e.g. The Overstory"
          className="w-full px-4 py-3 border border-gray-300 bg-gray-100 rounded-xl outline-none focus:ring-2 focus:ring-gray-600"
        />
      </div>

      {/* Author & Genre */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 mt-5">
        {/* Author */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Author
          </label>

          <input
            type="text"
            placeholder="e.g. Richard Powers"
            className="w-full px-4 py-3 border border-gray-300 bg-gray-100 rounded-xl outline-none focus:ring-2 focus:ring-gray-600"
          />
        </div>

        {/* Genre */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Genre
          </label>

          <div className="relative">
            <button
              type="button"
              onClick={() => setShowGenreMenu(!showGenreMenu)}
              className="w-full flex items-center justify-between px-4 py-3 bg-gray-100 border border-gray-300 rounded-xl text-gray-500 focus:ring-2 focus:ring-gray-600"
            >
              <span>{selectedGenre}</span>

              <img
                src={arrowIcon}
                alt="Arrow"
                className={`w-4 h-4 transition-transform ${
                  showGenreMenu ? "rotate-180" : ""
                }`}
              />
            </button>

            {showGenreMenu && (
              <ul className="absolute left-0 mt-2 w-full bg-white border border-gray-300 rounded-xl shadow-lg overflow-hidden z-10">
                {genres.map((genre) => (
                  <li
                    key={genre}
                    onClick={() => {
                      setSelectedGenre(genre);
                      setShowGenreMenu(false);
                    }}
                    className="px-4 py-3 hover:bg-gray-200 cursor-pointer"
                  >
                    {genre}
                  </li>
                ))}
              </ul>
            )}
          </div>
        </div>
      </div>
      {/* Start Date & Total Pages */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 mt-5">
        {/* Start Date */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Start Date
          </label>

          <div className="flex items-center gap-3 px-4 py-3 border border-gray-300 rounded-xl bg-gray-100 focus-within:ring-2 focus-within:ring-orange-400">
            <img src={calendarIcon} alt="Calendar" className="w-5 h-5" />

            <input
              type="date"
              className="w-full bg-transparent outline-none text-gray-700"
            />
          </div>
        </div>

        {/* Total Pages */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Total Pages (Optional)
          </label>

          <input
            type="number"
            placeholder="e.g. 502"
            className="w-full px-4 py-3 border border-gray-300 rounded-xl bg-gray-100 outline-none focus:ring-2 focus:ring-orange-400"
          />
        </div>
      </div>

      {/* Buttons */}
      <div className="flex flex-col sm:flex-row justify-end gap-4 mt-8">
        <button
          type="button"
          onClick={() => {
            setSelectedGenre("Select Genre");
            setShowGenreMenu(false);
          }}
          className="w-full sm:w-auto px-6 py-3 border border-black rounded-3xl bg-white hover:bg-gray-200 transition duration-300"
        >
          Clear
        </button>

        <button
          type="submit"
          className="w-full sm:w-auto px-6 py-3 rounded-3xl bg-orange-500 text-white hover:bg-orange-600 transition duration-300"
        >
          Save Book
        </button>
      </div>
    </div>
  );
}

export default BookForm;
